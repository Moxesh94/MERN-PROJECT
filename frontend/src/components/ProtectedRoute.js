import React from 'react';
import { Navigate } from 'react-router-dom';

// this component checks if user is logged in and has the right role
function ProtectedRoute({ children, roles }) {
  const user = JSON.parse(localStorage.getItem('user'));

  if (!user) {
    return <Navigate to="/login" />;
  }

  if (roles && !roles.includes(user.role)) {
    return <Navigate to="/" />;
  }

  return children;
}

export default ProtectedRoute;
