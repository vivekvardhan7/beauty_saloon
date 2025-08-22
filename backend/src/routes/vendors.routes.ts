import { Router } from 'express';
import { PrismaClient } from '@prisma/client';
import { authenticateToken, requireVendor, AuthRequest } from '../middlewares/auth.middleware';

const router = Router();
const prisma = new PrismaClient();

// Get vendor's bookings
router.get('/bookings', authenticateToken, requireVendor, async (req: AuthRequest, res) => {
  try {
    const { status, page = '1', limit = '10' } = req.query;
    const skip = (parseInt(page as string) - 1) * parseInt(limit as string);

    // Get vendor ID from user
    const vendor = await prisma.vendor.findUnique({
      where: { userId: req.user!.id }
    });

    if (!vendor) {
      return res.status(404).json({ error: 'Vendor profile not found' });
    }

    const where: any = { vendorId: vendor.id };
    if (status && status !== 'all') {
      where.status = status;
    }

    const [bookings, total] = await Promise.all([
      prisma.booking.findMany({
        where,
        include: {
          user: {
            select: { name: true, phone: true, email: true }
          },
          service: {
            select: { name: true, description: true }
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
    console.error('Get vendor bookings error:', error);
    res.status(500).json({ error: 'Failed to get bookings' });
  }
});

// Update booking status
router.patch('/bookings/:id/status', authenticateToken, requireVendor, async (req: AuthRequest, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!['PENDING', 'ACCEPTED', 'REJECTED', 'ONGOING', 'COMPLETED'].includes(status)) {
      return res.status(400).json({ error: 'Invalid status' });
    }

    // Get vendor ID from user
    const vendor = await prisma.vendor.findUnique({
      where: { userId: req.user!.id }
    });

    if (!vendor) {
      return res.status(404).json({ error: 'Vendor profile not found' });
    }

    // Verify booking belongs to vendor
    const booking = await prisma.booking.findFirst({
      where: {
        id,
        vendorId: vendor.id
      }
    });

    if (!booking) {
      return res.status(404).json({ error: 'Booking not found' });
    }

    const updatedBooking = await prisma.booking.update({
      where: { id },
      data: { status },
      include: {
        user: {
          select: { name: true, phone: true }
        },
        service: {
          select: { name: true }
        }
      }
    });

    res.json({
      message: 'Booking status updated successfully',
      booking: updatedBooking
    });

  } catch (error) {
    console.error('Update booking status error:', error);
    res.status(500).json({ error: 'Failed to update booking status' });
  }
});

// Get vendor's earnings
router.get('/earnings', authenticateToken, requireVendor, async (req: AuthRequest, res) => {
  try {
    const { period = 'month' } = req.query;

    // Get vendor ID from user
    const vendor = await prisma.vendor.findUnique({
      where: { userId: req.user!.id }
    });

    if (!vendor) {
      return res.status(404).json({ error: 'Vendor profile not found' });
    }

    let dateFilter: any = {};
    const now = new Date();

    if (period === 'week') {
      const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
      dateFilter = { gte: weekAgo };
    } else if (period === 'month') {
      const monthAgo = new Date(now.getFullYear(), now.getMonth() - 1, now.getDate());
      dateFilter = { gte: monthAgo };
    } else if (period === 'year') {
      const yearAgo = new Date(now.getFullYear() - 1, now.getMonth(), now.getDate());
      dateFilter = { gte: yearAgo };
    }

    const earnings = await prisma.earning.findMany({
      where: {
        vendorId: vendor.id,
        createdAt: dateFilter
      },
      orderBy: { createdAt: 'desc' }
    });

    const totalGross = earnings.reduce((sum, e) => sum + e.grossAmount.toNumber(), 0);
    const totalCommission = earnings.reduce((sum, e) => sum + e.commissionAmount.toNumber(), 0);
    const totalNet = earnings.reduce((sum, e) => sum + e.netAmount.toNumber(), 0);

    res.json({
      earnings,
      summary: {
        totalGross,
        totalCommission,
        totalNet,
        period,
        count: earnings.length
      }
    });

  } catch (error) {
    console.error('Get vendor earnings error:', error);
    res.status(500).json({ error: 'Failed to get earnings' });
  }
});

// Get vendor profile
router.get('/profile', authenticateToken, requireVendor, async (req: AuthRequest, res) => {
  try {
    const vendor = await prisma.vendor.findUnique({
      where: { userId: req.user!.id },
      include: {
        user: {
          select: { name: true, email: true, phone: true }
        },
        services: {
          include: { category: true }
        },
        products: true
      }
    });

    if (!vendor) {
      return res.status(404).json({ error: 'Vendor profile not found' });
    }

    res.json({ vendor });

  } catch (error) {
    console.error('Get vendor profile error:', error);
    res.status(500).json({ error: 'Failed to get profile' });
  }
});

// Update vendor profile
router.put('/profile', authenticateToken, requireVendor, async (req: AuthRequest, res) => {
  try {
    const { shopName, description, address, workingHours } = req.body;

    const vendor = await prisma.vendor.findUnique({
      where: { userId: req.user!.id }
    });

    if (!vendor) {
      return res.status(404).json({ error: 'Vendor profile not found' });
    }

    const updatedVendor = await prisma.vendor.update({
      where: { id: vendor.id },
      data: {
        shopName: shopName || vendor.shopName,
        description: description || vendor.description,
        address: address || vendor.address,
        workingHours: workingHours || vendor.workingHours
      }
    });

    res.json({
      message: 'Profile updated successfully',
      vendor: updatedVendor
    });

  } catch (error) {
    console.error('Update vendor profile error:', error);
    res.status(500).json({ error: 'Failed to update profile' });
  }
});

export { router as vendorsRoutes };
