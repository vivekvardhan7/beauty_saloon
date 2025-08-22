import { Router } from 'express';
import { PrismaClient } from '@prisma/client';
import { authenticateToken, requireAdmin, AuthRequest } from '../middlewares/auth.middleware';

const router = Router();
const prisma = new PrismaClient();

// Get admin dashboard stats
router.get('/dashboard', authenticateToken, requireAdmin, async (req: AuthRequest, res) => {
  try {
    const [
      totalVendors,
      totalCustomers,
      totalBookings,
      pendingVendors,
      totalRevenue
    ] = await Promise.all([
      prisma.vendor.count(),
      prisma.customer.count(),
      prisma.booking.count(),
      prisma.vendor.count({ where: { status: 'PENDING' } }),
      prisma.payment.aggregate({
        where: { status: 'SUCCEEDED' },
        _sum: { amount: true }
      })
    ]);

    // Get recent activity
    const recentBookings = await prisma.booking.findMany({
      take: 5,
      orderBy: { createdAt: 'desc' },
      include: {
        user: { select: { name: true } },
        vendor: { select: { shopName: true } },
        service: { select: { name: true } }
      }
    });

    res.json({
      stats: {
        totalVendors,
        totalCustomers,
        totalBookings,
        pendingVendors,
        totalRevenue: totalRevenue._sum.amount?.toNumber() || 0
      },
      recentActivity: recentBookings
    });

  } catch (error) {
    console.error('Get admin dashboard error:', error);
    res.status(500).json({ error: 'Failed to get dashboard stats' });
  }
});

// Get pending vendors
router.get('/vendors', authenticateToken, requireAdmin, async (req: AuthRequest, res) => {
  try {
    const { status = 'PENDING', page = '1', limit = '20' } = req.query;
    const skip = (parseInt(page as string) - 1) * parseInt(limit as string);

    const where: any = {};
    if (status !== 'all') {
      where.status = status;
    }

    const [vendors, total] = await Promise.all([
      prisma.vendor.findMany({
        where,
        include: {
          user: {
            select: { name: true, email: true, phone: true, createdAt: true }
          }
        },
        orderBy: { createdAt: 'desc' },
        skip,
        take: parseInt(limit as string)
      }),
      prisma.vendor.count({ where })
    ]);

    res.json({
      vendors,
      pagination: {
        page: parseInt(page as string),
        limit: parseInt(limit as string),
        total,
        pages: Math.ceil(total / parseInt(limit as string))
      }
    });

  } catch (error) {
    console.error('Get vendors error:', error);
    res.status(500).json({ error: 'Failed to get vendors' });
  }
});

// Approve vendor
router.patch('/vendors/:id/approve', authenticateToken, requireAdmin, async (req: AuthRequest, res) => {
  try {
    const { id } = req.params;

    const vendor = await prisma.vendor.findUnique({
      where: { id }
    });

    if (!vendor) {
      return res.status(404).json({ error: 'Vendor not found' });
    }

    if (vendor.status === 'APPROVED') {
      return res.status(400).json({ error: 'Vendor is already approved' });
    }

    const updatedVendor = await prisma.vendor.update({
      where: { id },
      data: { status: 'APPROVED' }
    });

    // Log admin action
    await prisma.adminLog.create({
      data: {
        adminId: req.user!.id,
        action: 'APPROVE_VENDOR',
        meta: {
          vendorId: id,
          vendorName: vendor.shopName,
          previousStatus: vendor.status,
          newStatus: 'APPROVED'
        }
      }
    });

    res.json({
      message: 'Vendor approved successfully',
      vendor: updatedVendor
    });

  } catch (error) {
    console.error('Approve vendor error:', error);
    res.status(500).json({ error: 'Failed to approve vendor' });
  }
});

// Reject vendor
router.patch('/vendors/:id/reject', authenticateToken, requireAdmin, async (req: AuthRequest, res) => {
  try {
    const { id } = req.params;
    const { reason } = req.body;

    const vendor = await prisma.vendor.findUnique({
      where: { id }
    });

    if (!vendor) {
      return res.status(404).json({ error: 'Vendor not found' });
    }

    const updatedVendor = await prisma.vendor.update({
      where: { id },
      data: { status: 'REJECTED' }
    });

    // Log admin action
    await prisma.adminLog.create({
      data: {
        adminId: req.user!.id,
        action: 'REJECT_VENDOR',
        meta: {
          vendorId: id,
          vendorName: vendor.shopName,
          reason: reason || 'No reason provided'
        }
      }
    });

    res.json({
      message: 'Vendor rejected successfully',
      vendor: updatedVendor
    });

  } catch (error) {
    console.error('Reject vendor error:', error);
    res.status(500).json({ error: 'Failed to reject vendor' });
  }
});

// Suspend vendor
router.patch('/vendors/:id/suspend', authenticateToken, requireAdmin, async (req: AuthRequest, res) => {
  try {
    const { id } = req.params;
    const { reason } = req.body;

    const vendor = await prisma.vendor.findUnique({
      where: { id }
    });

    if (!vendor) {
      return res.status(404).json({ error: 'Vendor not found' });
    }

    const updatedVendor = await prisma.vendor.update({
      where: { id },
      data: { status: 'SUSPENDED' }
    });

    // Log admin action
    await prisma.adminLog.create({
      data: {
        adminId: req.user!.id,
        action: 'SUSPEND_VENDOR',
        meta: {
          vendorId: id,
          vendorName: vendor.shopName,
          reason: reason || 'No reason provided'
        }
      }
    });

    res.json({
      message: 'Vendor suspended successfully',
      vendor: updatedVendor
    });

  } catch (error) {
    console.error('Suspend vendor error:', error);
    res.status(500).json({ error: 'Failed to suspend vendor' });
  }
});

// Get all bookings
router.get('/bookings', authenticateToken, requireAdmin, async (req: AuthRequest, res) => {
  try {
    const { status, page = '1', limit = '20' } = req.query;
    const skip = (parseInt(page as string) - 1) * parseInt(limit as string);

    const where: any = {};
    if (status && status !== 'all') {
      where.status = status;
    }

    const [bookings, total] = await Promise.all([
      prisma.booking.findMany({
        where,
        include: {
          user: { select: { name: true, email: true } },
          vendor: { select: { shopName: true } },
          service: { select: { name: true } }
        },
        orderBy: { createdAt: 'desc' },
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
    console.error('Get admin bookings error:', error);
    res.status(500).json({ error: 'Failed to get bookings' });
  }
});

// Get payment transactions
router.get('/payments', authenticateToken, requireAdmin, async (req: AuthRequest, res) => {
  try {
    const { status, page = '1', limit = '20' } = req.query;
    const skip = (parseInt(page as string) - 1) * parseInt(limit as string);

    const where: any = {};
    if (status && status !== 'all') {
      where.status = status;
    }

    const [payments, total] = await Promise.all([
      prisma.payment.findMany({
        where,
        include: {
          booking: {
            select: {
              user: { select: { name: true } },
              vendor: { select: { shopName: true } },
              service: { select: { name: true } }
            }
          }
        },
        orderBy: { createdAt: 'desc' },
        skip,
        take: parseInt(limit as string)
      }),
      prisma.payment.count({ where })
    ]);

    res.json({
      payments,
      pagination: {
        page: parseInt(page as string),
        limit: parseInt(limit as string),
        total,
        pages: Math.ceil(total / parseInt(limit as string))
      }
    });

  } catch (error) {
    console.error('Get admin payments error:', error);
    res.status(500).json({ error: 'Failed to get payments' });
  }
});

export { router as adminRoutes };
