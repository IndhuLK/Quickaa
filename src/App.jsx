import React from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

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
import CustomerDetails from "./pages/dashboard/CustomerDetails";
import Finance from "./pages/dashboard/Finance";
import Offers from "./pages/dashboard/OffersAndBanners";
import AdminManagement from "./pages/dashboard/AdminManagement";
import Settings from "./pages/dashboard/Settings";

import DashboardHome from "./pages/dashboard/DashboardHome";
import BannerDetails from "./pages/dashboard/BannerDetails";
import CampaignDetails from "./pages/dashboard/CampaginDetails";

import Home from "./pages/Home/Home";
import Navbar from "./pages/Navbar/Navbar";
import Register from "./pages/Navbar/Register";
import UserLogin from "./pages/Navbar/UserLogin";
import Product from "./pages/Products/Product";
import ContactPage from "./pages/Contact/ContactPage";

const App = () => {
  return (
    <>
      {/* Public Navbar */}
      <Navbar />

      <Routes>
        <Route path="/admin" element={<Navigate to="/admin" replace />} />
        <Route path="/" element={<Home />} />
        <Route path="/product" element={<Product />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<UserLogin />} />

        <Route path="/admin" element={<Dashboard />}>
          <Route index element={<DashboardHome />} />
          <Route path="live-orders" element={<LiveOrders />} />
          <Route path="orders" element={<Orders />} />
          <Route path="delivery-partners" element={<DeliveryPartners />} />
          <Route path="restaurants" element={<Restaurants />} />
          <Route path="customers" element={<Customers />} />

          <Route
            path="customers/:customerId"
            element={<CustomerDetails />}
          />

          <Route path="finance" element={<Finance />} />
          <Route path="offers" element={<Offers />} />

          <Route path="banners/:bannerId" element={<BannerDetails />} />
          <Route path="campaigns/:campaignId" element={<CampaignDetails />} />


          <Route path="admin-management" element={<AdminManagement />} />
          <Route path="settings" element={<Settings />} />
        </Route>
      </Routes>
    </>
  );
};

export default App;
