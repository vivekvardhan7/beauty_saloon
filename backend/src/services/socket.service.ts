import { Server, Socket } from 'socket.io';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();

export function setupSocketHandlers(io: Server) {
  io.on('connection', (socket: Socket) => {
    console.log(`User connected: ${socket.id}`);

    // Join user to their personal room
    socket.on('join-user', (userId: string) => {
      socket.join(`user-${userId}`);
      console.log(`User ${userId} joined their room`);
    });

    // Join vendor to their shop room
    socket.on('join-vendor', (vendorId: string) => {
      socket.join(`vendor-${vendorId}`);
      console.log(`Vendor ${vendorId} joined their shop room`);
    });

    // Join admin to admin room
    socket.on('join-admin', () => {
      socket.join('admin-room');
      console.log('Admin joined admin room');
    });

    // Handle booking status updates
    socket.on('booking-status-update', async (data: {
      bookingId: string;
      status: string;
      vendorId: string;
      userId: string;
    }) => {
      try {
        // Update booking in database
        await prisma.booking.update({
          where: { id: data.bookingId },
          data: { status: data.status }
        });

        // Notify customer
        io.to(`user-${data.userId}`).emit('booking-updated', {
          bookingId: data.bookingId,
          status: data.status,
          timestamp: new Date().toISOString()
        });

        // Notify vendor
        io.to(`vendor-${data.vendorId}`).emit('booking-updated', {
          bookingId: data.bookingId,
          status: data.status,
          timestamp: new Date().toISOString()
        });

        // Notify admin
        io.to('admin-room').emit('booking-updated', {
          bookingId: data.bookingId,
          status: data.status,
          timestamp: new Date().toISOString()
        });

        console.log(`Booking ${data.bookingId} status updated to ${data.status}`);
      } catch (error) {
        console.error('Error updating booking status:', error);
        socket.emit('error', { message: 'Failed to update booking status' });
      }
    });

    // Handle payment status updates
    socket.on('payment-status-update', async (data: {
      bookingId: string;
      paymentStatus: string;
      vendorId: string;
      userId: string;
    }) => {
      try {
        // Update payment status in database
        await prisma.booking.update({
          where: { id: data.bookingId },
          data: { paymentStatus: data.paymentStatus }
        });

        // Notify all relevant parties
        io.to(`user-${data.userId}`).emit('payment-updated', {
          bookingId: data.bookingId,
          paymentStatus: data.paymentStatus,
          timestamp: new Date().toISOString()
        });

        io.to(`vendor-${data.vendorId}`).emit('payment-updated', {
          bookingId: data.bookingId,
          paymentStatus: data.paymentStatus,
          timestamp: new Date().toISOString()
        });

        console.log(`Payment status updated for booking ${data.bookingId}`);
      } catch (error) {
        console.error('Error updating payment status:', error);
        socket.emit('error', { message: 'Failed to update payment status' });
      }
    });

    // Handle new booking notifications
    socket.on('new-booking', async (data: {
      vendorId: string;
      bookingId: string;
    }) => {
      try {
        // Notify vendor of new booking
        io.to(`vendor-${data.vendorId}`).emit('new-booking-received', {
          bookingId: data.bookingId,
          timestamp: new Date().toISOString()
        });

        // Notify admin
        io.to('admin-room').emit('new-booking-received', {
          bookingId: data.bookingId,
          vendorId: data.vendorId,
          timestamp: new Date().toISOString()
        });

        console.log(`New booking ${data.bookingId} notification sent`);
      } catch (error) {
        console.error('Error sending new booking notification:', error);
      }
    });

    // Handle vendor approval/rejection
    socket.on('vendor-response', async (data: {
      bookingId: string;
      response: 'accepted' | 'rejected';
      vendorId: string;
      userId: string;
    }) => {
      try {
        const status = data.response === 'accepted' ? 'ACCEPTED' : 'REJECTED';
        
        // Update booking status
        await prisma.booking.update({
          where: { id: data.bookingId },
          data: { status }
        });

        // Notify customer
        io.to(`user-${data.userId}`).emit('vendor-response', {
          bookingId: data.bookingId,
          response: data.response,
          timestamp: new Date().toISOString()
        });

        // Notify admin
        io.to('admin-room').emit('vendor-response', {
          bookingId: data.bookingId,
          response: data.response,
          vendorId: data.vendorId,
          timestamp: new Date().toISOString()
        });

        console.log(`Vendor ${data.response} booking ${data.bookingId}`);
      } catch (error) {
        console.error('Error handling vendor response:', error);
        socket.emit('error', { message: 'Failed to process vendor response' });
      }
    });

    // Handle disconnection
    socket.on('disconnect', () => {
      console.log(`User disconnected: ${socket.id}`);
    });
  });

  // Broadcast system-wide notifications
  io.on('system-notification', (data: {
    type: string;
    message: string;
    target?: 'all' | 'customers' | 'vendors' | 'admins';
  }) => {
    switch (data.target) {
      case 'customers':
        io.to('customer-room').emit('system-notification', data);
        break;
      case 'vendors':
        io.to('vendor-room').emit('system-notification', data);
        break;
      case 'admins':
        io.to('admin-room').emit('system-notification', data);
        break;
      default:
        io.emit('system-notification', data);
    }
  });
}

// Utility function to emit events from other parts of the application
export function emitBookingUpdate(io: Server, data: {
  bookingId: string;
  status: string;
  vendorId: string;
  userId: string;
}) {
  io.to(`user-${data.userId}`).emit('booking-updated', {
    bookingId: data.bookingId,
    status: data.status,
    timestamp: new Date().toISOString()
  });

  io.to(`vendor-${data.vendorId}`).emit('booking-updated', {
    bookingId: data.bookingId,
    status: data.status,
    timestamp: new Date().toISOString()
  });
}

export function emitPaymentUpdate(io: Server, data: {
  bookingId: string;
  paymentStatus: string;
  vendorId: string;
  userId: string;
}) {
  io.to(`user-${data.userId}`).emit('payment-updated', {
    bookingId: data.bookingId,
    paymentStatus: data.paymentStatus,
    timestamp: new Date().toISOString()
  });

  io.to(`vendor-${data.vendorId}`).emit('payment-updated', {
    bookingId: data.bookingId,
    paymentStatus: data.paymentStatus,
    timestamp: new Date().toISOString()
  });
}
