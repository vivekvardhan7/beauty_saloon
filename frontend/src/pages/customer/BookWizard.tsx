import React from 'react';
import { Navigate } from 'react-router-dom';

const BookWizard: React.FC = () => {
  return <Navigate to="/customer/book" replace />;
};

export default BookWizard;
