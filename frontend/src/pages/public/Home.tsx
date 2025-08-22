import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '../../contexts/LanguageContext';
import { Search, MapPin, Star, Clock, Shield, Zap } from 'lucide-react';

const Home: React.FC = () => {
  const { t, language } = useLanguage();
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/customer/browse?search=${encodeURIComponent(searchQuery)}`);
    }
  };

  const categories = [
    {
      id: 'hair',
      name: t('home.categories.hair'),
      icon: '💇‍♀️',
      description: 'Professional hair styling and treatments'
    },
    {
      id: 'makeup',
      name: t('home.categories.makeup'),
      icon: '💄',
      description: 'Professional makeup services'
    },
    {
      id: 'face',
      name: t('home.categories.face'),
      icon: '✨',
      description: 'Facial treatments and skincare'
    }
  ];

  const features = [
    {
      icon: <MapPin className="w-8 h-8 text-brown-500" />,
      title: t('home.features.convenience'),
      description: 'Get professional beauty services in the comfort of your home'
    },
    {
      icon: <Star className="w-8 h-8 text-brown-500" />,
      title: t('home.features.quality'),
      description: 'Certified beauticians with years of experience'
    },
    {
      icon: <Shield className="w-8 h-8 text-brown-500" />,
      title: t('home.features.safety'),
      description: 'Hygienic practices and sanitized equipment'
    },
    {
      icon: <Clock className="w-8 h-8 text-brown-500" />,
      title: t('home.features.flexibility'),
      description: 'Book appointments at your convenience'
    }
  ];

  const testimonials = [
    {
      name: 'Emma Wilson',
      role: 'Customer',
      content: 'Amazing service! The stylist was professional and did an excellent job with my hair.',
      rating: 5
    },
    {
      name: 'Sophie Martin',
      role: 'Customer',
      content: 'Convenient and high-quality makeup service. Highly recommended!',
      rating: 5
    },
    {
      name: 'Maria Rodriguez',
      role: 'Vendor',
      content: 'Great platform to connect with clients and grow my beauty business.',
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen bg-cream-50">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-cream-100 to-brown-50 py-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-dark-brown-600 mb-6">
            {t('home.heroTitle')}
          </h1>
          <p className="text-xl md:text-2xl text-dark-brown-500 mb-8 max-w-3xl mx-auto">
            {t('home.heroSubtitle')}
          </p>
          
          {/* Search Bar */}
          <form onSubmit={handleSearch} className="max-w-2xl mx-auto mb-8">
            <div className="relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder={t('home.searchPlaceholder')}
                className="w-full px-6 py-4 text-lg border-0 rounded-2xl shadow-soft focus:ring-2 focus:ring-brown-500 focus:outline-none"
              />
              <button
                type="submit"
                className="absolute right-2 top-2 bg-brown-500 hover:bg-brown-600 text-white px-6 py-2 rounded-xl transition-colors duration-200"
              >
                <Search className="w-5 h-5" />
              </button>
            </div>
          </form>

          <button
            onClick={() => navigate('/customer/book')}
            className="bg-dark-red-500 hover:bg-dark-red-600 text-white px-8 py-4 text-xl font-semibold rounded-2xl shadow-medium transition-all duration-200 transform hover:scale-105"
          >
            {t('home.heroCTA')}
          </button>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-dark-brown-600 mb-16">
            {t('home.categories.title')}
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {categories.map((category) => (
              <div
                key={category.id}
                className="bg-white rounded-2xl shadow-soft p-8 text-center hover:shadow-medium transition-shadow duration-200 cursor-pointer"
                onClick={() => navigate(`/customer/browse?category=${category.id}`)}
              >
                <div className="text-6xl mb-4">{category.icon}</div>
                <h3 className="text-2xl font-semibold text-dark-brown-600 mb-3">
                  {category.name}
                </h3>
                <p className="text-dark-brown-500">{category.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-dark-brown-600 mb-16">
            {t('home.features.title')}
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center">
                <div className="flex justify-center mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-dark-brown-600 mb-3">
                  {feature.title}
                </h3>
                <p className="text-dark-brown-500 text-sm">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold text-center text-dark-brown-600 mb-4">
            {t('home.testimonials.title')}
          </h2>
          <p className="text-xl text-center text-dark-brown-500 mb-16">
            {t('home.testimonials.subtitle')}
          </p>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-soft p-8">
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                  ))}
                </div>
                <p className="text-dark-brown-600 mb-4 italic">
                  "{testimonial.content}"
                </p>
                <div>
                  <p className="font-semibold text-dark-brown-600">
                    {testimonial.name}
                  </p>
                  <p className="text-sm text-dark-brown-500">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-brown-500">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-6">
            Prêt à transformer votre beauté ?
          </h2>
          <p className="text-xl text-cream-100 mb-8">
            Rejoignez des milliers de clients satisfaits qui ont découvert la beauté à domicile
          </p>
          <div className="space-x-4">
            <button
              onClick={() => navigate('/register')}
              className="bg-white text-brown-600 px-8 py-4 text-xl font-semibold rounded-2xl hover:bg-cream-100 transition-colors duration-200"
            >
              Commencer maintenant
            </button>
            <button
              onClick={() => navigate('/about')}
              className="border-2 border-white text-white px-8 py-4 text-xl font-semibold rounded-2xl hover:bg-white hover:text-brown-600 transition-colors duration-200"
            >
              En savoir plus
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
