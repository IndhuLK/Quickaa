import React from "react";
import Topbar from "../../components/dashboard/Topbar";
import Sidebar from "../../components/dashboard/Sidebar";
import { Outlet } from "react-router-dom";

const Dashboard = () => {
  return (
    <div className="flex min-h-screen bg-gray-50 overflow-hidden">

      {/* Sidebar  */}
      <Sidebar />

      {/* Right Side */}
      <div className="flex flex-col flex-1 overflow-hidden">

        {/* Topbar  */}
        <Topbar />

        
        <div className="flex-1 overflow-y-auto overflow-x-hidden p-6">

          <Outlet/>
       
        </div>

      </div>
    </div>
  );
};

export default Dashboard;
