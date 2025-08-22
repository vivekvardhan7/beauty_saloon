import React, { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { useLanguage } from '../../contexts/LanguageContext';
import { Menu, X, Globe, User, LogOut, Settings } from 'lucide-react';

const Navbar: React.FC = () => {
  const { user, isAuthenticated, logout } = useAuth();
  const { language, changeLanguage } = useLanguage();
  const navigate = useNavigate();
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    setIsUserMenuOpen(false);
  };

  const getRoleBasedNavigation = () => {
    if (!user) return [];

    switch (user.role) {
      case 'ADMIN':
        return [
          { name: 'Dashboard', href: '/admin/dashboard' },
          { name: 'Vendors', href: '/admin/vendors' },
          { name: 'Customers', href: '/admin/customers' },
          { name: 'Bookings', href: '/admin/bookings' },
          { name: 'Reports', href: '/admin/reports' }
        ];
      case 'VENDOR':
        return [
          { name: 'Dashboard', href: '/vendor/dashboard' },
          { name: 'Services', href: '/vendor/services' },
          { name: 'Bookings', href: '/vendor/bookings' },
          { name: 'Earnings', href: '/vendor/earnings' },
          { name: 'Profile', href: '/vendor/profile' }
        ];
      case 'CUSTOMER':
        return [
          { name: 'Dashboard', href: '/customer/dashboard' },
          { name: 'Browse', href: '/customer/browse' },
          { name: 'Shops', href: '/customer/shops' },
          { name: 'Bookings', href: '/customer/bookings' },
          { name: 'Profile', href: '/customer/profile' }
        ];
      default:
        return [];
    }
  };

  const navigation = getRoleBasedNavigation();

  return (
    <nav className="bg-white shadow-soft sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link to="/" className="flex items-center">
              <div className="w-10 h-10 bg-gradient-to-br from-brown-500 to-dark-red-500 rounded-2xl flex items-center justify-center">
                <span className="text-white text-xl font-bold">HB</span>
              </div>
              <span className="ml-3 text-2xl font-bold text-dark-brown-600">
                HOME BONZENGA
              </span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              {isAuthenticated ? (
                navigation.map((item) => (
                  <Link
                    key={item.name}
                    to={item.href}
                    className={`px-3 py-2 rounded-xl text-sm font-medium transition-colors duration-200 ${
                      location.pathname === item.href
                        ? 'bg-brown-100 text-brown-700'
                        : 'text-dark-brown-600 hover:bg-cream-100 hover:text-brown-700'
                    }`}
                  >
                    {item.name}
                  </Link>
                ))
              ) : (
                <>
                  <Link
                    to="/about"
                    className="px-3 py-2 rounded-xl text-sm font-medium text-dark-brown-600 hover:bg-cream-100 hover:text-brown-700 transition-colors duration-200"
                  >
                    About
                  </Link>
                  <Link
                    to="/contact"
                    className="px-3 py-2 rounded-xl text-sm font-medium text-dark-brown-600 hover:bg-cream-100 hover:text-brown-700 transition-colors duration-200"
                  >
                    Contact
                  </Link>
                </>
              )}
            </div>
          </div>

          {/* Right side - Language toggle, auth buttons, user menu */}
          <div className="flex items-center space-x-4">
            {/* Language Toggle */}
            <div className="relative">
              <button
                onClick={() => changeLanguage(language === 'fr' ? 'en' : 'fr')}
                className="p-2 rounded-xl text-dark-brown-600 hover:bg-cream-100 transition-colors duration-200"
                title="Toggle language"
              >
                <Globe className="w-5 h-5" />
              </button>
              <span className="absolute -top-1 -right-1 bg-brown-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                {language === 'fr' ? 'FR' : 'EN'}
              </span>
            </div>

            {isAuthenticated ? (
              /* User Menu */
              <div className="relative">
                <button
                  onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                  className="flex items-center space-x-2 p-2 rounded-xl text-dark-brown-600 hover:bg-cream-100 transition-colors duration-200"
                >
                  <div className="w-8 h-8 bg-brown-500 rounded-full flex items-center justify-center">
                    <span className="text-white text-sm font-medium">
                      {user.name.charAt(0).toUpperCase()}
                    </span>
                  </div>
                  <span className="hidden sm:block text-sm font-medium">
                    {user.name}
                  </span>
                </button>

                {isUserMenuOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-2xl shadow-strong border border-cream-200 py-2 z-50">
                    <div className="px-4 py-2 border-b border-cream-200">
                      <p className="text-sm font-medium text-dark-brown-600">
                        {user.name}
                      </p>
                      <p className="text-xs text-dark-brown-500 capitalize">
                        {user.role.toLowerCase()}
                      </p>
                    </div>
                    <Link
                      to={`/${user.role.toLowerCase()}/profile`}
                      className="flex items-center px-4 py-2 text-sm text-dark-brown-600 hover:bg-cream-100 transition-colors duration-200"
                      onClick={() => setIsUserMenuOpen(false)}
                    >
                      <User className="w-4 h-4 mr-2" />
                      Profile
                    </Link>
                    <Link
                      to={`/${user.role.toLowerCase()}/settings`}
                      className="flex items-center px-4 py-2 text-sm text-dark-brown-600 hover:bg-cream-100 transition-colors duration-200"
                      onClick={() => setIsUserMenuOpen(false)}
                    >
                      <Settings className="w-4 h-4 mr-2" />
                      Settings
                    </Link>
                    <button
                      onClick={handleLogout}
                      className="flex items-center w-full px-4 py-2 text-sm text-dark-red-600 hover:bg-cream-100 transition-colors duration-200"
                    >
                      <LogOut className="w-4 h-4 mr-2" />
                      Logout
                    </button>
                  </div>
                )}
              </div>
            ) : (
              /* Auth Buttons */
              <div className="flex items-center space-x-2">
                <Link
                  to="/login"
                  className="px-4 py-2 text-sm font-medium text-dark-brown-600 hover:text-brown-700 transition-colors duration-200"
                >
                  Login
                </Link>
                <Link
                  to="/register"
                  className="px-4 py-2 bg-brown-500 hover:bg-brown-600 text-white text-sm font-medium rounded-xl transition-colors duration-200"
                >
                  Register
                </Link>
              </div>
            )}

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="p-2 rounded-xl text-dark-brown-600 hover:bg-cream-100 transition-colors duration-200"
              >
                {isMenuOpen ? (
                  <X className="w-6 h-6" />
                ) : (
                  <Menu className="w-6 h-6" />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Navigation */}
      {isMenuOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 bg-white border-t border-cream-200">
            {isAuthenticated ? (
              navigation.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`block px-3 py-2 rounded-xl text-base font-medium transition-colors duration-200 ${
                    location.pathname === item.href
                      ? 'bg-brown-100 text-brown-700'
                      : 'text-dark-brown-600 hover:bg-cream-100 hover:text-brown-700'
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </Link>
              ))
            ) : (
              <>
                <Link
                  to="/about"
                  className="block px-3 py-2 rounded-xl text-base font-medium text-dark-brown-600 hover:bg-cream-100 hover:text-brown-700 transition-colors duration-200"
                  onClick={() => setIsMenuOpen(false)}
                >
                  About
                </Link>
                <Link
                  to="/contact"
                  className="block px-3 py-2 rounded-xl text-base font-medium text-dark-brown-600 hover:bg-cream-100 hover:text-brown-700 transition-colors duration-200"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Contact
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
