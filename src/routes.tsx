import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { PrivateRoute, PublicRoute } from './common/components';
import { ROUTES } from './common/constants';
import { Column, Login, TopPage, MyRecord } from './pages';

const AppRoutes: React.FC = () => {
  return (
    <Routes>
      <Route element={<PublicRoute />}>
        <Route path={ROUTES.LOGIN} element={<Login />} />
        <Route path={ROUTES.COLUMN} element={<Column />} />
      </Route>
      <Route element={<PrivateRoute />}>
        <Route path={ROUTES.MY_PAGE} element={<TopPage />} />
        <Route path={ROUTES.MY_RECORD} element={<MyRecord />} />
      </Route>
    </Routes>
  );
};

export default AppRoutes;
