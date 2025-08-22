import { Router } from 'express';
import { z } from 'zod';
import { PrismaClient } from '@prisma/client';
import { authenticateToken, requireVendor, AuthRequest } from '../middlewares/auth.middleware';

const router = Router();
const prisma = new PrismaClient();

// Validation schemas
const createServiceSchema = z.object({
  name: z.string().min(1, 'Service name is required'),
  description: z.string().optional(),
  categoryId: z.string().cuid('Invalid category ID'),
  basePrice: z.number().positive('Base price must be positive'),
  durationMinutes: z.number().int().positive('Duration must be positive')
});

const updateServiceSchema = createServiceSchema.partial();

// Get all services (public)
router.get('/', async (req, res) => {
  try {
    const { category, vendor, page = '1', limit = '20' } = req.query;
    const skip = (parseInt(page as string) - 1) * parseInt(limit as string);

    const where: any = {};
    if (category) where.categoryId = category;
    if (vendor) where.vendorId = vendor;

    const [services, total] = await Promise.all([
      prisma.service.findMany({
        where,
        include: {
          category: true,
          vendor: {
            select: { shopName: true, status: true }
          }
        },
        orderBy: { createdAt: 'desc' },
        skip,
        take: parseInt(limit as string)
      }),
      prisma.service.count({ where })
    ]);

    // Filter out services from unapproved vendors
    const filteredServices = services.filter(service => service.vendor.status === 'APPROVED');

    res.json({
      services: filteredServices,
      pagination: {
        page: parseInt(page as string),
        limit: parseInt(limit as string),
        total: filteredServices.length,
        pages: Math.ceil(filteredServices.length / parseInt(limit as string))
      }
    });

  } catch (error) {
    console.error('Get services error:', error);
    res.status(500).json({ error: 'Failed to get services' });
  }
});

// Get service by ID (public)
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;

    const service = await prisma.service.findUnique({
      where: { id },
      include: {
        category: true,
        vendor: {
          select: { shopName: true, status: true }
        },
        addons: true
      }
    });

    if (!service) {
      return res.status(404).json({ error: 'Service not found' });
    }

    if (service.vendor.status !== 'APPROVED') {
      return res.status(404).json({ error: 'Service not available' });
    }

    res.json({ service });

  } catch (error) {
    console.error('Get service error:', error);
    res.status(500).json({ error: 'Failed to get service' });
  }
});

// Create new service (vendor only)
router.post('/', authenticateToken, requireVendor, async (req: AuthRequest, res) => {
  try {
    const validatedData = createServiceSchema.parse(req.body);

    // Get vendor ID from user
    const vendor = await prisma.vendor.findUnique({
      where: { userId: req.user!.id }
    });

    if (!vendor) {
      return res.status(404).json({ error: 'Vendor profile not found' });
    }

    const service = await prisma.service.create({
      data: {
        ...validatedData,
        vendorId: vendor.id
      },
      include: {
        category: true
      }
    });

    res.status(201).json({
      message: 'Service created successfully',
      service
    });

  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: error.errors[0].message });
    }
    console.error('Create service error:', error);
    res.status(500).json({ error: 'Failed to create service' });
  }
});

// Update service (vendor only)
router.put('/:id', authenticateToken, requireVendor, async (req: AuthRequest, res) => {
  try {
    const { id } = req.params;
    const validatedData = updateServiceSchema.parse(req.body);

    // Verify service belongs to vendor
    const service = await prisma.service.findFirst({
      where: {
        id,
        vendor: { userId: req.user!.id }
      }
    });

    if (!service) {
      return res.status(404).json({ error: 'Service not found' });
    }

    const updatedService = await prisma.service.update({
      where: { id },
      data: validatedData,
      include: {
        category: true
      }
    });

    res.json({
      message: 'Service updated successfully',
      service: updatedService
    });

  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: error.errors[0].message });
    }
    console.error('Update service error:', error);
    res.status(500).json({ error: 'Failed to update service' });
  }
});

// Delete service (vendor only)
router.delete('/:id', authenticateToken, requireVendor, async (req: AuthRequest, res) => {
  try {
    const { id } = req.params;

    // Verify service belongs to vendor
    const service = await prisma.service.findFirst({
      where: {
        id,
        vendor: { userId: req.user!.id }
      }
    });

    if (!service) {
      return res.status(404).json({ error: 'Service not found' });
    }

    await prisma.service.delete({
      where: { id }
    });

    res.json({ message: 'Service deleted successfully' });

  } catch (error) {
    console.error('Delete service error:', error);
    res.status(500).json({ error: 'Failed to delete service' });
  }
});

export { router as servicesRoutes };
