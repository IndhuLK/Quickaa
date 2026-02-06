import React from "react";
import {  Settings, Bell } from "lucide-react";
import { dashboardRoutes } from "../../utils/dashboardRoutes";
import { useLocation } from "react-router-dom";


const Topbar = () => {
  const location = useLocation();

  const currentRoute = dashboardRoutes.find(
    (route) => route.path === location.pathname);

  const title = currentRoute ? currentRoute.label : "Dashboard";

  return (
    <header className="h-25 w-300 bg-white flex   items-center justify-between px-8 shadow-[0_4px_20px_rgba(0,0,0,0.08)] rounded-t-none rounded-b-2xl ml-auto mt-0 mr-4 ">

      {/* Left: Page Title */}
      <h1 className="text-xl font-semibold text-black">
        {title}
      </h1>

      {/* Right Section */}
      <div className="flex items-center gap-4">

       
        <div className="flex items-center bg-pink-200 rounded-xl px-4 py-2 w-80 h-13">
          
          <input
            type="text"
            placeholder="Search"
            className="bg-transparent outline-none text-sm w-full placeholder-gray-500"
          />
        </div>

        
        <div className="w-13 h-13 bg-pink-200 rounded-xl flex items-center justify-center cursor-pointer">
          <Settings className="w-7 h-7 text-red-500" />
        </div>

       
        <div className="w-13 h-13  bg-pink-200 rounded-xl flex items-center justify-center cursor-pointer">
          <Bell className="w-7 h-7 text-red-500" />
        </div>

       
        <div className="flex items-center justify-end gap-3 bg-pink-200 px-4 py-2 rounded-xl cursor-pointer w-60">
          <div className="text-right leading-tight">
            <p className="text-xs text-red-500 font-semibold">User</p>
            <p className="text-xs text-gray-600">Hlo, user</p>
          </div>
          <img
            src=""
            alt="Profile"
            className="w-8 h-8 rounded-full object-cover"
          />
        </div>

      </div>
    </header>
  );
};

export default Topbar;
