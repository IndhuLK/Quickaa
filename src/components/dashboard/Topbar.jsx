import React from "react";
import { Settings, Bell } from "lucide-react";
import { dashboardRoutes } from "../../utils/dashboardRoutes";
import { useLocation } from "react-router-dom";

const Topbar = () => {
  const location = useLocation();

  const currentRoute = dashboardRoutes.find(
    (route) => route.path === location.pathname
  );

  const title = currentRoute ? currentRoute.label : "Dashboard";

  return (
    <header
      className="
        h-16 w-full bg-white
        flex items-center justify-between
        px-6
        shadow-[0_4px_20px_rgba(0,0,0,0.08)]
        rounded-b-2xl
      "
    >
      {/* LEFT: TITLE */}
      <h1 className="text-lg font-semibold text-gray-900">
        {title}
      </h1>

      {/* RIGHT SECTION */}
      <div className="flex items-center gap-4">

        {/* SEARCH */}
        <div className="flex items-center bg-pink-100 rounded-xl px-4 h-10 w-64">
          <input
            type="text"
            placeholder="Search"
            className="bg-transparent outline-none text-sm w-full placeholder-gray-500"
          />
        </div>

        {/* SETTINGS */}
        <div className="w-10 h-10 bg-pink-100 rounded-xl flex items-center justify-center cursor-pointer">
          <Settings className="w-5 h-5 text-red-500" />
        </div>

        {/* NOTIFICATION */}
        <div className="w-10 h-10 bg-pink-100 rounded-xl flex items-center justify-center cursor-pointer">
          <Bell className="w-5 h-5 text-red-500" />
        </div>

        {/* USER */}
        <div className="flex items-center gap-3 bg-pink-100 px-3 h-10 rounded-xl cursor-pointer">
          <div className="text-right leading-tight">
            <p className="text-xs text-red-500 font-semibold">User</p>
            <p className="text-[11px] text-gray-600">Hello, User</p>
          </div>
          <div className="w-8 h-8 bg-white rounded-full" />
        </div>

      </div>
    </header>
  );
};

export default Topbar;
