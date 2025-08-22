import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../contexts/LanguageContext';
import { 
  Users, 
  Store, 
  Calendar, 
  DollarSign, 
  TrendingUp, 
  AlertTriangle,
  CheckCircle,
  Clock,
  Eye,
  Settings,
  BarChart3
} from 'lucide-react';

const AdminDashboard: React.FC = () => {
  const { t } = useLanguage();

  // Mock data - in real app this would come from API
  const platformStats = {
    totalVendors: 156,
    totalCustomers: 2847,
    totalBookings: 12450,
    totalRevenue: 187500.00,
    pendingVendors: 23,
    activeBookings: 342,
    monthlyGrowth: 12.5
  };

  const recentVendors = [
    {
      id: '1',
      name: 'Sarah Johnson',
      shopName: 'Sarah\'s Beauty Studio',
      status: 'APPROVED',
      joinDate: '2024-01-10',
      totalBookings: 45,
      rating: 4.8
    },
    {
      id: '2',
      name: 'Maria Rodriguez',
      shopName: 'Maria\'s Glamour Services',
      status: 'APPROVED',
      joinDate: '2024-01-08',
      totalBookings: 32,
      rating: 4.9
    },
    {
      id: '3',
      name: 'Alex Thompson',
      shopName: 'Alex\'s Hair & Beauty',
      status: 'PENDING',
      joinDate: '2024-01-12',
      totalBookings: 0,
      rating: 0
    }
  ];

  const recentBookings = [
    {
      id: '1',
      customerName: 'Emma Wilson',
      vendorName: 'Sarah\'s Beauty Studio',
      service: 'Hair Styling',
      amount: 125.00,
      status: 'COMPLETED',
      date: '2024-01-15'
    },
    {
      id: '2',
      customerName: 'Sophie Martin',
      vendorName: 'Maria\'s Glamour Services',
      service: 'Party Makeup',
      amount: 120.00,
      status: 'ONGOING',
      date: '2024-01-16'
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'APPROVED':
        return 'text-green-600 bg-green-100';
      case 'PENDING':
        return 'text-yellow-600 bg-yellow-100';
      case 'REJECTED':
        return 'text-red-600 bg-red-100';
      case 'SUSPENDED':
        return 'text-gray-600 bg-gray-100';
      case 'COMPLETED':
        return 'text-blue-600 bg-blue-100';
      case 'ONGOING':
        return 'text-purple-600 bg-purple-100';
      default:
        return 'text-gray-600 bg-gray-100';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'APPROVED':
        return <CheckCircle className="w-4 h-4" />;
      case 'PENDING':
        return <Clock className="w-4 h-4" />;
      case 'REJECTED':
        return <AlertTriangle className="w-4 h-4" />;
      case 'SUSPENDED':
        return <AlertTriangle className="w-4 h-4" />;
      case 'COMPLETED':
        return <CheckCircle className="w-4 h-4" />;
      case 'ONGOING':
        return <Clock className="w-4 h-4" />;
      default:
        return <Clock className="w-4 h-4" />;
    }
  };

  return (
    <div className="min-h-screen bg-cream-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-dark-brown-600">
            {t('admin.dashboard.title')}
          </h1>
          <p className="text-dark-brown-500 mt-2">
            {t('admin.dashboard.subtitle')}
          </p>
        </div>

        {/* Platform Stats */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-2xl shadow-soft border border-cream-200">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center">
                <Store className="w-6 h-6 text-blue-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-dark-brown-500">
                  {t('admin.dashboard.totalVendors')}
                </p>
                <p className="text-2xl font-bold text-dark-brown-600">
                  {platformStats.totalVendors}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-soft border border-cream-200">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-green-100 rounded-2xl flex items-center justify-center">
                <Users className="w-6 h-6 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-dark-brown-500">
                  {t('admin.dashboard.totalCustomers')}
                </p>
                <p className="text-2xl font-bold text-dark-brown-600">
                  {platformStats.totalCustomers.toLocaleString()}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-soft border border-cream-200">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-purple-100 rounded-2xl flex items-center justify-center">
                <Calendar className="w-6 h-6 text-purple-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-dark-brown-500">
                  {t('admin.dashboard.totalBookings')}
                </p>
                <p className="text-2xl font-bold text-dark-brown-600">
                  {platformStats.totalBookings.toLocaleString()}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-soft border border-cream-200">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-dark-red-100 rounded-2xl flex items-center justify-center">
                <DollarSign className="w-6 h-6 text-dark-red-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-dark-brown-500">
                  {t('admin.dashboard.totalRevenue')}
                </p>
                <p className="text-2xl font-bold text-dark-brown-600">
                  ${platformStats.totalRevenue.toLocaleString()}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Link
            to="/admin/vendors"
            className="bg-white p-6 rounded-2xl shadow-soft hover:shadow-medium transition-all duration-200 border border-cream-200 hover:border-brown-200"
          >
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-yellow-100 rounded-2xl flex items-center justify-center">
                <AlertTriangle className="w-6 h-6 text-yellow-600" />
              </div>
              <div>
                <h3 className="font-semibold text-dark-brown-600">
                  {t('admin.dashboard.pendingVendors')}
                </h3>
                <p className="text-sm text-dark-brown-500">
                  {platformStats.pendingVendors} {t('admin.dashboard.vendorsAwaiting')}
                </p>
              </div>
            </div>
          </Link>

          <Link
            to="/admin/bookings"
            className="bg-white p-6 rounded-2xl shadow-soft hover:shadow-medium transition-all duration-200 border border-cream-200 hover:border-brown-200"
          >
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center">
                <Calendar className="w-6 h-6 text-blue-600" />
              </div>
              <div>
                <h3 className="font-semibold text-dark-brown-600">
                  {t('admin.dashboard.activeBookings')}
                </h3>
                <p className="text-sm text-dark-brown-500">
                  {platformStats.activeBookings} {t('admin.dashboard.bookingsInProgress')}
                </p>
              </div>
            </div>
          </Link>

          <Link
            to="/admin/reports"
            className="bg-white p-6 rounded-2xl shadow-soft hover:shadow-medium transition-all duration-200 border border-cream-200 hover:border-brown-200"
          >
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-green-100 rounded-2xl flex items-center justify-center">
                <BarChart3 className="w-6 h-6 text-green-600" />
              </div>
              <div>
                <h3 className="font-semibold text-dark-brown-600">
                  {t('admin.dashboard.viewReports')}
                </h3>
                <p className="text-sm text-dark-brown-500">
                  {t('admin.dashboard.analyticsAndInsights')}
                </p>
              </div>
            </div>
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Recent Vendors */}
          <div className="bg-white rounded-2xl shadow-soft p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-dark-brown-600">
                {t('admin.dashboard.recentVendors')}
              </h2>
              <Link
                to="/admin/vendors"
                className="text-brown-600 hover:text-brown-700 text-sm font-medium"
              >
                {t('common.viewAll')}
              </Link>
            </div>

            <div className="space-y-4">
              {recentVendors.map((vendor) => (
                <div
                  key={vendor.id}
                  className="border border-cream-200 rounded-xl p-4 hover:border-brown-200 transition-colors duration-200"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(vendor.status)}`}>
                          {getStatusIcon(vendor.status)}
                          <span className="ml-1">{t(`vendor.status.${vendor.status.toLowerCase()}`)}</span>
                        </span>
                      </div>
                      <h3 className="font-medium text-dark-brown-600 mb-1">
                        {vendor.shopName}
                      </h3>
                      <p className="text-sm text-dark-brown-500 mb-2">
                        {vendor.name}
                      </p>
                      <div className="flex items-center space-x-4 text-sm text-dark-brown-500">
                        <div className="flex items-center space-x-1">
                          <Calendar className="w-4 h-4" />
                          <span>{new Date(vendor.joinDate).toLocaleDateString()}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Calendar className="w-4 h-4" />
                          <span>{vendor.totalBookings} {t('admin.dashboard.bookings')}</span>
                        </div>
                        {vendor.rating > 0 && (
                          <div className="flex items-center space-x-1">
                            <span className="text-yellow-500">★</span>
                            <span>{vendor.rating}</span>
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="flex flex-col space-y-2">
                      <Link
                        to={`/admin/vendors/${vendor.id}`}
                        className="text-brown-600 hover:text-brown-700 text-sm font-medium"
                      >
                        {t('admin.dashboard.viewDetails')}
                      </Link>
                      {vendor.status === 'PENDING' && (
                        <div className="flex space-x-2">
                          <button className="px-3 py-1 bg-green-600 text-white text-xs rounded-lg hover:bg-green-700 transition-colors duration-200">
                            {t('admin.dashboard.approve')}
                          </button>
                          <button className="px-3 py-1 bg-red-600 text-white text-xs rounded-lg hover:bg-red-700 transition-colors duration-200">
                            {t('admin.dashboard.reject')}
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Bookings */}
          <div className="bg-white rounded-2xl shadow-soft p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-dark-brown-600">
                {t('admin.dashboard.recentBookings')}
              </h2>
              <Link
                to="/admin/bookings"
                className="text-brown-600 hover:text-brown-700 text-sm font-medium"
              >
                {t('common.viewAll')}
              </Link>
            </div>

            <div className="space-y-4">
              {recentBookings.map((booking) => (
                <div
                  key={booking.id}
                  className="border border-cream-200 rounded-xl p-4"
                >
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(booking.status)}`}>
                          {getStatusIcon(booking.status)}
                          <span className="ml-1">{t(`booking.status.${booking.status.toLowerCase()}`)}</span>
                        </span>
                      </div>
                      <h3 className="font-medium text-dark-brown-600 mb-1">
                        {booking.service}
                      </h3>
                      <p className="text-sm text-dark-brown-500 mb-2">
                        {booking.customerName} → {booking.vendorName}
                      </p>
                      <div className="flex items-center space-x-4 text-sm text-dark-brown-500">
                        <div className="flex items-center space-x-1">
                          <Calendar className="w-4 h-4" />
                          <span>{new Date(booking.date).toLocaleDateString()}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <DollarSign className="w-4 h-4" />
                          <span>${booking.amount}</span>
                        </div>
                      </div>
                    </div>
                    <Link
                      to={`/admin/bookings/${booking.id}`}
                      className="text-brown-600 hover:text-brown-700 text-sm font-medium"
                    >
                      {t('admin.dashboard.viewDetails')}
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Growth Metrics */}
        <div className="mt-8 bg-white rounded-2xl shadow-soft p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold text-dark-brown-600">
              {t('admin.dashboard.growthMetrics')}
            </h2>
            <div className="flex items-center space-x-2 text-green-600">
              <TrendingUp className="w-5 h-5" />
              <span className="text-sm font-medium">
                +{platformStats.monthlyGrowth}% {t('admin.dashboard.thisMonth')}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center p-4 bg-cream-50 rounded-xl">
              <p className="text-sm text-dark-brown-500">
                {t('admin.dashboard.newVendors')}
              </p>
              <p className="text-2xl font-bold text-dark-brown-600">
                +12
              </p>
              <p className="text-xs text-green-600 mt-1">
                +8% {t('admin.dashboard.fromLastMonth')}
              </p>
            </div>
            <div className="text-center p-4 bg-cream-50 rounded-xl">
              <p className="text-sm text-dark-brown-500">
                {t('admin.dashboard.newCustomers')}
              </p>
              <p className="text-2xl font-bold text-dark-brown-600">
                +156
              </p>
              <p className="text-xs text-green-600 mt-1">
                +15% {t('admin.dashboard.fromLastMonth')}
              </p>
            </div>
            <div className="text-center p-4 bg-cream-50 rounded-xl">
              <p className="text-sm text-dark-brown-500">
                {t('admin.dashboard.revenueGrowth')}
              </p>
              <p className="text-2xl font-bold text-dark-brown-600">
                +{platformStats.monthlyGrowth}%
              </p>
              <p className="text-xs text-green-600 mt-1">
                {t('admin.dashboard.steadyGrowth')}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
