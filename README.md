# HOME BONZENGA Platform

A comprehensive beauty and wellness booking platform that connects customers with professional beauty service providers for at-home services.

## 🌟 Features

### For Customers
- **Browse Services**: Discover beauty services from verified professionals
- **Book Appointments**: Easy booking with date/time selection and add-ons
- **Real-time Tracking**: Monitor booking status and receive updates
- **Secure Payments**: Integrated Stripe payment processing
- **Reviews & Ratings**: Rate and review service providers
- **Multi-language Support**: French and English interfaces

### For Service Providers (Vendors)
- **Service Management**: Create and manage service offerings
- **Booking Management**: Accept/reject bookings and update status
- **Earnings Dashboard**: Track revenue and commission
- **Profile Management**: Update business information and availability
- **Real-time Notifications**: Instant updates on new bookings

### For Administrators
- **Vendor Approval**: Review and approve vendor applications
- **Platform Analytics**: Monitor platform performance and metrics
- **User Management**: Oversee customers and vendors
- **Payment Monitoring**: Track all financial transactions
- **System Notifications**: Send platform-wide announcements

## 🏗️ Architecture

### Backend (Node.js + Express + TypeScript)
- **RESTful API**: RESTful endpoints for all platform operations
- **Authentication**: JWT-based authentication with role-based access control
- **Database**: PostgreSQL with Prisma ORM
- **Real-time**: Socket.IO for live updates and notifications
- **Payments**: Stripe integration for secure payment processing
- **Validation**: Zod schema validation for all inputs
- **Security**: CORS, rate limiting, and input sanitization

### Frontend (React + TypeScript + Vite)
- **Modern UI**: Built with React 18 and TypeScript
- **Styling**: Tailwind CSS with custom design system
- **State Management**: Zustand for global state
- **Routing**: React Router for navigation
- **API Integration**: Axios with interceptors for authentication
- **Real-time**: Socket.IO client for live updates
- **Internationalization**: React-i18next for multi-language support

### Database Schema
- **Users**: Customer and vendor accounts with role-based permissions
- **Vendors**: Business profiles, services, and availability
- **Services**: Service offerings with pricing and categories
- **Bookings**: Appointment bookings and status
- **Payments**: Transaction records and Stripe integration
- **Earnings**: Vendor revenue tracking and commission calculations
- **Reviews**: Customer feedback and ratings

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- PostgreSQL 14+
- npm or yarn
- Stripe account (for payments)

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd mmt
   ```

2. **Install dependencies**
   ```bash
   # Backend
   cd backend
   npm install
   
   # Frontend
   cd ../frontend
   npm install
   ```

3. **Environment Setup**
   ```bash
   # Copy environment variables
   cp .env.example .env
   
   # Update with your configuration
   # Database, Stripe keys, JWT secrets, etc.
   ```

4. **Database Setup**
   ```bash
   cd backend
   npx prisma generate
   npx prisma db push
   ```

5. **Start Development Servers**
   ```bash
   # Backend (Port 3000)
   cd backend
   npm run dev
   
   # Frontend (Port 5173)
   cd ../frontend
   npm run dev
   ```

## 🔧 Configuration

### Environment Variables

#### Backend (.env)
```env
# Database
DATABASE_URL="postgresql://user:password@localhost:5432/homebonzenga"

# JWT
JWT_SECRET="your-jwt-secret"
JWT_REFRESH_SECRET="your-refresh-secret"

# Stripe
STRIPE_SECRET_KEY="sk_test_..."
STRIPE_WEBHOOK_SECRET="whsec_..."

# Application
PORT=3000
NODE_ENV=development
ACCEPT_MODE=instant
COMMISSION_RATE=0.15

# Email (SMTP)
SMTP_HOST="smtp.gmail.com"
SMTP_PORT=587
SMTP_USER="your-email@gmail.com"
SMTP_PASS="your-app-password"
```

#### Frontend (.env)
```env
VITE_API_URL=http://localhost:3000/api
VITE_STRIPE_PUBLISHABLE_KEY=pk_test_...
```

### Database Configuration
The platform uses PostgreSQL with the following key tables:
- `users` - User accounts and authentication
- `vendors` - Service provider profiles
- `services` - Available services and pricing
- `bookings` - Appointment bookings and status
- `payments` - Payment transactions
- `earnings` - Vendor revenue tracking

## 📱 API Endpoints

### Authentication
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/refresh` - Token refresh
- `GET /api/auth/me` - Get user profile

