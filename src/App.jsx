import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Navigate } from "react-router-dom";

import Login from "./pages/auth/Login";
import ForgetPassword from "./pages/auth/ForgetPassword";
import ResetPassword from "./pages/auth/ResetPassword";
import Sidebar from "./components/dashboard/Sidebar";
import Topbar from "./components/dashboard/Topbar";
import Dashboard from "./pages/dashboard/Dashboard";
import LiveOrders from "./pages/dashboard/LiveOrders";
import Orders from "./pages/dashboard/Orders";
import DeliveryPartners from "./pages/dashboard/DeliveryPartners";
import Restaurants from "./pages/dashboard/Restaurants";
import Customers from "./pages/dashboard/Customers";
import Finance from "./pages/dashboard/Finance";
import Offers from "./pages/dashboard/Offers";
import AdminManagement from "./pages/dashboard/AdminManagement";
import Settings from "./pages/dashboard/Settings";
import DashboardHome from "./pages/dashboard/DashboardHome";

const App = () => {
  return (
    // <BrowserRouter>
    //   <Routes>
    //     <Route path="/" element={<Login />} />
    //     <Route path="/forget-password" element={<ForgetPassword />} />
    //     <Route path="/reset-password" element={<ResetPassword />} />
    //   </Routes>
    // </BrowserRouter>

    <Routes>

     
      <Route path="/" element={<Navigate to="/dashboard" replace />} />

      
      <Route path="/dashboard" element={<Dashboard />}>

        <Route index element={<DashboardHome />} />

        <Route path="live-orders" element={<LiveOrders />} />
        <Route path="orders" element={<Orders />} />
        <Route path="delivery-partners" element={<DeliveryPartners />} />
        <Route path="restaurants" element={<Restaurants />} />
        <Route path="customers" element={<Customers />} />
        <Route path="finance" element={<Finance />} />
        <Route path="offers" element={<Offers />} />
        <Route path="admin-management" element={<AdminManagement />} />
        <Route path="settings" element={<Settings />} />

      </Route>

    </Routes>
   
  
  );
};

export default App;
