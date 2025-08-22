import React from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import { 
  Users, 
  Shield, 
  Clock, 
  Star, 
  MapPin, 
  Heart,
  Award,
  Zap
} from 'lucide-react';

const About: React.FC = () => {
  const { t } = useLanguage();

  const features = [
    {
      icon: <Users className="w-8 h-8 text-brown-600" />,
      title: t('about.features.community.title'),
      description: t('about.features.community.description')
    },
    {
      icon: <Shield className="w-8 h-8 text-brown-600" />,
      title: t('about.features.trust.title'),
      description: t('about.features.trust.description')
    },
    {
      icon: <Clock className="w-8 h-8 text-brown-600" />,
      title: t('about.features.convenience.title'),
      description: t('about.features.convenience.description')
    },
    {
      icon: <Star className="w-8 h-8 text-brown-600" />,
      title: t('about.features.quality.title'),
      description: t('about.features.quality.description')
    },
    {
      icon: <MapPin className="w-8 h-8 text-brown-600" />,
      title: t('about.features.local.title'),
      description: t('about.features.local.description')
    },
    {
      icon: <Heart className="w-8 h-8 text-brown-600" />,
      title: t('about.features.care.title'),
      description: t('about.features.care.description')
    }
  ];

  const stats = [
    { number: '1000+', label: t('about.stats.customers') },
    { number: '150+', label: t('about.stats.vendors') },
    { number: '5000+', label: t('about.stats.bookings') },
    { number: '4.8', label: t('about.stats.rating') }
  ];

  return (
    <div className="min-h-screen bg-cream-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-brown-600 to-dark-brown-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              {t('about.hero.title')}
            </h1>
            <p className="text-xl md:text-2xl text-cream-100 max-w-3xl mx-auto leading-relaxed">
              {t('about.hero.subtitle')}
            </p>
          </div>
        </div>
      </div>

      {/* Mission Section */}
      <div className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-dark-brown-600 mb-6">
                {t('about.mission.title')}
              </h2>
              <p className="text-lg text-dark-brown-500 mb-6 leading-relaxed">
                {t('about.mission.description')}
              </p>
              <div className="flex items-center space-x-4">
                <Award className="w-8 h-8 text-brown-600" />
                <span className="text-dark-brown-600 font-medium">
                  {t('about.mission.award')}
                </span>
              </div>
            </div>
            <div className="bg-white rounded-2xl shadow-soft p-8">
              <div className="text-center">
                <div className="w-24 h-24 bg-gradient-to-br from-brown-500 to-dark-red-500 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Heart className="w-12 h-12 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-dark-brown-600 mb-4">
                  {t('about.mission.values.title')}
                </h3>
                <div className="space-y-3 text-left">
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-brown-600 rounded-full"></div>
                    <span className="text-dark-brown-600">{t('about.mission.values.quality')}</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-brown-600 rounded-full"></div>
                    <span className="text-dark-brown-600">{t('about.mission.values.trust')}</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-brown-600 rounded-full"></div>
                    <span className="text-dark-brown-600">{t('about.mission.values.community')}</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-brown-600 rounded-full"></div>
                    <span className="text-dark-brown-600">{t('about.mission.values.innovation')}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Section */}
      <div className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-dark-brown-600 mb-4">
              {t('about.stats.title')}
            </h2>
            <p className="text-lg text-dark-brown-500 max-w-2xl mx-auto">
              {t('about.stats.subtitle')}
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-brown-600 mb-2">
                  {stat.number}
                </div>
                <div className="text-dark-brown-500">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-dark-brown-600 mb-4">
              {t('about.features.title')}
            </h2>
            <p className="text-lg text-dark-brown-500 max-w-2xl mx-auto">
              {t('about.features.subtitle')}
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="bg-white rounded-2xl shadow-soft p-8 text-center hover:shadow-medium transition-all duration-200">
                <div className="w-16 h-16 bg-cream-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-dark-brown-600 mb-4">
                  {feature.title}
                </h3>
                <p className="text-dark-brown-500 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Story Section */}
      <div className="bg-gradient-to-br from-cream-100 to-cream-200 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="bg-white rounded-2xl shadow-soft p-8">
              <div className="text-center">
                <div className="w-20 h-20 bg-gradient-to-br from-dark-red-500 to-brown-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Zap className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-2xl font-semibold text-dark-brown-600 mb-4">
                  {t('about.story.title')}
                </h3>
                <p className="text-dark-brown-500 leading-relaxed">
                  {t('about.story.description')}
                </p>
              </div>
            </div>
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-dark-brown-600 mb-6">
                {t('about.story.heading')}
              </h2>
              <p className="text-lg text-dark-brown-500 mb-6 leading-relaxed">
                {t('about.story.content')}
              </p>
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-brown-600 rounded-full flex items-center justify-center">
                  <span className="text-white font-bold text-lg">HB</span>
                </div>
                <div>
                  <div className="font-semibold text-dark-brown-600">
                    {t('about.story.founder.name')}
                  </div>
                  <div className="text-dark-brown-500">
                    {t('about.story.founder.title')}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="py-20">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-dark-brown-600 mb-6">
            {t('about.cta.title')}
          </h2>
          <p className="text-lg text-dark-brown-500 mb-8 leading-relaxed">
            {t('about.cta.description')}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="/register"
              className="bg-brown-600 text-white px-8 py-4 rounded-2xl hover:bg-brown-700 transition-colors duration-200 font-medium text-lg"
            >
              {t('about.cta.joinButton')}
            </a>
            <a
              href="/contact"
              className="bg-white text-brown-600 border-2 border-brown-600 px-8 py-4 rounded-2xl hover:bg-brown-50 transition-colors duration-200 font-medium text-lg"
            >
              {t('about.cta.contactButton')}
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
