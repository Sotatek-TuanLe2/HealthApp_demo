import React from 'react';
import { Navigate, Outlet } from 'react-router-dom';
import { ROUTES } from '../constants';

const PublicRoute: React.FC = () => {
  const accessToken = localStorage.getItem('access_token');

  if (accessToken) {
    return <Navigate to={ROUTES.MY_PAGE} replace />;
  }

  return <Outlet />;
};

export default PublicRoute;
