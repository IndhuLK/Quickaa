import React from "react";
import { Navigate, Outlet } from "react-router-dom";

const ProtectedRoute = () => {
  // Local storage-la token irukka nu check pannum
  const token = localStorage.getItem("adminToken");

  // Token illai endral, admin-login page-ku thalliduvom
  if (!token) {
    return <Navigate to="/admin-login" replace />;
  }

  // Token iruntha, kulla anuppuvom
  return <Outlet />;
};

export default ProtectedRoute;