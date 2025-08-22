import { Router } from 'express';
import { z } from 'zod';
import Stripe from 'stripe';
import { PrismaClient } from '@prisma/client';
import { authenticateToken, requireCustomer, AuthRequest } from '../middlewares/auth.middleware';

const router = Router();
const prisma = new PrismaClient();

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: '2023-10-16'
});

// Validation schema for payment intent
const createPaymentIntentSchema = z.object({
  bookingId: z.string().cuid('Invalid booking ID'),
  amount: z.number().positive('Amount must be positive')
});

// Create Stripe PaymentIntent
router.post('/intent', authenticateToken, requireCustomer, async (req: AuthRequest, res) => {
  try {
    const validatedData = createPaymentIntentSchema.parse(req.body);
    const { bookingId, amount } = validatedData;

    // Verify booking exists and belongs to user
    const booking = await prisma.booking.findFirst({
      where: {
        id: bookingId,
        userId: req.user!.id
      },
      include: {
        vendor: {
          select: {
            shopName: true
          }
        },
        service: {
          select: {
            name: true
          }
        }
      }
    });

    if (!booking) {
      return res.status(404).json({ error: 'Booking not found' });
    }

    if (booking.paymentStatus === 'PAID') {
      return res.status(400).json({ error: 'Booking already paid' });
    }

    // Create PaymentIntent
    const paymentIntent = await stripe.paymentIntents.create({
      amount: Math.round(amount * 100), // Convert to cents
      currency: 'usd',
      metadata: {
        bookingId,
        userId: req.user!.id,
        vendorId: booking.vendorId,
        serviceName: booking.service.name
      },
      description: `Payment for ${booking.service.name} at ${booking.vendor.shopName}`
    });

    // Create payment record
    await prisma.payment.create({
      data: {
        bookingId,
        amount,
        method: 'CARD',
        providerPaymentId: paymentIntent.id,
        status: 'PENDING'
      }
    });

    res.json({
      clientSecret: paymentIntent.client_secret,
      paymentIntentId: paymentIntent.id
    });

  } catch (error) {
    if (error instanceof z.ZodError) {
      return res.status(400).json({ error: error.errors[0].message });
    }
    if (error instanceof Stripe.errors.StripeError) {
      return res.status(400).json({ error: error.message });
    }
    console.error('Create payment intent error:', error);
    res.status(500).json({ error: 'Failed to create payment intent' });
  }
});

// Stripe webhook handler
router.post('/webhook', async (req, res) => {
  const sig = req.headers['stripe-signature'];
  const endpointSecret = process.env.STRIPE_WEBHOOK_SECRET!;

  let event: Stripe.Event;

  try {
    event = stripe.webhooks.constructEvent(req.body, sig!, endpointSecret);
  } catch (err) {
    console.error('Webhook signature verification failed:', err);
    return res.status(400).send(`Webhook Error: ${err}`);
  }

  try {
    switch (event.type) {
      case 'payment_intent.succeeded':
        await handlePaymentSuccess(event.data.object as Stripe.PaymentIntent);
        break;
      
      case 'payment_intent.payment_failed':
        await handlePaymentFailure(event.data.object as Stripe.PaymentIntent);
        break;
      
      default:
        console.log(`Unhandled event type: ${event.type}`);
    }

    res.json({ received: true });
  } catch (error) {
    console.error('Webhook handler error:', error);
    res.status(500).json({ error: 'Webhook handler failed' });
  }
});

// Handle successful payment
async function handlePaymentSuccess(paymentIntent: Stripe.PaymentIntent) {
  const { bookingId } = paymentIntent.metadata;

  // Update payment status
  await prisma.payment.updateMany({
    where: {
      providerPaymentId: paymentIntent.id
    },
    data: {
      status: 'SUCCEEDED'
    }
  });

  // Update booking payment status
  await prisma.booking.update({
    where: { id: bookingId },
    data: {
      paymentStatus: 'PAID',
      status: process.env.ACCEPT_MODE === 'instant' ? 'ACCEPTED' : 'PENDING'
    }
  });

  // Create earning record
  const booking = await prisma.booking.findUnique({
    where: { id: bookingId },
    select: {
      vendorId: true,
      totalAmount: true
    }
  });

  if (booking) {
    const commissionRate = parseFloat(process.env.COMMISSION_RATE || '0.15');
    const commissionAmount = booking.totalAmount * commissionRate;
    const netAmount = booking.totalAmount - commissionAmount;

    await prisma.earning.create({
      data: {
        vendorId: booking.vendorId,
        bookingId,
        grossAmount: booking.totalAmount,
        commissionAmount,
        netAmount
      }
    });
  }

  // Send notification emails (placeholder)
  console.log(`Payment succeeded for booking ${bookingId}`);
}

// Handle failed payment
async function handlePaymentFailure(paymentIntent: Stripe.PaymentIntent) {
  const { bookingId } = paymentIntent.metadata;

  // Update payment status
  await prisma.payment.updateMany({
    where: {
      providerPaymentId: paymentIntent.id
    },
    data: {
      status: 'FAILED'
    }
  });

  // Update booking status
  await prisma.booking.update({
    where: { id: bookingId },
    data: {
      status: 'CANCELLED'
    }
  });

  console.log(`Payment failed for booking ${bookingId}`);
}

// Get payment history for user
router.get('/history', authenticateToken, async (req: AuthRequest, res) => {
  try {
    const payments = await prisma.payment.findMany({
      where: {
        booking: {
          userId: req.user!.id
        }
      },
      include: {
        booking: {
          select: {
            scheduledAt: true,
            service: {
              select: {
                name: true
              }
            },
            vendor: {
              select: {
                shopName: true
              }
            }
          }
        }
      },
      orderBy: {
        createdAt: 'desc'
      }
    });

    res.json({ payments });
  } catch (error) {
    console.error('Get payment history error:', error);
    res.status(500).json({ error: 'Failed to get payment history' });
  }
});

// Get payment details
router.get('/:id', authenticateToken, async (req: AuthRequest, res) => {
  try {
    const { id } = req.params;

    const payment = await prisma.payment.findFirst({
      where: {
        id,
        booking: {
          userId: req.user!.id
        }
      },
      include: {
        booking: {
          select: {
            scheduledAt: true,
            totalAmount: true,
            service: {
              select: {
                name: true
              }
            },
            vendor: {
              select: {
                shopName: true
              }
            }
          }
        }
      }
    });

    if (!payment) {
      return res.status(404).json({ error: 'Payment not found' });
    }

    res.json({ payment });
  } catch (error) {
    console.error('Get payment details error:', error);
    res.status(500).json({ error: 'Failed to get payment details' });
  }
});

export { router as paymentsRoutes };
