import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';

const ProtectedRoute = () => {
  const isAuthenticated =
    sessionStorage.getItem('isAdminAuthenticated') === 'true' &&
    sessionStorage.getItem('adminPin');

  // Si está autenticado, renderiza el contenido solicitado (el panel real).
  // Si no, lo redirige de vuelta a la página del PIN.
  return isAuthenticated ? <Outlet /> : <Navigate to="/admin" replace />;
};

export default ProtectedRoute;
