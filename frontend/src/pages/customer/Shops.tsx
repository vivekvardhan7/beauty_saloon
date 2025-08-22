import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../contexts/LanguageContext';
import { 
  MapPin, 
  Star, 
  Clock, 
  Search, 
  Filter,
  Navigation,
  Phone,
  Mail
} from 'lucide-react';

interface Shop {
  id: string;
  shopName: string;
  description: string;
  address: string;
  latitude: number;
  longitude: number;
  distance: number;
  rating: number;
  reviewCount: number;
  services: string[];
  workingHours: any;
}

const Shops: React.FC = () => {
  const { t } = useLanguage();
  const [shops, setShops] = useState<Shop[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('distance');

  // Mock data - in real app this would come from API
  useEffect(() => {
    const mockShops: Shop[] = [
      {
        id: '1',
        shopName: 'Sarah\'s Beauty Studio',
        description: 'Professional hair styling and makeup services at your home',
        address: '123 Main Street, Downtown',
        latitude: 40.7128,
        longitude: -74.0060,
        distance: 0.8,
        rating: 4.8,
        reviewCount: 45,
        services: ['Hair Styling', 'Makeup', 'Hair Coloring'],
        workingHours: {
          monday: { start: '09:00', end: '18:00' },
          tuesday: { start: '09:00', end: '18:00' },
          wednesday: { start: '09:00', end: '18:00' },
          thursday: { start: '09:00', end: '18:00' },
          friday: { start: '09:00', end: '18:00' },
          saturday: { start: '10:00', end: '16:00' },
          sunday: { start: '10:00', end: '16:00' }
        }
      },
      {
        id: '2',
        shopName: 'Maria\'s Glamour Services',
        description: 'Luxury makeup and facial treatments for special occasions',
        address: '456 Oak Avenue, Uptown',
        latitude: 40.7589,
        longitude: -73.9851,
        distance: 2.1,
        rating: 4.9,
        reviewCount: 32,
        services: ['Makeup', 'Facial Treatments', 'Bridal Services'],
        workingHours: {
          monday: { start: '10:00', end: '19:00' },
          tuesday: { start: '10:00', end: '19:00' },
          wednesday: { start: '10:00', end: '19:00' },
          thursday: { start: '10:00', end: '19:00' },
          friday: { start: '10:00', end: '19:00' },
          saturday: { start: '11:00', end: '17:00' },
          sunday: { start: '11:00', end: '17:00' }
        }
      },
      {
        id: '3',
        shopName: 'Elegant Beauty Solutions',
        description: 'Comprehensive beauty services including hair, makeup, and skincare',
        address: '789 Pine Street, Midtown',
        latitude: 40.7505,
        longitude: -73.9934,
        distance: 3.5,
        rating: 4.7,
        reviewCount: 28,
        services: ['Hair Styling', 'Makeup', 'Skincare', 'Nail Art'],
        workingHours: {
          monday: { start: '08:00', end: '20:00' },
          tuesday: { start: '08:00', end: '20:00' },
          wednesday: { start: '08:00', end: '20:00' },
          thursday: { start: '08:00', end: '20:00' },
          friday: { start: '08:00', end: '20:00' },
          saturday: { start: '09:00', end: '18:00' },
          sunday: { start: '09:00', end: '18:00' }
        }
      }
    ];

    setShops(mockShops);
    setLoading(false);
  }, []);

  const filteredShops = shops.filter(shop => {
    const matchesSearch = shop.shopName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         shop.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || shop.services.includes(selectedCategory);
    return matchesSearch && matchesCategory;
  });

  const sortedShops = [...filteredShops].sort((a, b) => {
    switch (sortBy) {
      case 'distance':
        return a.distance - b.distance;
      case 'rating':
        return b.rating - a.rating;
      case 'name':
        return a.shopName.localeCompare(b.shopName);
      default:
        return 0;
    }
  });

  const getWorkingHours = (workingHours: any) => {
    const today = new Date().toLocaleDateString('en-US', { weekday: 'lowercase' });
    const hours = workingHours[today];
    if (hours) {
      return `${hours.start} - ${hours.end}`;
    }
    return 'Closed today';
  };

  const getStatusColor = (distance: number) => {
    if (distance <= 1) return 'text-green-600 bg-green-100';
    if (distance <= 3) return 'text-yellow-600 bg-yellow-100';
    return 'text-red-600 bg-red-100';
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-cream-50 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-brown-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-cream-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-dark-brown-600">
            {t('customer.shops.title')}
          </h1>
          <p className="text-dark-brown-500 mt-2">
            {t('customer.shops.subtitle')}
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
                  placeholder={t('customer.shops.searchPlaceholder')}
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 border border-cream-200 rounded-xl focus:ring-2 focus:ring-brown-500 focus:border-transparent transition-all duration-200"
                />
              </div>
            </div>

            {/* Category Filter */}
            <div>
              <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="w-full px-4 py-3 border border-cream-200 rounded-xl focus:ring-2 focus:ring-brown-500 focus:border-transparent transition-all duration-200"
              >
                <option value="all">{t('customer.shops.allCategories')}</option>
                <option value="Hair Styling">{t('customer.shops.hairStyling')}</option>
                <option value="Makeup">{t('customer.shops.makeup')}</option>
                <option value="Facial Treatments">{t('customer.shops.facialTreatments')}</option>
                <option value="Nail Art">{t('customer.shops.nailArt')}</option>
              </select>
            </div>

            {/* Sort */}
            <div>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full px-4 py-3 border border-cream-200 rounded-xl focus:ring-2 focus:ring-brown-500 focus:border-transparent transition-all duration-200"
              >
                <option value="distance">{t('customer.shops.sortByDistance')}</option>
                <option value="rating">{t('customer.shops.sortByRating')}</option>
                <option value="name">{t('customer.shops.sortByName')}</option>
              </select>
            </div>
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-dark-brown-600">
            {t('customer.shops.foundResults', { count: sortedShops.length })}
          </p>
        </div>

        {/* Shops Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sortedShops.map((shop) => (
            <div
              key={shop.id}
              className="bg-white rounded-2xl shadow-soft hover:shadow-medium transition-all duration-200 border border-cream-200 hover:border-brown-200 overflow-hidden"
            >
              {/* Shop Header */}
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-dark-brown-600 mb-2">
                      {shop.shopName}
                    </h3>
                    <p className="text-dark-brown-500 text-sm mb-3 line-clamp-2">
                      {shop.description}
                    </p>
                  </div>
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(shop.distance)}`}>
                    {shop.distance} km
                  </span>
                </div>

                {/* Rating and Reviews */}
                <div className="flex items-center space-x-2 mb-4">
                  <div className="flex items-center space-x-1">
                    <Star className="w-4 h-4 text-yellow-500 fill-current" />
                    <span className="text-sm font-medium text-dark-brown-600">
                      {shop.rating}
                    </span>
                  </div>
                  <span className="text-sm text-dark-brown-500">
                    ({shop.reviewCount} {t('customer.shops.reviews')})
                  </span>
                </div>

                {/* Services */}
                <div className="mb-4">
                  <div className="flex flex-wrap gap-2">
                    {shop.services.slice(0, 3).map((service, index) => (
                      <span
                        key={index}
                        className="px-2 py-1 bg-cream-100 text-dark-brown-600 text-xs rounded-lg"
                      >
                        {service}
                      </span>
                    ))}
                    {shop.services.length > 3 && (
                      <span className="px-2 py-1 bg-cream-100 text-dark-brown-600 text-xs rounded-lg">
                        +{shop.services.length - 3} {t('customer.shops.more')}
                      </span>
                    )}
                  </div>
                </div>

                {/* Address and Hours */}
                <div className="space-y-2 mb-4">
                  <div className="flex items-start space-x-2 text-sm text-dark-brown-500">
                    <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                    <span className="line-clamp-2">{shop.address}</span>
                  </div>
                  <div className="flex items-center space-x-2 text-sm text-dark-brown-500">
                    <Clock className="w-4 h-4" />
                    <span>{getWorkingHours(shop.workingHours)}</span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex space-x-3">
                  <Link
                    to={`/customer/shops/${shop.id}`}
                    className="flex-1 bg-brown-600 text-white text-center py-2 px-4 rounded-xl hover:bg-brown-700 transition-colors duration-200 font-medium"
                  >
                    {t('customer.shops.viewDetails')}
                  </Link>
                  <Link
                    to={`/customer/book?vendorId=${shop.id}`}
                    className="flex-1 bg-dark-red-600 text-white text-center py-2 px-4 rounded-xl hover:bg-dark-red-700 transition-colors duration-200 font-medium"
                  >
                    {t('customer.shops.bookNow')}
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* No Results */}
        {sortedShops.length === 0 && (
          <div className="text-center py-12">
            <Search className="w-16 h-16 text-dark-brown-300 mx-auto mb-4" />
            <h3 className="text-xl font-medium text-dark-brown-600 mb-2">
              {t('customer.shops.noResults')}
            </h3>
            <p className="text-dark-brown-500 mb-6">
              {t('customer.shops.noResultsDesc')}
            </p>
            <button
              onClick={() => {
                setSearchTerm('');
                setSelectedCategory('all');
              }}
              className="bg-brown-600 text-white px-6 py-3 rounded-xl hover:bg-brown-700 transition-colors duration-200"
            >
              {t('customer.shops.clearFilters')}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Shops;
