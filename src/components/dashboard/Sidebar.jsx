import React, { useState } from "react";
import logo from "../../assets/images/logo.png";
import { NavLink, useNavigate } from "react-router-dom";
import { dashboardRoutes } from "../../utils/dashboardRoutes";
import { Menu } from "lucide-react";

const Sidebar = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const navigate = useNavigate(); 

  const handleLogout = () => {
    // 1. Local storage-la irukura token-ai remove pannuvom
    localStorage.removeItem("adminToken");
    
    // 2. Direct-ah login page-ku redirect pannuvom
    navigate("/admin-login");
  };

  return (
    <aside
      className={`
        ${isCollapsed ? "w-20" : "w-68"}
        h-full bg-white flex flex-col
        border-r border-gray-200
        shadow-[0_8px_24px_rgba(0,0,0,0.12)]
        rounded-t-2xl mt-4 ml-4
        transition-all duration-300 ease-in-out
      `}
    >
      {/* TOP SECTION */}
      <div className="flex items-center justify-between px-4 py-4">
        {/* LOGO */}
        {!isCollapsed && (
          <img src={logo} alt="Logo" className="h-10 object-contain" />
        )}

        {/* MENU BUTTON */}
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="w-10 h-10 bg-pink-100 rounded-xl flex items-center justify-center
                     hover:bg-red-500 hover:text-white transition"
        >
          <Menu size={20} />
        </button>
      </div>

      {/* NAVIGATION */}
      {/* Sidebar.jsx navigation area */}
<nav className="flex-1 px-3">
  <ul className="space-y-2">
    {dashboardRoutes
      .filter(item => !item.hideInSidebar) // hideInSidebar: true irukura items-ai skip pannidum
      .map((item) => {
        const Icon = item.icon;
        return (
          <li key={item.label}>
            <NavLink
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-2xl transition-all ${
                  isActive ? "bg-red-500 text-white" : "text-gray-700 hover:bg-red-500 hover:text-white"
                }`
              }
            >
              <Icon size={18} />
              {!isCollapsed && <span className="font-medium">{item.label}</span>}
            </NavLink>
          </li>
        );
    })}
  </ul>
</nav>

      {/* LOGOUT SECTION */}
      <div className="p-4">
        <button
          onClick={handleLogout} // Intha function-ai inga call pannunga
          className={`
            w-full bg-gray-500 text-white py-2 rounded-full
            hover:bg-black transition-colors duration-200
            ${isCollapsed ? "px-0" : "px-4"}
          `}
        >
          {isCollapsed ? "⏻" : "Logout"}
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
