import { Router } from 'express';
import { z } from 'zod';
import { PrismaClient } from '@prisma/client';
import { authenticateToken, requireCustomer, AuthRequest } from '../middlewares/auth.middleware';

const router = Router();
const prisma = new PrismaClient();

// Validation schemas
const createBookingSchema = z.object({
  vendorId: z.string().cuid('Invalid vendor ID'),
  serviceId: z.string().cuid('Invalid service ID'),
  addons: z.array(z.object({
    addonId: z.string().cuid('Invalid addon ID'),
    qty: z.number().int().positive('Quantity must be positive')
  })).optional(),
  scheduledAt: z.string().datetime('Invalid date format'),
  address: z.string().min(1, 'Address is required'),
  notes: z.string().optional()
});

// Create new booking
router.post('/', authenticateToken, requireCustomer, async (req: AuthRequest, res) => {
  try {
    const validatedData = createBookingSchema.parse(req.body);
    
    // Get service details to calculate total
    const service = await prisma.service.findUnique({
      where: { id: validatedData.serviceId },
      include: { addons: true }
    });

    if (!service) {
      return res.status(404).json({ error: 'Service not found' });
    }

    // Calculate total amount
    let totalAmount = service.basePrice.toNumber();
    if (validatedData.addons && validatedData.addons.length > 0) {
      for (const addon of validatedData.addons) {
        const addonDetails = service.addons.find(a => a.id === addon.addonId);
        if (addonDetails) {
          totalAmount += addonDetails.price.toNumber() * addon.qty;
        }
      }
    }

    // Create booking
    const booking = await prisma.booking.create({
      data: {
        userId: req.user!.id,
        vendorId: validatedData.vendorId,
        serviceId: validatedData.serviceId,
        addons: validatedData.addons || [],
        scheduledAt: new Date(validatedData.scheduledAt),
        totalAmount,
        address: validatedData.address,
        notes: validatedData.notes
      },
      include: {
        vendor: {
          select: { shopName: true }
        },
        service: {
          select: { name: true }
        }
      }
    });

    res.status(201).json({
      message: 'Booking created successfully',
      booking
    });

  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: error.errors[0].message });
    }
    console.error('Create booking error:', error);
    res.status(500).json({ error: 'Failed to create booking' });
  }
});

// Get user's bookings
router.get('/me', authenticateToken, requireCustomer, async (req: AuthRequest, res) => {
  try {
    const { status, page = '1', limit = '10' } = req.query;
    const skip = (parseInt(page as string) - 1) * parseInt(limit as string);

    const where: any = { userId: req.user!.id };
    if (status && status !== 'all') {
      where.status = status;
    }

    const [bookings, total] = await Promise.all([
      prisma.booking.findMany({
        where,
        include: {
          vendor: {
            select: { shopName: true }
          },
          service: {
            select: { name: true }
          }
        },
        orderBy: { scheduledAt: 'desc' },
        skip,
        take: parseInt(limit as string)
      }),
      prisma.booking.count({ where })
    ]);

    res.json({
      bookings,
      pagination: {
        page: parseInt(page as string),
        limit: parseInt(limit as string),
        total,
        pages: Math.ceil(total / parseInt(limit as string))
      }
    });

  } catch (error) {
    console.error('Get bookings error:', error);
    res.status(500).json({ error: 'Failed to get bookings' });
  }
});

// Get specific booking
router.get('/:id', authenticateToken, async (req: AuthRequest, res) => {
  try {
    const { id } = req.params;

    const booking = await prisma.booking.findFirst({
      where: {
        id,
        OR: [
          { userId: req.user!.id },
          { vendor: { userId: req.user!.id } }
        ]
      },
      include: {
        vendor: {
          select: { shopName: true, user: { select: { name: true, phone: true } } }
        },
        service: {
          select: { name: true, description: true }
        },
        user: {
          select: { name: true, phone: true }
        }
      }
    });

    if (!booking) {
      return res.status(404).json({ error: 'Booking not found' });
    }

    res.json({ booking });

  } catch (error) {
    console.error('Get booking error:', error);
    res.status(500).json({ error: 'Failed to get booking' });
  }
});

// Cancel booking
router.patch('/:id/cancel', authenticateToken, requireCustomer, async (req: AuthRequest, res) => {
  try {
    const { id } = req.params;

    const booking = await prisma.booking.findFirst({
      where: {
        id,
        userId: req.user!.id,
        status: { in: ['PENDING', 'ACCEPTED'] }
      }
    });

    if (!booking) {
      return res.status(404).json({ error: 'Booking not found or cannot be cancelled' });
    }

    await prisma.booking.update({
      where: { id },
      data: { status: 'CANCELLED' }
    });

    res.json({ message: 'Booking cancelled successfully' });

  } catch (error) {
    console.error('Cancel booking error:', error);
    res.status(500).json({ error: 'Failed to cancel booking' });
  }
});

export { router as bookingsRoutes };
