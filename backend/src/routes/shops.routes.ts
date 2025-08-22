import { Router } from 'express';
import { z } from 'zod';
import { PrismaClient } from '@prisma/client';

const router = Router();
const prisma = new PrismaClient();

// Validation schema for nearby search
const nearbySearchSchema = z.object({
  lat: z.string().transform(Number),
  lon: z.string().transform(Number),
  radius_km: z.string().transform(Number).default('5')
});

// Get nearby shops within specified radius
router.get('/nearby', async (req, res) => {
  try {
    const validatedData = nearbySearchSchema.parse(req.query);
    
    const { lat, lon, radius_km } = validatedData;

    // Haversine formula for distance calculation
    // Using raw SQL for better performance
    const shops = await prisma.$queryRaw`
      SELECT 
        v.id,
        v."shopName",
        v.description,
        v.address,
        v.latitude,
        v.longitude,
        v."workingHours",
        v.status,
        v."createdAt",
        u.name as "ownerName",
        u.phone as "ownerPhone",
        (
          6371 * acos(
            cos(radians(${lat})) * cos(radians(v.latitude)) *
            cos(radians(v.longitude) - radians(${lon})) +
            sin(radians(${lat})) * sin(radians(v.latitude))
          )
        ) AS distance_km
      FROM vendors v
      JOIN users u ON v."userId" = u.id
      WHERE v.status = 'APPROVED'
      HAVING (
        6371 * acos(
          cos(radians(${lat})) * cos(radians(v.latitude)) *
          cos(radians(v.longitude) - radians(${lon})) +
          sin(radians(${lat})) * sin(radians(v.latitude))
        )
      ) <= ${radius_km}
      ORDER BY distance_km ASC
      LIMIT 50
    `;

    res.json({
      shops,
      searchParams: {
        latitude: lat,
        longitude: lon,
        radiusKm: radius_km,
        resultsCount: (shops as any[]).length
      }
    });

  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: error.errors[0].message });
    }
    console.error('Nearby shops search error:', error);
    res.status(500).json({ error: 'Failed to search nearby shops' });
  }
});

// Get shop details by ID
router.get('/:id', async (req, res) => {
  try {
    const { id } = req.params;

    const shop = await prisma.vendor.findUnique({
      where: { id },
      include: {
        user: {
          select: {
            name: true,
            phone: true,
            email: true
          }
        },
        services: {
          include: {
            category: true,
            addons: true
          }
        },
        products: {
          where: { approved: true }
        },
        reviews: {
          include: {
            user: {
              select: {
                name: true
              }
            }
          },
          orderBy: {
            createdAt: 'desc'
          }
        }
      }
    });

    if (!shop) {
      return res.status(404).json({ error: 'Shop not found' });
    }

    if (shop.status !== 'APPROVED') {
      return res.status(404).json({ error: 'Shop not available' });
    }

    // Calculate average rating
    const averageRating = shop.reviews.length > 0
      ? shop.reviews.reduce((sum, review) => sum + review.score, 0) / shop.reviews.length
      : 0;

    res.json({
      shop: {
        ...shop,
        averageRating: Math.round(averageRating * 10) / 10,
        reviewCount: shop.reviews.length
      }
    });

  } catch (error) {
    console.error('Get shop details error:', error);
    res.status(500).json({ error: 'Failed to get shop details' });
  }
});

// Get shop services
router.get('/:id/services', async (req, res) => {
  try {
    const { id } = req.params;

    const services = await prisma.service.findMany({
      where: {
        vendorId: id
      },
      include: {
        category: true,
        addons: true
      },
      orderBy: {
        createdAt: 'desc'
      }
    });

    res.json({ services });

  } catch (error) {
    console.error('Get shop services error:', error);
    res.status(500).json({ error: 'Failed to get shop services' });
  }
});

// Get shop reviews
router.get('/:id/reviews', async (req, res) => {
  try {
    const { id } = req.params;
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 10;
    const skip = (page - 1) * limit;

    const reviews = await prisma.review.findMany({
      where: {
        vendorId: id
      },
      include: {
        user: {
          select: {
            name: true
          }
        }
      },
      orderBy: {
        createdAt: 'desc'
      },
      skip,
      take: limit
    });

    const total = await prisma.review.count({
      where: {
        vendorId: id
      }
    });

    res.json({
      reviews,
      pagination: {
        page,
        limit,
        total,
        pages: Math.ceil(total / limit)
      }
    });

  } catch (error) {
    console.error('Get shop reviews error:', error);
    res.status(500).json({ error: 'Failed to get shop reviews' });
  }
});

export { router as shopsRoutes };
