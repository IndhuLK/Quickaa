import React from "react";
import { HelpCircle, Bell } from "lucide-react";
import { dashboardRoutes } from "../../utils/dashboardRoutes";
import { useLocation, useNavigate } from "react-router-dom";
import { topbarRoutes } from "../../utils/topbarRoutes";

const Topbar = () => {
  const location = useLocation();

  const navigate = useNavigate();

  // 1. Check in Sidebar Routes
  let currentRoute = dashboardRoutes.find(r => r.path === location.pathname);

  // 2. If not found, check in Topbar Routes
  if (!currentRoute) {
    currentRoute = topbarRoutes.find(r => 
      location.pathname.startsWith(r.path)
    );
  }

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
        <div onClick={() => navigate("/admin/help")}
        className="w-10 h-10 bg-pink-100 rounded-xl flex items-center justify-center cursor-pointer">
          <HelpCircle className="w-5 h-5 text-red-500" />
        </div>

        {/* NOTIFICATION */}
        <div onClick={() => navigate("/admin/notifications")}
        className="w-10 h-10 bg-pink-100 rounded-xl flex items-center justify-center cursor-pointer">
          <Bell className="w-5 h-5 text-red-500" />
        </div>

        {/* USER */}
       
<div 
  onClick={() => navigate("/admin/profile")}
  className="flex items-center gap-3 bg-pink-100 px-3 h-10 rounded-xl cursor-pointer hover:bg-pink-200 transition-all"
>
  <div className="text-right leading-tight">
    <p className="text-xs text-red-500 font-semibold">Admin</p>
    <p className="text-[11px] text-gray-600">Hi, David</p>
  </div>
  <div className="w-8 h-8 bg-white rounded-full overflow-hidden border border-pink-200">
    <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=David" alt="user" />
  </div>
</div>

      </div>
    </header>
  );
};

export default Topbar;
