import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { AuthProvider } from './contexts/AuthContext';
import { SocketProvider } from './contexts/SocketContext';
import { LanguageProvider } from './contexts/LanguageContext';

// Layout components
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import ProtectedRoute from './components/auth/ProtectedRoute';

// Public pages
import Home from './pages/public/Home';
import Login from './pages/public/Login';
import Register from './pages/public/Register';
import About from './pages/public/About';
import Contact from './pages/public/Contact';
import FAQ from './pages/public/FAQ';
import ForgotPassword from './pages/public/ForgotPassword';
import ResetPassword from './pages/public/ResetPassword';

// Customer pages
import CustomerDashboard from './pages/customer/Dashboard';
import Browse from './pages/customer/Browse';
import Shops from './pages/customer/Shops';
import ShopDetails from './pages/customer/ShopDetails';
import BookWizard from './pages/customer/BookWizard';
import Book from './pages/customer/Book';
import MyBookings from './pages/customer/MyBookings';
import Track from './pages/customer/Track';
import CustomerProfile from './pages/customer/Profile';
import Reviews from './pages/customer/Reviews';

// Vendor pages
import VendorDashboard from './pages/vendor/Dashboard';
import VendorServices from './pages/vendor/Services';
import VendorProducts from './pages/vendor/Products';
import Availability from './pages/vendor/Availability';
import VendorBookings from './pages/vendor/Bookings';
import Earnings from './pages/vendor/Earnings';
import VendorReviews from './pages/vendor/Reviews';
import VendorProfile from './pages/vendor/Profile';
import VendorSettings from './pages/vendor/Settings';

// Admin pages
import AdminDashboard from './pages/admin/Dashboard';
import AdminVendors from './pages/admin/Vendors';
import AdminCustomers from './pages/admin/Customers';
import Categories from './pages/admin/Categories';
import AdminBookings from './pages/admin/Bookings';
import AdminProducts from './pages/admin/Products';
import AdminPayments from './pages/admin/Payments';
import Commission from './pages/admin/Commission';
import Content from './pages/admin/Content';
import Reports from './pages/admin/Reports';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <LanguageProvider>
        <AuthProvider>
          <SocketProvider>
            <div className="min-h-screen bg-cream-50 flex flex-col">
              <Navbar />
              <main className="flex-1">
                <Routes>
                  {/* Public routes */}
                  <Route path="/" element={<Home />} />
                  <Route path="/login" element={<Login />} />
                  <Route path="/register" element={<Register />} />
                  <Route path="/about" element={<About />} />
                  <Route path="/contact" element={<Contact />} />
                  <Route path="/faq" element={<FAQ />} />
                  <Route path="/forgot-password" element={<ForgotPassword />} />
                  <Route path="/reset-password/:token" element={<ResetPassword />} />

                  {/* Customer routes */}
                  <Route
                    path="/customer"
                    element={
                      <ProtectedRoute allowedRoles={['CUSTOMER']}>
                        <Navigate to="/customer/dashboard" replace />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/customer/dashboard"
                    element={
                      <ProtectedRoute allowedRoles={['CUSTOMER']}>
                        <CustomerDashboard />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/customer/browse"
                    element={
                      <ProtectedRoute allowedRoles={['CUSTOMER']}>
                        <Browse />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/customer/shops"
                    element={
                      <ProtectedRoute allowedRoles={['CUSTOMER']}>
                        <Shops />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/customer/shops/:id"
                    element={
                      <ProtectedRoute allowedRoles={['CUSTOMER']}>
                        <ShopDetails />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/customer/book"
                    element={
                      <ProtectedRoute allowedRoles={['CUSTOMER']}>
                        <BookWizard />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/customer/book-service"
                    element={
                      <ProtectedRoute allowedRoles={['CUSTOMER']}>
                        <Book />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/customer/bookings"
                    element={
                      <ProtectedRoute allowedRoles={['CUSTOMER']}>
                        <MyBookings />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/customer/track/:id"
                    element={
                      <ProtectedRoute allowedRoles={['CUSTOMER']}>
                        <Track />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/customer/profile"
                    element={
                      <ProtectedRoute allowedRoles={['CUSTOMER']}>
                        <CustomerProfile />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/customer/reviews/:id"
                    element={
                      <ProtectedRoute allowedRoles={['CUSTOMER']}>
                        <Reviews />
                      </ProtectedRoute>
                    }
                  />

                  {/* Vendor routes */}
                  <Route
                    path="/vendor"
                    element={
                      <ProtectedRoute allowedRoles={['VENDOR']}>
                        <Navigate to="/vendor/dashboard" replace />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/vendor/dashboard"
                    element={
                      <ProtectedRoute allowedRoles={['VENDOR']}>
                        <VendorDashboard />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/vendor/services"
                    element={
                      <ProtectedRoute allowedRoles={['VENDOR']}>
                        <VendorServices />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/vendor/products"
                    element={
                      <ProtectedRoute allowedRoles={['VENDOR']}>
                        <VendorProducts />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/vendor/availability"
                    element={
                      <ProtectedRoute allowedRoles={['VENDOR']}>
                        <Availability />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/vendor/bookings"
                    element={
                      <ProtectedRoute allowedRoles={['VENDOR']}>
                        <VendorBookings />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/vendor/earnings"
                    element={
                      <ProtectedRoute allowedRoles={['VENDOR']}>
                        <Earnings />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/vendor/reviews"
                    element={
                      <ProtectedRoute allowedRoles={['VENDOR']}>
                        <VendorReviews />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/vendor/profile"
                    element={
                      <ProtectedRoute allowedRoles={['VENDOR']}>
                        <VendorProfile />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/vendor/settings"
                    element={
                      <ProtectedRoute allowedRoles={['VENDOR']}>
                        <VendorSettings />
                      </ProtectedRoute>
                    }
                  />

                  {/* Admin routes */}
                  <Route
                    path="/admin"
                    element={
                      <ProtectedRoute allowedRoles={['ADMIN']}>
                        <Navigate to="/admin/dashboard" replace />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/admin/dashboard"
                    element={
                      <ProtectedRoute allowedRoles={['ADMIN']}>
                        <AdminDashboard />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/admin/vendors"
                    element={
                      <ProtectedRoute allowedRoles={['ADMIN']}>
                        <AdminVendors />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/admin/customers"
                    element={
                      <ProtectedRoute allowedRoles={['ADMIN']}>
                        <AdminCustomers />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/admin/categories"
                    element={
                      <ProtectedRoute allowedRoles={['ADMIN']}>
                        <Categories />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/admin/bookings"
                    element={
                      <ProtectedRoute allowedRoles={['ADMIN']}>
                        <AdminBookings />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/admin/products"
                    element={
                      <ProtectedRoute allowedRoles={['ADMIN']}>
                        <AdminProducts />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/admin/payments"
                    element={
                      <ProtectedRoute allowedRoles={['ADMIN']}>
                        <AdminPayments />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/admin/commission"
                    element={
                      <ProtectedRoute allowedRoles={['ADMIN']}>
                        <Commission />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/admin/content"
                    element={
                      <ProtectedRoute allowedRoles={['ADMIN']}>
                        <Content />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/admin/reports"
                    element={
                      <ProtectedRoute allowedRoles={['ADMIN']}>
                        <Reports />
                      </ProtectedRoute>
                    }
                  />

                  {/* Catch all route */}
                  <Route path="*" element={<Navigate to="/" replace />} />
                </Routes>
              </main>
              <Footer />
            </div>
          </SocketProvider>
        </AuthProvider>
      </LanguageProvider>
    </QueryClientProvider>
  );
}

export default App;
