import { PrismaClient } from '@prisma/client';
import bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  console.log('🌱 Starting database seeding...');

  // Clear existing data
  await prisma.adminLog.deleteMany();
  await prisma.review.deleteMany();
  await prisma.payment.deleteMany();
  await prisma.booking.deleteMany();
  await prisma.addon.deleteMany();
  await prisma.service.deleteMany();
  await prisma.product.deleteMany();
  await prisma.earning.deleteMany();
  await prisma.vendor.deleteMany();
  await prisma.customer.deleteMany();
  await prisma.user.deleteMany();
  await prisma.category.deleteMany();

  console.log('🧹 Cleared existing data');

  // Create categories
  const hairCategory = await prisma.category.create({
    data: {
      name: 'Hair',
      description: 'Hair styling, cutting, coloring, and treatments'
    }
  });

  const makeupCategory = await prisma.category.create({
    data: {
      name: 'Makeup',
      description: 'Professional makeup services for all occasions'
    }
  });

  const faceCategory = await prisma.category.create({
    data: {
      name: 'Face',
      description: 'Facial treatments, skincare, and beauty services'
    }
  });

  console.log('📂 Created categories');

  // Create admin user
  const adminPasswordHash = await bcrypt.hash('Admin@123', 12);
  const adminUser = await prisma.user.create({
    data: {
      name: 'Admin User',
      email: 'admin@example.com',
      phone: '+1234567890',
      passwordHash: adminPasswordHash,
      role: 'ADMIN'
    }
  });

  console.log('👑 Created admin user');

  // Create vendor users
  const vendorPasswordHash = await bcrypt.hash('Vendor@123', 12);
  
  const vendor1User = await prisma.user.create({
    data: {
      name: 'Sarah Johnson',
      email: 'vendor1@example.com',
      phone: '+1234567891',
      passwordHash: vendorPasswordHash,
      role: 'VENDOR'
    }
  });

  const vendor2User = await prisma.user.create({
    data: {
      name: 'Maria Rodriguez',
      email: 'vendor2@example.com',
      phone: '+1234567892',
      passwordHash: vendorPasswordHash,
      role: 'VENDOR'
    }
  });

  console.log('💼 Created vendor users');

  // Create customer users
  const customerPasswordHash = await bcrypt.hash('User@123', 12);
  
  const customer1User = await prisma.user.create({
    data: {
      name: 'Emma Wilson',
      email: 'user1@example.com',
      phone: '+1234567893',
      passwordHash: customerPasswordHash,
      role: 'CUSTOMER'
    }
  });

  const customer2User = await prisma.user.create({
    data: {
      name: 'Sophie Martin',
      email: 'user2@example.com',
      phone: '+1234567894',
      passwordHash: customerPasswordHash,
      role: 'CUSTOMER'
    }
  });

  console.log('👤 Created customer users');

  // Create vendor profiles
  const vendor1 = await prisma.vendor.create({
    data: {
      userId: vendor1User.id,
      shopName: 'Sarah\'s Beauty Studio',
      description: 'Professional hair styling and makeup services at your home',
      address: '123 Main Street, Downtown',
      latitude: 40.7128,
      longitude: -74.0060,
      workingHours: {
        monday: { start: '09:00', end: '18:00' },
        tuesday: { start: '09:00', end: '18:00' },
        wednesday: { start: '09:00', end: '18:00' },
        thursday: { start: '09:00', end: '18:00' },
        friday: { start: '09:00', end: '18:00' },
        saturday: { start: '10:00', end: '16:00' },
        sunday: { start: '10:00', end: '16:00' }
      },
      status: 'APPROVED'
    }
  });

  const vendor2 = await prisma.vendor.create({
    data: {
      userId: vendor2User.id,
      shopName: 'Maria\'s Glamour Services',
      description: 'Luxury makeup and facial treatments for special occasions',
      address: '456 Oak Avenue, Uptown',
      latitude: 40.7589,
      longitude: -73.9851,
      workingHours: {
        monday: { start: '10:00', end: '19:00' },
        tuesday: { start: '10:00', end: '19:00' },
        wednesday: { start: '10:00', end: '19:00' },
        thursday: { start: '10:00', end: '19:00' },
        friday: { start: '10:00', end: '19:00' },
        saturday: { start: '11:00', end: '17:00' },
        sunday: { start: '11:00', end: '17:00' }
      },
      status: 'APPROVED'
    }
  });

  console.log('🏪 Created vendor profiles');

  // Create customer profiles
  await prisma.customer.create({
    data: {
      userId: customer1User.id,
      addresses: [
        {
          type: 'home',
          address: '789 Pine Street, Midtown',
          city: 'New York',
          state: 'NY',
          zipCode: '10001'
        }
      ]
    }
  });

  await prisma.customer.create({
    data: {
      userId: customer2User.id,
      addresses: [
        {
          type: 'home',
          address: '321 Elm Street, Westside',
          city: 'New York',
          state: 'NY',
          zipCode: '10002'
        }
      ]
    }
  });

  console.log('🏠 Created customer profiles');

  // Create services for vendor 1
  const hairService = await prisma.service.create({
    data: {
      vendorId: vendor1.id,
      categoryId: hairCategory.id,
      name: 'Hair Styling',
      description: 'Professional hair styling for any occasion',
      basePrice: 75.00,
      durationMinutes: 60
    }
  });

  const makeupService = await prisma.service.create({
    data: {
      vendorId: vendor1.id,
      categoryId: makeupCategory.id,
      name: 'Party Makeup',
      description: 'Glamorous makeup for parties and events',
      basePrice: 120.00,
      durationMinutes: 90
    }
  });

  // Create services for vendor 2
  const facialService = await prisma.service.create({
    data: {
      vendorId: vendor2.id,
      categoryId: faceCategory.id,
      name: 'Luxury Facial',
      description: 'Rejuvenating facial treatment with premium products',
      basePrice: 95.00,
      durationMinutes: 75
    }
  });

  const bridalMakeup = await prisma.service.create({
    data: {
      vendorId: vendor2.id,
      categoryId: makeupCategory.id,
      name: 'Bridal Makeup',
      description: 'Complete bridal makeup and hair styling',
      basePrice: 250.00,
      durationMinutes: 120
    }
  });

  console.log('💇‍♀️ Created services');

  // Create add-ons
  await prisma.addon.createMany({
    data: [
      {
        serviceId: hairService.id,
        name: 'Hair Extensions',
        price: 50.00
      },
      {
        serviceId: hairService.id,
        name: 'Hair Treatment',
        price: 25.00
      },
      {
        serviceId: makeupService.id,
        name: 'False Lashes',
        price: 15.00
      },
      {
        serviceId: makeupService.id,
        name: 'Lip Liner',
        price: 10.00
      },
      {
        serviceId: facialService.id,
        name: 'Face Mask',
        price: 20.00
      },
      {
        serviceId: bridalMakeup.id,
        name: 'Hair Accessories',
        price: 35.00
      }
    ]
  });

  console.log('✨ Created add-ons');

  // Create products
  await prisma.product.createMany({
    data: [
      {
        vendorId: vendor1.id,
        name: 'Professional Hair Spray',
        description: 'Long-lasting hold hair spray',
        price: 18.00,
        stock: 50,
        approved: true
      },
      {
        vendorId: vendor1.id,
        name: 'Makeup Brushes Set',
        description: 'Professional makeup brush collection',
        price: 45.00,
        stock: 25,
        approved: true
      },
      {
        vendorId: vendor2.id,
        name: 'Luxury Face Cream',
        description: 'Anti-aging face cream with natural ingredients',
        price: 65.00,
        stock: 30,
        approved: true
      }
    ]
  });

  console.log('🛍️ Created products');

  // Create sample bookings
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  tomorrow.setHours(14, 0, 0, 0);

  const nextWeek = new Date();
  nextWeek.setDate(nextWeek.getDate() + 7);
  nextWeek.setHours(16, 0, 0, 0);

  const booking1 = await prisma.booking.create({
    data: {
      userId: customer1User.id,
      vendorId: vendor1.id,
      serviceId: hairService.id,
      addons: [
        { addonId: (await prisma.addon.findFirst({ where: { name: 'Hair Extensions' } }))!.id, qty: 1 }
      ],
      scheduledAt: tomorrow,
      status: 'ACCEPTED',
      totalAmount: 125.00, // 75 + 50
      paymentStatus: 'PAID',
      address: '789 Pine Street, Midtown, New York, NY 10001',
      notes: 'Please bring extra hair products'
    }
  });

  const booking2 = await prisma.booking.create({
    data: {
      userId: customer2User.id,
      vendorId: vendor2.id,
      serviceId: facialService.id,
      addons: [
        { addonId: (await prisma.addon.findFirst({ where: { name: 'Face Mask' } }))!.id, qty: 1 }
      ],
      scheduledAt: nextWeek,
      status: 'PENDING',
      totalAmount: 115.00, // 95 + 20
      paymentStatus: 'UNPAID',
      address: '321 Elm Street, Westside, New York, NY 10002'
    }
  });

  console.log('📅 Created sample bookings');

  // Create payments
  await prisma.payment.create({
    data: {
      bookingId: booking1.id,
      amount: 125.00,
      method: 'CARD',
      providerPaymentId: 'pi_test_123456789',
      status: 'SUCCEEDED'
    }
  });

  console.log('💳 Created payments');

  // Create reviews
  await prisma.review.create({
    data: {
      bookingId: booking1.id,
      userId: customer1User.id,
      vendorId: vendor1.id,
      score: 5,
      comment: 'Excellent service! Sarah was very professional and did an amazing job with my hair.'
    }
  });

  console.log('⭐ Created reviews');

  // Create earnings
  await prisma.earning.create({
    data: {
      vendorId: vendor1.id,
      bookingId: booking1.id,
      grossAmount: 125.00,
      commissionAmount: 18.75, // 15% commission
      netAmount: 106.25
    }
  });

  console.log('💰 Created earnings');

  // Create admin log
  await prisma.adminLog.create({
    data: {
      adminId: adminUser.id,
      action: 'SEED_DATABASE',
      meta: {
        message: 'Database seeded with sample data',
        timestamp: new Date().toISOString()
      }
    }
  });

  console.log('📝 Created admin log');

  console.log('✅ Database seeding completed successfully!');
  console.log('\n🧪 Test Users:');
  console.log('Admin: admin@example.com / Admin@123');
  console.log('Vendor 1: vendor1@example.com / Vendor@123');
  console.log('Vendor 2: vendor2@example.com / Vendor@123');
  console.log('Customer 1: user1@example.com / User@123');
  console.log('Customer 2: user2@example.com / User@123');
}

main()
  .catch((e) => {
    console.error('❌ Error during seeding:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
