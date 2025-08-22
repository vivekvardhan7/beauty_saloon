import React from 'react';
import { useLanguage } from '../../contexts/LanguageContext';

const FAQ: React.FC = () => {
  const { t } = useLanguage();

  return (
    <div className="min-h-screen bg-cream-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-dark-brown-600 mb-4">
            Frequently Asked Questions
          </h1>
          <p className="text-dark-brown-500">
            Find answers to common questions about our platform.
          </p>
        </div>
      </div>
    </div>
  );
};

export default FAQ;
