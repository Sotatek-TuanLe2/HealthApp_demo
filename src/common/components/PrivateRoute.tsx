import React from "react";
import { Navigate, Outlet } from "react-router-dom";

import { ROUTES } from "../constants";
import Layout from "./Layout/Layout";

const PrivateRoute: React.FC = () => {
  const accessToken = localStorage.getItem("access_token");

  if (!accessToken) {
    return <Navigate to={ROUTES.LOGIN} replace />;
  }

  return (
    <Layout><Outlet /></Layout>
  );
};

export default PrivateRoute;
