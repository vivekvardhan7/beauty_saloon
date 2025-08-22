import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../../contexts/LanguageContext';

const Footer: React.FC = () => {
  const { t, language } = useLanguage();
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-dark-brown-600 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center mb-4">
              <div className="w-10 h-10 bg-gradient-to-br from-brown-500 to-dark-red-500 rounded-2xl flex items-center justify-center">
                <span className="text-white text-xl font-bold">HB</span>
              </div>
              <span className="ml-3 text-2xl font-bold">
                HOME BONZENGA
              </span>
            </div>
            <p className="text-cream-200 mb-4 max-w-md">
              {language === 'fr' 
                ? 'Votre plateforme de confiance pour les services de beauté à domicile. Connectons les clients aux meilleurs professionnels de beauté.'
                : 'Your trusted platform for at-home beauty services. Connecting clients with the best beauty professionals.'
              }
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-cream-200 hover:text-white transition-colors duration-200">
                <span className="sr-only">Facebook</span>
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                </svg>
              </a>
              <a href="#" className="text-cream-200 hover:text-white transition-colors duration-200">
                <span className="sr-only">Instagram</span>
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 6.62 5.367 11.987 11.988 11.987 6.62 0 11.987-5.367 11.987-11.987C24.014 5.367 18.637.001 12.017.001zM8.449 16.988c-1.297 0-2.448-.49-3.323-1.297C4.198 14.895 3.708 13.744 3.708 12.447s.49-2.448 1.418-3.323c.875-.807 2.026-1.297 3.323-1.297s2.448.49 3.323 1.297c.928.875 1.418 2.026 1.418 3.323s-.49 2.448-1.418 3.323c-.875.807-2.026 1.297-3.323 1.297zm7.718-1.297c-.875.807-2.026 1.297-3.323 1.297s-2.448-.49-3.323-1.297c-.928-.875-1.418-2.026-1.418-3.323s.49-2.448 1.418-3.323c.875-.807 2.026-1.297 3.323-1.297s2.448.49 3.323 1.297c.928.875 1.418 2.026 1.418 3.323s-.49 2.448-1.418 3.323z"/>
                </svg>
              </a>
              <a href="#" className="text-cream-200 hover:text-white transition-colors duration-200">
                <span className="sr-only">Twitter</span>
                <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-4">
              {language === 'fr' ? 'Liens rapides' : 'Quick Links'}
            </h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-cream-200 hover:text-white transition-colors duration-200">
                  {t('common.home')}
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-cream-200 hover:text-white transition-colors duration-200">
                  {t('common.about')}
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-cream-200 hover:text-white transition-colors duration-200">
                  {t('common.contact')}
                </Link>
              </li>
              <li>
                <Link to="/faq" className="text-cream-200 hover:text-white transition-colors duration-200">
                  {t('common.faq')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-4">
              {language === 'fr' ? 'Services' : 'Services'}
            </h3>
            <ul className="space-y-2">
              <li>
                <Link to="/customer/browse?category=hair" className="text-cream-200 hover:text-white transition-colors duration-200">
                  {t('home.categories.hair')}
                </Link>
              </li>
              <li>
                <Link to="/customer/browse?category=makeup" className="text-cream-200 hover:text-white transition-colors duration-200">
                  {t('home.categories.makeup')}
                </Link>
              </li>
              <li>
                <Link to="/customer/browse?category=face" className="text-cream-200 hover:text-white transition-colors duration-200">
                  {t('home.categories.face')}
                </Link>
              </li>
              <li>
                <Link to="/customer/shops" className="text-cream-200 hover:text-white transition-colors duration-200">
                  {language === 'fr' ? 'Salons à proximité' : 'Nearby Salons'}
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-dark-brown-500 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-cream-200 text-sm">
            © {currentYear} HOME BONZENGA. {language === 'fr' ? 'Tous droits réservés.' : 'All rights reserved.'}
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <Link to="/terms" className="text-cream-200 hover:text-white text-sm transition-colors duration-200">
              {t('common.terms')}
            </Link>
            <Link to="/privacy" className="text-cream-200 hover:text-white text-sm transition-colors duration-200">
              {t('common.privacy')}
            </Link>
            <Link to="/help" className="text-cream-200 hover:text-white text-sm transition-colors duration-200">
              {t('common.help')}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
