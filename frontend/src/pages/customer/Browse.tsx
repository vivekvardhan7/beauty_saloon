import React, { useState } from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import { 
  Search, 
  Filter, 
  Star, 
  MapPin, 
  Clock, 
  Tag,
  Heart
} from 'lucide-react';

interface Service {
  id: string;
  name: string;
  description: string;
  price: number;
  duration: number;
  category: string;
  vendor: {
    id: string;
    shopName: string;
    rating: number;
    reviewCount: number;
    address: string;
  };
}

const Browse: React.FC = () => {
  const { t } = useLanguage();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('popularity');

  // Mock data - in real app this would come from API
  const services: Service[] = [
    {
      id: '1',
      name: 'Hair Styling',
      description: 'Professional hair styling for any occasion',
      price: 75.00,
      duration: 60,
      category: 'Hair',
      vendor: {
        id: '1',
        shopName: 'Sarah\'s Beauty Studio',
        rating: 4.8,
        reviewCount: 45,
        address: '123 Main Street, Downtown'
      }
    },
    {
      id: '2',
      name: 'Party Makeup',
      description: 'Glamorous makeup for special events',
      price: 120.00,
      duration: 90,
      category: 'Makeup',
      vendor: {
        id: '2',
        shopName: 'Maria\'s Glamour Services',
        rating: 4.9,
        reviewCount: 32,
        address: '456 Oak Avenue, Uptown'
      }
    },
    {
      id: '3',
      name: 'Bridal Makeup',
      description: 'Complete bridal makeup package',
      price: 200.00,
      duration: 120,
      category: 'Makeup',
      vendor: {
        id: '2',
        shopName: 'Maria\'s Glamour Services',
        rating: 4.9,
        reviewCount: 32,
        address: '456 Oak Avenue, Uptown'
      }
    }
  ];

  const categories = ['all', 'Hair', 'Makeup', 'Nails', 'Skincare', 'Massage'];

  const filteredServices = services.filter(service => {
    const matchesSearch = service.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         service.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || service.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const sortedServices = [...filteredServices].sort((a, b) => {
    switch (sortBy) {
      case 'price-low':
        return a.price - b.price;
      case 'price-high':
        return b.price - a.price;
      case 'rating':
        return b.vendor.rating - a.vendor.rating;
      case 'popularity':
      default:
        return b.vendor.reviewCount - a.vendor.reviewCount;
    }
  });

  return (
    <div className="min-h-screen bg-cream-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-dark-brown-600">
            {t('customer.browse.title') || 'Browse Services'}
          </h1>
          <p className="text-dark-brown-500 mt-2">
            {t('customer.browse.subtitle') || 'Discover amazing beauty services near you'}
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
                  placeholder="Search services..."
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
                {categories.map(category => (
                  <option key={category} value={category}>
                    {category === 'all' ? 'All Categories' : category}
                  </option>
                ))}
              </select>
            </div>

            {/* Sort */}
            <div>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full px-4 py-3 border border-cream-200 rounded-xl focus:ring-2 focus:ring-brown-500 focus:border-transparent transition-all duration-200"
              >
                <option value="popularity">Most Popular</option>
                <option value="rating">Highest Rated</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
              </select>
            </div>
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6">
          <p className="text-dark-brown-600">
            Found {sortedServices.length} services
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {sortedServices.map((service) => (
            <div
              key={service.id}
              className="bg-white rounded-2xl shadow-soft hover:shadow-medium transition-all duration-200 border border-cream-200 hover:border-brown-200 overflow-hidden"
            >
              {/* Service Header */}
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-dark-brown-600 mb-2">
                      {service.name}
                    </h3>
                    <p className="text-dark-brown-500 text-sm mb-3 line-clamp-2">
                      {service.description}
                    </p>
                  </div>
                  <button className="text-dark-brown-400 hover:text-brown-600 transition-colors duration-200">
                    <Heart className="w-5 h-5" />
                  </button>
                </div>

                {/* Vendor Info */}
                <div className="mb-4">
                  <h4 className="font-medium text-dark-brown-600 mb-2">
                    {service.vendor.shopName}
                  </h4>
                  <div className="flex items-center space-x-2 text-sm text-dark-brown-500 mb-2">
                    <div className="flex items-center space-x-1">
                      <Star className="w-4 h-4 text-yellow-500 fill-current" />
                      <span className="font-medium">{service.vendor.rating}</span>
                      <span>({service.vendor.reviewCount})</span>
                    </div>
                  </div>
                  <div className="flex items-center space-x-1 text-sm text-dark-brown-500">
                    <MapPin className="w-4 h-4" />
                    <span className="truncate">{service.vendor.address}</span>
                  </div>
                </div>

                {/* Service Details */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center space-x-4 text-sm text-dark-brown-500">
                    <div className="flex items-center space-x-1">
                      <Clock className="w-4 h-4" />
                      <span>{service.duration} min</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Tag className="w-4 h-4" />
                      <span>{service.category}</span>
                    </div>
                  </div>
                  <div className="text-2xl font-bold text-dark-brown-600">
                    ${service.price}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex space-x-3">
                  <button className="flex-1 bg-brown-600 text-white text-center py-2 px-4 rounded-xl hover:bg-brown-700 transition-colors duration-200 font-medium">
                    Book Now
                  </button>
                  <button className="px-4 py-2 border border-cream-200 text-dark-brown-600 rounded-xl hover:bg-cream-100 transition-colors duration-200">
                    View Details
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* No Results */}
        {sortedServices.length === 0 && (
          <div className="text-center py-12">
            <Search className="w-16 h-16 text-dark-brown-300 mx-auto mb-4" />
            <h3 className="text-xl font-medium text-dark-brown-600 mb-2">
              No services found
            </h3>
            <p className="text-dark-brown-500 mb-6">
              Try adjusting your search criteria or browse all categories
            </p>
            <button
              onClick={() => {
                setSearchTerm('');
                setSelectedCategory('all');
              }}
              className="bg-brown-600 text-white px-6 py-3 rounded-xl hover:bg-brown-700 transition-colors duration-200"
            >
              Clear Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Browse;
