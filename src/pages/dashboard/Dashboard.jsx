import React from "react";
import Topbar from "../../components/dashboard/Topbar";
import Sidebar from "../../components/dashboard/Sidebar";

const Dashboard = () => {
  return (
    <div className="flex min-h-screen bg-gray-50">

      {/* Sidebar  */}
      <Sidebar />

      {/* Right Side */}
      <div className="flex flex-col flex-1">

        {/* Topbar  */}
        <Topbar />

        
        <div className="p-6">

          <h2>DashBoard Content</h2>
       
        </div>

      </div>
    </div>
  );
};

export default Dashboard;
