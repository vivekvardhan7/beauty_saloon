import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../contexts/LanguageContext';
import { 
  Calendar, 
  Clock, 
  MapPin, 
  DollarSign, 
  TrendingUp, 
  Users, 
  Star,
  CheckCircle,
  Clock3,
  XCircle,
  Plus,
  Settings
} from 'lucide-react';

const VendorDashboard: React.FC = () => {
  const { t } = useLanguage();

  // Mock data - in real app this would come from API
  const todayAppointments = [
    {
      id: '1',
      customerName: 'Emma Wilson',
      service: 'Hair Styling',
      time: '14:00',
      status: 'ACCEPTED',
      address: '789 Pine Street, Midtown',
      amount: 125.00
    },
    {
      id: '2',
      customerName: 'Sophie Martin',
      service: 'Party Makeup',
      time: '16:00',
      status: 'PENDING',
      address: '321 Elm Street, Westside',
      amount: 120.00
    }
  ];

  const earningsData = {
    today: 245.00,
    thisWeek: 1250.00,
    thisMonth: 5200.00,
    totalCustomers: 45,
    averageRating: 4.8
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'ACCEPTED':
        return 'text-green-600 bg-green-100';
      case 'PENDING':
        return 'text-yellow-600 bg-yellow-100';
      case 'ONGOING':
        return 'text-blue-600 bg-blue-100';
      case 'COMPLETED':
        return 'text-purple-600 bg-purple-100';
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
      case 'ONGOING':
        return <Clock className="w-4 h-4" />;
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
            {t('vendor.dashboard.title')}
          </h1>
          <p className="text-dark-brown-500 mt-2">
            {t('vendor.dashboard.subtitle')}
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white p-6 rounded-2xl shadow-soft border border-cream-200">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-green-100 rounded-2xl flex items-center justify-center">
                <DollarSign className="w-6 h-6 text-green-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-dark-brown-500">
                  {t('vendor.dashboard.todayEarnings')}
                </p>
                <p className="text-2xl font-bold text-dark-brown-600">
                  ${earningsData.today}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-soft border border-cream-200">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-blue-100 rounded-2xl flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-blue-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-dark-brown-500">
                  {t('vendor.dashboard.thisWeek')}
                </p>
                <p className="text-2xl font-bold text-dark-brown-600">
                  ${earningsData.thisWeek}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-soft border border-cream-200">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-purple-100 rounded-2xl flex items-center justify-center">
                <Users className="w-6 h-6 text-purple-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-dark-brown-500">
                  {t('vendor.dashboard.totalCustomers')}
                </p>
                <p className="text-2xl font-bold text-dark-brown-600">
                  {earningsData.totalCustomers}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl shadow-soft border border-cream-200">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-yellow-100 rounded-2xl flex items-center justify-center">
                <Star className="w-6 h-6 text-yellow-600 fill-current" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-dark-brown-500">
                  {t('vendor.dashboard.averageRating')}
                </p>
                <p className="text-2xl font-bold text-dark-brown-600">
                  {earningsData.averageRating}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Link
            to="/vendor/services"
            className="bg-white p-6 rounded-2xl shadow-soft hover:shadow-medium transition-all duration-200 border border-cream-200 hover:border-brown-200"
          >
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-brown-100 rounded-2xl flex items-center justify-center">
                <Plus className="w-6 h-6 text-brown-600" />
              </div>
              <div>
                <h3 className="font-semibold text-dark-brown-600">
                  {t('vendor.dashboard.manageServices')}
                </h3>
                <p className="text-sm text-dark-brown-500">
                  {t('vendor.dashboard.manageServicesDesc')}
                </p>
              </div>
            </div>
          </Link>

          <Link
            to="/vendor/bookings"
            className="bg-white p-6 rounded-2xl shadow-soft hover:shadow-medium transition-all duration-200 border border-cream-200 hover:border-brown-200"
          >
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-dark-red-100 rounded-2xl flex items-center justify-center">
                <Calendar className="w-6 h-6 text-dark-red-600" />
              </div>
              <div>
                <h3 className="font-semibold text-dark-brown-600">
                  {t('vendor.dashboard.viewBookings')}
                </h3>
                <p className="text-sm text-dark-brown-500">
                  {t('vendor.dashboard.viewBookingsDesc')}
                </p>
              </div>
            </div>
          </Link>

          <Link
            to="/vendor/settings"
            className="bg-white p-6 rounded-2xl shadow-soft hover:shadow-medium transition-all duration-200 border border-cream-200 hover:border-brown-200"
          >
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-cream-300 rounded-2xl flex items-center justify-center">
                <Settings className="w-6 h-6 text-dark-brown-600" />
              </div>
              <div>
                <h3 className="font-semibold text-dark-brown-600">
                  {t('vendor.dashboard.settings')}
                </h3>
                <p className="text-sm text-dark-brown-500">
                  {t('vendor.dashboard.settingsDesc')}
                </p>
              </div>
            </div>
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Today's Appointments */}
          <div className="bg-white rounded-2xl shadow-soft p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-dark-brown-600">
                {t('vendor.dashboard.todayAppointments')}
              </h2>
              <Link
                to="/vendor/bookings"
                className="text-brown-600 hover:text-brown-700 text-sm font-medium"
              >
                {t('common.viewAll')}
              </Link>
            </div>

            {todayAppointments.length === 0 ? (
              <div className="text-center py-8">
                <Calendar className="w-12 h-12 text-dark-brown-300 mx-auto mb-4" />
                <p className="text-dark-brown-500">
                  {t('vendor.dashboard.noAppointmentsToday')}
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {todayAppointments.map((appointment) => (
                  <div
                    key={appointment.id}
                    className="border border-cream-200 rounded-xl p-4 hover:border-brown-200 transition-colors duration-200"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center space-x-2 mb-2">
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(appointment.status)}`}>
                            {getStatusIcon(appointment.status)}
                            <span className="ml-1">{t(`booking.status.${appointment.status.toLowerCase()}`)}</span>
                          </span>
                        </div>
                        <h3 className="font-medium text-dark-brown-600 mb-1">
                          {appointment.service}
                        </h3>
                        <p className="text-sm text-dark-brown-500 mb-2">
                          {appointment.customerName}
                        </p>
                        <div className="flex items-center space-x-4 text-sm text-dark-brown-500">
                          <div className="flex items-center space-x-1">
                            <Clock className="w-4 h-4" />
                            <span>{appointment.time}</span>
                          </div>
                          <div className="flex items-center space-x-1">
                            <DollarSign className="w-4 h-4" />
                            <span>${appointment.amount}</span>
                          </div>
                        </div>
                        <div className="flex items-center space-x-1 mt-2 text-sm text-dark-brown-500">
                          <MapPin className="w-4 h-4" />
                          <span className="truncate">{appointment.address}</span>
                        </div>
                      </div>
                      <div className="flex flex-col space-y-2">
                        <Link
                          to={`/vendor/bookings/${appointment.id}`}
                          className="text-brown-600 hover:text-brown-700 text-sm font-medium"
                        >
                          {t('vendor.dashboard.viewDetails')}
                        </Link>
                        {appointment.status === 'PENDING' && (
                          <div className="flex space-x-2">
                            <button className="px-3 py-1 bg-green-600 text-white text-xs rounded-lg hover:bg-green-700 transition-colors duration-200">
                              {t('vendor.dashboard.accept')}
                            </button>
                            <button className="px-3 py-1 bg-red-600 text-white text-xs rounded-lg hover:bg-red-700 transition-colors duration-200">
                              {t('vendor.dashboard.decline')}
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Earnings Overview */}
          <div className="bg-white rounded-2xl shadow-soft p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-semibold text-dark-brown-600">
                {t('vendor.dashboard.earningsOverview')}
              </h2>
              <Link
                to="/vendor/earnings"
                className="text-brown-600 hover:text-brown-700 text-sm font-medium"
              >
                {t('common.viewAll')}
              </Link>
            </div>

            <div className="space-y-6">
              <div className="flex items-center justify-between p-4 bg-cream-50 rounded-xl">
                <div>
                  <p className="text-sm text-dark-brown-500">
                    {t('vendor.dashboard.thisMonth')}
                  </p>
                  <p className="text-2xl font-bold text-dark-brown-600">
                    ${earningsData.thisMonth}
                  </p>
                </div>
                <div className="w-12 h-12 bg-green-100 rounded-2xl flex items-center justify-center">
                  <TrendingUp className="w-6 h-6 text-green-600" />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="text-center p-4 bg-cream-50 rounded-xl">
                  <p className="text-sm text-dark-brown-500">
                    {t('vendor.dashboard.thisWeek')}
                  </p>
                  <p className="text-xl font-bold text-dark-brown-600">
                    ${earningsData.thisWeek}
                  </p>
                </div>
                <div className="text-center p-4 bg-cream-50 rounded-xl">
                  <p className="text-sm text-dark-brown-500">
                    {t('vendor.dashboard.today')}
                  </p>
                  <p className="text-xl font-bold text-dark-brown-600">
                    ${earningsData.today}
                  </p>
                </div>
              </div>

              <div className="border-t border-cream-200 pt-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-dark-brown-500">
                    {t('vendor.dashboard.commissionRate')}
                  </span>
                  <span className="text-sm font-medium text-dark-brown-600">
                    15%
                  </span>
                </div>
                <div className="flex items-center justify-between mt-2">
                  <span className="text-sm text-dark-brown-500">
                    {t('vendor.dashboard.netEarnings')}
                  </span>
                  <span className="text-sm font-medium text-dark-brown-600">
                    ${(earningsData.thisMonth * 0.85).toFixed(2)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default VendorDashboard;
