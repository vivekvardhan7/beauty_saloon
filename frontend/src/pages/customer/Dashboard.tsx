import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../contexts/LanguageContext';
import { 
  Calendar, 
  Clock, 
  MapPin, 
  Star, 
  Plus, 
  Search, 
  Clock3,
  CheckCircle,
  XCircle
} from 'lucide-react';

const CustomerDashboard: React.FC = () => {
  const { t } = useLanguage();

  // Mock data - in real app this would come from API
  const upcomingBookings = [
    {
      id: '1',
      service: 'Hair Styling',
      vendor: 'Sarah\'s Beauty Studio',
      date: '2024-01-15',
      time: '14:00',
      status: 'ACCEPTED',
      address: '789 Pine Street, Midtown'
    },
    {
      id: '2',
      service: 'Party Makeup',
      vendor: 'Maria\'s Glamour Services',
      date: '2024-01-20',
      time: '16:00',
      status: 'PENDING',
      address: '321 Elm Street, Westside'
    }
  ];

  const recentBookings = [
    {
      id: '3',
      service: 'Hair Styling',
      vendor: 'Sarah\'s Beauty Studio',
      date: '2024-01-10',
      status: 'COMPLETED',
      rating: 5
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'ACCEPTED':
        return 'text-green-600 bg-green-100';
      case 'PENDING':
        return 'text-yellow-600 bg-yellow-100';
      case 'COMPLETED':
        return 'text-blue-600 bg-blue-100';
      case 'CANCELLED':
        return 'text-red-600 bg-red-100';
      default:
        return 'text-gray-600 bg-gray-100';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'ACCEPTED':
        return <CheckCircle className="w-4 h-4" />;
      case 'PENDING':
        return <Clock3 className="w-4 h-4" />;
      case 'COMPLETED':
        return <CheckCircle className="w-4 h-4" />;
      case 'CANCELLED':
        return <XCircle className="w-4 h-4" />;
      default:
        return <Clock3 className="w-4 h-4" />;
    }
  };

  return (
    <div className="min-h-screen bg-cream-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-dark-brown-600">
            {t('customer.dashboard.title')}
          </h1>
          <p className="text-dark-brown-500 mt-2">
            {t('customer.dashboard.subtitle')}
          </p>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Link
            to="/customer/book"
            className="bg-white p-6 rounded-2xl shadow-soft hover:shadow-medium transition-all duration-200 border border-cream-200 hover:border-brown-200"
          >
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-brown-100 rounded-2xl flex items-center justify-center">
                <Plus className="w-6 h-6 text-brown-600" />
              </div>
              <div>
                <h3 className="font-semibold text-dark-brown-600">
                  {t('customer.dashboard.quickBook')}
                </h3>
                <p className="text-sm text-dark-brown-500">
                  {t('customer.dashboard.quickBookDesc')}
                </p>
              </div>
            </div>
          </Link>

          <Link
            to="/customer/shops"
            className="bg-white p-6 rounded-2xl shadow-soft hover:shadow-medium transition-all duration-200 border border-cream-200 hover:border-brown-200"
          >
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-dark-red-100 rounded-2xl flex items-center justify-center">
                <Search className="w-6 h-6 text-dark-red-600" />
              </div>
              <div>
                <h3 className="font-semibold text-dark-brown-600">
                  {t('customer.dashboard.findShops')}
                </h3>
                <p className="text-sm text-dark-brown-500">
                  {t('customer.dashboard.findShopsDesc')}
                </p>
              </div>
            </div>
          </Link>

          <Link
            to="/customer/bookings"
            className="bg-white p-6 rounded-2xl shadow-soft hover:shadow-medium transition-all duration-200 border border-cream-200 hover:border-brown-200"
          >
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-cream-300 rounded-2xl flex items-center justify-center">
                <Calendar className="w-6 h-6 text-dark-brown-600" />
              </div>
              <div>
                <h3 className="font-semibold text-dark-brown-600">
                  {t('customer.dashboard.viewAll')}
                </h3>
                <p className="text-sm text-dark-brown-500">
                  {t('customer.dashboard.viewAllDesc')}
                </p>
              </div>
            </div>
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Upcoming Bookings */}
          <div className="bg-white rounded-2xl shadow-soft p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-dark-brown-600">
                {t('customer.dashboard.upcomingBookings')}
              </h2>
              <Link
                to="/customer/bookings"
                className="text-brown-600 hover:text-brown-700 text-sm font-medium"
              >
                {t('common.viewAll')}
              </Link>
            </div>

            {upcomingBookings.length === 0 ? (
              <div className="text-center py-8">
                <Calendar className="w-12 h-12 text-dark-brown-300 mx-auto mb-4" />
                <p className="text-dark-brown-500">
                  {t('customer.dashboard.noUpcomingBookings')}
                </p>
                <Link
                  to="/customer/book"
                  className="inline-block mt-3 px-4 py-2 bg-brown-600 text-white rounded-xl hover:bg-brown-700 transition-colors duration-200"
                >
                  {t('customer.dashboard.bookNow')}
                </Link>
              </div>
            ) : (
              <div className="space-y-4">
                {upcomingBookings.map((booking) => (
                  <div
                    key={booking.id}
                    className="border border-cream-200 rounded-xl p-4 hover:border-brown-200 transition-colors duration-200"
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
                          {booking.vendor}
                        </p>
                        <div className="flex items-center space-x-4 text-sm text-dark-brown-500">
                          <div className="flex items-center space-x-1">
                            <Calendar className="w-4 h-4" />
                            <span>{new Date(booking.date).toLocaleDateString()}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <Clock className="w-4 h-4" />
                            <span>{booking.time}</span>
                          </div>
                        </div>
                        <div className="flex items-center space-x-1 mt-2 text-sm text-dark-brown-500">
                          <MapPin className="w-4 h-4" />
                          <span className="truncate">{booking.address}</span>
                        </div>
                      </div>
                      <Link
                        to={`/customer/track/${booking.id}`}
                        className="text-brown-600 hover:text-brown-700 text-sm font-medium"
                      >
                        {t('customer.dashboard.track')}
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Recent Bookings */}
          <div className="bg-white rounded-2xl shadow-soft p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-dark-brown-600">
                {t('customer.dashboard.recentBookings')}
              </h2>
              <Link
                to="/customer/bookings"
                className="text-brown-600 hover:text-brown-700 text-sm font-medium"
              >
                {t('common.viewAll')}
              </Link>
            </div>

            {recentBookings.length === 0 ? (
              <div className="text-center py-8">
                <Calendar className="w-12 h-12 text-dark-brown-300 mx-auto mb-4" />
                <p className="text-dark-brown-500">
                  {t('customer.dashboard.noRecentBookings')}
                </p>
              </div>
            ) : (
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
                          {booking.vendor}
                        </p>
                        <div className="flex items-center space-x-4 text-sm text-dark-brown-500">
                          <div className="flex items-center space-x-1">
                            <Calendar className="w-4 h-4" />
                            <span>{new Date(booking.date).toLocaleDateString()}</span>
                          </div>
                          {booking.rating && (
                            <div className="flex items-center space-x-1">
                              <Star className="w-4 h-4 text-yellow-500 fill-current" />
                              <span>{booking.rating}/5</span>
                            </div>
                          )}
                        </div>
                      </div>
                      {booking.status === 'COMPLETED' && !booking.rating && (
                        <Link
                          to={`/customer/reviews/${booking.id}`}
                          className="text-brown-600 hover:text-brown-700 text-sm font-medium"
                        >
                          {t('customer.dashboard.review')}
                        </Link>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CustomerDashboard;
