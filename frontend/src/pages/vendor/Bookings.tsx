import React, { useState } from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import { 
  Calendar, 
  Clock, 
  MapPin, 
  User, 
  DollarSign, 
  CheckCircle,
  XCircle,
  Clock3,
  Search,
  Filter,
  Eye,
  Tag
} from 'lucide-react';

interface Booking {
  id: string;
  customerName: string;
  service: string;
  scheduledAt: string;
  status: string;
  totalAmount: number;
  address: string;
  notes?: string;
  addons: Array<{ name: string; price: number; qty: number }>;
}

const VendorBookings: React.FC = () => {
  const { t } = useLanguage();
  const [bookings, setBookings] = useState<Booking[]>([
    {
      id: '1',
      customerName: 'Emma Wilson',
      service: 'Hair Styling',
      scheduledAt: '2024-01-15T14:00:00',
      status: 'ACCEPTED',
      totalAmount: 125.00,
      address: '789 Pine Street, Midtown, New York, NY 10001',
      notes: 'Please bring extra hair products',
      addons: [
        { name: 'Hair Extensions', price: 50.00, qty: 1 }
      ]
    },
    {
      id: '2',
      customerName: 'Sophie Martin',
      service: 'Party Makeup',
      scheduledAt: '2024-01-16T16:00:00',
      status: 'PENDING',
      totalAmount: 120.00,
      address: '321 Elm Street, Westside, New York, NY 10002',
      addons: []
    },
    {
      id: '3',
      customerName: 'Alex Johnson',
      service: 'Hair Styling',
      scheduledAt: '2024-01-17T10:00:00',
      status: 'COMPLETED',
      totalAmount: 75.00,
      address: '456 Oak Avenue, Uptown, New York, NY 10003',
      addons: []
    }
  ]);

  const [searchTerm, setSearchTerm] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('all');
  const [selectedDate, setSelectedDate] = useState('');
  const [loading, setLoading] = useState(false);
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null);

  const statuses = ['all', 'PENDING', 'ACCEPTED', 'ONGOING', 'COMPLETED', 'CANCELLED'];

  const filteredBookings = bookings.filter(booking => {
    const matchesSearch = booking.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         booking.service.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = selectedStatus === 'all' || booking.status === selectedStatus;
    const matchesDate = !selectedDate || booking.scheduledAt.startsWith(selectedDate);
    return matchesSearch && matchesStatus && matchesDate;
  });

  const handleStatusUpdate = async (bookingId: string, newStatus: string) => {
    setLoading(true);
    
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      setBookings(bookings.map(booking => 
        booking.id === bookingId ? { ...booking, status: newStatus } : booking
      ));
    } catch (error) {
      console.error('Failed to update booking status:', error);
    } finally {
      setLoading(false);
    }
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

  const formatDateTime = (dateTimeString: string) => {
    const date = new Date(dateTimeString);
    return {
      date: date.toLocaleDateString(),
      time: date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
  };

  const getStatusActions = (status: string) => {
    switch (status) {
      case 'PENDING':
        return (
          <div className="flex space-x-2">
            <button
              onClick={() => handleStatusUpdate(selectedBooking!.id, 'ACCEPTED')}
              disabled={loading}
              className="px-3 py-1 bg-green-600 text-white text-xs rounded-lg hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
            >
              {t('vendor.bookings.accept')}
            </button>
            <button
              onClick={() => handleStatusUpdate(selectedBooking!.id, 'REJECTED')}
              disabled={loading}
              className="px-3 py-1 bg-red-600 text-white text-xs rounded-lg hover:bg-red-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
            >
              {t('vendor.bookings.reject')}
            </button>
          </div>
        );
      case 'ACCEPTED':
        return (
          <button
            onClick={() => handleStatusUpdate(selectedBooking!.id, 'ONGOING')}
            disabled={loading}
            className="px-3 py-1 bg-blue-600 text-white text-xs rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
          >
            {t('vendor.bookings.start')}
          </button>
        );
      case 'ONGOING':
        return (
          <button
            onClick={() => handleStatusUpdate(selectedBooking!.id, 'COMPLETED')}
            disabled={loading}
            className="px-3 py-1 bg-purple-600 text-white text-xs rounded-lg hover:bg-purple-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-200"
          >
            {t('vendor.bookings.complete')}
          </button>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-cream-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-dark-brown-600">
            {t('vendor.bookings.title')}
          </h1>
          <p className="text-dark-brown-500 mt-2">
            {t('vendor.bookings.subtitle')}
          </p>
        </div>

        {/* Search and Filters */}
        <div className="bg-white rounded-2xl shadow-soft p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {/* Search */}
            <div className="md:col-span-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-dark-brown-400" />
                <input
                  type="text"
                  placeholder={t('vendor.bookings.searchPlaceholder')}
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-cream-200 rounded-xl focus:ring-2 focus:ring-brown-500 focus:border-transparent transition-all duration-200"
                />
              </div>
            </div>

            {/* Status Filter */}
            <div>
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
                className="w-full px-4 py-3 border border-cream-200 rounded-xl focus:ring-2 focus:ring-brown-500 focus:border-transparent transition-all duration-200"
              >
                {statuses.map(status => (
                  <option key={status} value={status}>
                    {status === 'all' ? t('vendor.bookings.allStatuses') : t(`booking.status.${status.toLowerCase()}`)}
                  </option>
                ))}
              </select>
            </div>

            {/* Date Filter */}
            <div>
              <input
                type="date"
                value={selectedDate}
                onChange={(e) => setSelectedDate(e.target.value)}
                className="w-full px-4 py-3 border border-cream-200 rounded-xl focus:ring-2 focus:ring-brown-500 focus:border-transparent transition-all duration-200"
              />
            </div>
          </div>
        </div>

        {/* Bookings List */}
        <div className="space-y-4">
          {filteredBookings.map((booking) => (
            <div
              key={booking.id}
              className="bg-white rounded-2xl shadow-soft p-6 hover:shadow-medium transition-all duration-200 cursor-pointer"
              onClick={() => setSelectedBooking(booking)}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(booking.status)}`}>
                      {getStatusIcon(booking.status)}
                      <span className="ml-1">{t(`booking.status.${booking.status.toLowerCase()}`)}</span>
                    </span>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    <div className="flex items-center space-x-2">
                      <User className="w-4 h-4 text-dark-brown-400" />
                      <div>
                        <p className="text-sm text-dark-brown-500">{t('vendor.bookings.customer')}</p>
                        <p className="font-medium text-dark-brown-600">{booking.customerName}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <Tag className="w-4 h-4 text-dark-brown-400" />
                      <div>
                        <p className="text-sm text-dark-brown-500">{t('vendor.bookings.service')}</p>
                        <p className="font-medium text-dark-brown-600">{booking.service}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <Calendar className="w-4 h-4 text-dark-brown-400" />
                      <div>
                        <p className="text-sm text-dark-brown-500">{t('vendor.bookings.date')}</p>
                        <p className="font-medium text-dark-brown-600">{formatDateTime(booking.scheduledAt).date}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <Clock className="w-4 h-4 text-dark-brown-400" />
                      <div>
                        <p className="text-sm text-dark-brown-500">{t('vendor.bookings.time')}</p>
                        <p className="font-medium text-dark-brown-600">{formatDateTime(booking.scheduledAt).time}</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="flex items-center space-x-2">
                      <MapPin className="w-4 h-4 text-dark-brown-400" />
                      <div>
                        <p className="text-sm text-dark-brown-500">{t('vendor.bookings.address')}</p>
                        <p className="font-medium text-dark-brown-600">{booking.address}</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <DollarSign className="w-4 h-4 text-dark-brown-400" />
                      <div>
                        <p className="text-sm text-dark-brown-500">{t('vendor.bookings.totalAmount')}</p>
                        <p className="font-medium text-dark-brown-600">${booking.totalAmount.toFixed(2)}</p>
                      </div>
                    </div>
                  </div>
                  
                  {booking.addons.length > 0 && (
                    <div className="mt-4">
                      <p className="text-sm text-dark-brown-500 mb-2">{t('vendor.bookings.addons')}:</p>
                      <div className="flex flex-wrap gap-2">
                        {booking.addons.map((addon, index) => (
                          <span
                            key={index}
                            className="px-2 py-1 bg-cream-100 text-dark-brown-600 text-xs rounded-lg"
                          >
                            {addon.name} (x{addon.qty}) +${addon.price}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                  
                  {booking.notes && (
                    <div className="mt-4">
                      <p className="text-sm text-dark-brown-500 mb-1">{t('vendor.bookings.notes')}:</p>
                      <p className="text-sm text-dark-brown-600 bg-cream-50 p-2 rounded-lg">
                        {booking.notes}
                      </p>
                    </div>
                  )}
                </div>
                
                <div className="flex items-center space-x-2 ml-4">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      setSelectedBooking(booking);
                    }}
                    className="p-2 text-brown-600 hover:text-brown-700 hover:bg-cream-100 rounded-lg transition-colors duration-200"
                    title={t('vendor.bookings.viewDetails')}
                  >
                    <Eye className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* No Results */}
        {filteredBookings.length === 0 && (
          <div className="text-center py-12">
            <Search className="w-16 h-16 text-dark-brown-300 mx-auto mb-4" />
            <h3 className="text-xl font-medium text-dark-brown-600 mb-2">
              {t('vendor.bookings.noResults')}
            </h3>
            <p className="text-dark-brown-500 mb-6">
              {t('vendor.bookings.noResultsDesc')}
            </p>
            <button
              onClick={() => {
                setSearchTerm('');
                setSelectedStatus('all');
                setSelectedDate('');
              }}
              className="bg-brown-600 text-white px-6 py-3 rounded-xl hover:bg-brown-700 transition-colors duration-200"
            >
              {t('vendor.bookings.clearFilters')}
            </button>
          </div>
        )}

        {/* Booking Details Modal */}
        {selectedBooking && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-2xl shadow-soft p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-semibold text-dark-brown-600">
                  {t('vendor.bookings.bookingDetails')}
                </h3>
                <button
                  onClick={() => setSelectedBooking(null)}
                  className="text-dark-brown-400 hover:text-dark-brown-600 transition-colors duration-200"
                >
                  <XCircle className="w-6 h-6" />
                </button>
              </div>
              
              <div className="space-y-6">
                {/* Status */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(selectedBooking.status)}`}>
                      {getStatusIcon(selectedBooking.status)}
                      <span className="ml-2">{t(`booking.status.${selectedBooking.status.toLowerCase()}`)}</span>
                    </span>
                  </div>
                  {getStatusActions(selectedBooking.status)}
                </div>
                
                {/* Customer Info */}
                <div className="bg-cream-50 rounded-xl p-4">
                  <h4 className="font-medium text-dark-brown-600 mb-3">{t('vendor.bookings.customerInfo')}</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-dark-brown-500">{t('vendor.bookings.customer')}</p>
                      <p className="font-medium text-dark-brown-600">{selectedBooking.customerName}</p>
                    </div>
                    <div>
                      <p className="text-sm text-dark-brown-500">{t('vendor.bookings.service')}</p>
                      <p className="font-medium text-dark-brown-600">{selectedBooking.service}</p>
                    </div>
                  </div>
                </div>
                
                {/* Schedule */}
                <div className="bg-cream-50 rounded-xl p-4">
                  <h4 className="font-medium text-dark-brown-600 mb-3">{t('vendor.bookings.schedule')}</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm text-dark-brown-500">{t('vendor.bookings.date')}</p>
                      <p className="font-medium text-dark-brown-600">{formatDateTime(selectedBooking.scheduledAt).date}</p>
                    </div>
                    <div>
                      <p className="text-sm text-dark-brown-500">{t('vendor.bookings.time')}</p>
                      <p className="font-medium text-dark-brown-600">{formatDateTime(selectedBooking.scheduledAt).time}</p>
                    </div>
                  </div>
                </div>
                
                {/* Location */}
                <div className="bg-cream-50 rounded-xl p-4">
                  <h4 className="font-medium text-dark-brown-600 mb-3">{t('vendor.bookings.location')}</h4>
                  <div className="flex items-start space-x-2">
                    <MapPin className="w-4 h-4 text-dark-brown-400 mt-0.5" />
                    <p className="text-dark-brown-600">{selectedBooking.address}</p>
                  </div>
                </div>
                
                {/* Pricing */}
                <div className="bg-cream-50 rounded-xl p-4">
                  <h4 className="font-medium text-dark-brown-600 mb-3">{t('vendor.bookings.pricing')}</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-dark-brown-500">{t('vendor.bookings.basePrice')}</span>
                      <span className="font-medium text-dark-brown-600">
                        ${(selectedBooking.totalAmount - selectedBooking.addons.reduce((sum, addon) => sum + (addon.price * addon.qty), 0)).toFixed(2)}
                      </span>
                    </div>
                    {selectedBooking.addons.map((addon, index) => (
                      <div key={index} className="flex justify-between">
                        <span className="text-dark-brown-500">{addon.name} (x{addon.qty})</span>
                        <span className="font-medium text-dark-brown-600">+${(addon.price * addon.qty).toFixed(2)}</span>
                      </div>
                    ))}
                    <div className="border-t border-cream-200 pt-2 flex justify-between">
                      <span className="font-medium text-dark-brown-600">{t('vendor.bookings.total')}</span>
                      <span className="font-bold text-dark-brown-600">${selectedBooking.totalAmount.toFixed(2)}</span>
                    </div>
                  </div>
                </div>
                
                {selectedBooking.notes && (
                  <div className="bg-cream-50 rounded-xl p-4">
                    <h4 className="font-medium text-dark-brown-600 mb-3">{t('vendor.bookings.notes')}</h4>
                    <p className="text-dark-brown-600">{selectedBooking.notes}</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default VendorBookings;