### Vendors
- `GET /api/vendors/nearby` - Find nearby vendors
- `GET /api/vendors/:id` - Get vendor details
- `GET /api/vendors/:id/services` - Get vendor services

### Services
- `GET /api/services` - List all services
- `GET /api/services/:id` - Get service details
- `POST /api/services` - Create service (vendor only)
- `PUT /api/services/:id` - Update service (vendor only)

### Bookings
- `POST /api/bookings` - Create new booking
- `GET /api/bookings/me` - Get user bookings
- `GET /api/bookings/:id` - Get booking details
- `PATCH /api/bookings/:id/cancel` - Cancel booking

### Payments
- `POST /api/payments/intent` - Create payment intent
- `GET /api/payments/history` - Payment history
- `POST /api/payments/webhook` - Stripe webhook handler

### Vendor Operations
- `GET /api/vendor/bookings` - Vendor's bookings
- `PATCH /api/vendor/bookings/:id/status` - Update booking status
- `GET /api/vendor/earnings` - Vendor earnings

### Admin Operations
- `GET /api/admin/dashboard` - Platform statistics
- `GET /api/admin/vendors` - Vendor management
- `PATCH /api/admin/vendors/:id/approve` - Approve vendor
- `GET /api/admin/bookings` - All bookings

## 🎨 Design System

### Color Palette
- **Cream**: `#FDFCFA` to `#B39475` - Warm, welcoming backgrounds
- **Brown**: `#F7F3F1` to `#3B221A` - Primary brand colors
- **Dark Brown**: `#F2EDEB` to `#2E130E` - Text and accents
- **Dark Red**: `#F5E6E6` to `#530000` - Call-to-action elements

### Typography
- **Font Family**: Inter (system fallback)
- **Weights**: 400 (regular), 500 (medium), 600 (semibold), 700 (bold)

### Components
- **Cards**: Rounded corners with soft shadows
- **Buttons**: Consistent styling with hover states
- **Forms**: Clean inputs with focus states
- **Modals**: Overlay dialogs for detailed views

## 🔒 Security Features

- **JWT Authentication**: Secure token-based authentication
- **Role-based Access**: Customer, Vendor, and Admin permissions
- **Input Validation**: Zod schema validation for all inputs
- **CORS Protection**: Configured for production deployment
- **Rate Limiting**: API request throttling
- **Secure Headers**: Security headers for production

## 🚀 Deployment

### Docker Deployment
```bash
# Build and run with Docker Compose
docker-compose up -d

# Or build individual containers
docker build -t homebonzenga-backend ./backend
docker build -t homebonzenga-frontend ./frontend
```

### Production Considerations
- Use environment-specific configurations
- Enable HTTPS with SSL certificates
- Set up proper database backups
- Configure monitoring and logging
- Set up CI/CD pipelines

## 🧪 Testing

```bash
# Backend tests
cd backend
npm test

# Frontend tests
cd frontend
npm test

# Run with coverage
npm run test:coverage
```

## 📊 Performance

- **Frontend**: Optimized with Vite for fast development and builds
- **Backend**: Efficient database queries with Prisma
- **Real-time**: Socket.IO for instant updates
- **Caching**: Implemented for frequently accessed data

## 🌍 Internationalization

The platform supports multiple languages:
- **French** (default)
- **English**

Translation files are located in `frontend/src/i18n/`

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Contact the development team
- Check the documentation

## 🔮 Roadmap

### Phase 1 (Current)
- ✅ Basic platform structure
- ✅ User authentication
- ✅ Vendor management
- ✅ Booking system
- ✅ Payment integration

### Phase 2 (Planned)
- 📱 Mobile app development
- 🔔 Advanced notifications
- 📊 Analytics dashboard
- 💳 Subscription plans
- 🌐 Multi-language expansion

### Phase 3 (Future)
- 🤖 AI-powered recommendations
- 📍 Advanced location services
- 🎥 Video consultations
- 💼 Business management tools
- 🔗 API marketplace

---

**HOME BONZENGA** - Bringing beauty services to your doorstep! ✨
