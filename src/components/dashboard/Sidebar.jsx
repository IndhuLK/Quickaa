import React from "react";
import logo from "../../assets/images/logo.png";
import { NavLink } from "react-router-dom";
import { dashboardRoutes } from "../../utils/dashboardRoutes";

const Sidebar = () => {

  return (
    <aside className="w-68 h-full  bg-white flex flex-col brorder-r border-gray-200 shadow-[0_8px_24px_rgba(0,0,0,0.12)] rounded-t-2xl rounded-b-none mt-10 ml-5">

      {/* Logo */}
      <div className=" flex items-center justify-center ">
        <img src={logo} alt="Logo" className="w-25 h-16" />
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4">
        <ul className="space-y-2">

     {dashboardRoutes.map((item) => {
  const Icon = item.icon;

  return (
       <li key={item.label}>
        <NavLink
          to={item.path}
          className="flex items-center gap-3 px-4 py-2 rounded-2xl
                     border border-pink-300 cursor-pointer
                     hover:bg-red-500 hover:text-white transition"
        >
          <Icon size={18} color={item.color} />
          <span>{item.label}</span>
        </NavLink>
      </li>

  );
})}


        </ul>
      </nav>

      {/* Logout */}
      <div className="p-4 ">
        <button className="w-full bg-red-500 text-white py-2 rounded-full ">
          Logout
        </button>
      </div>

    </aside>
  );
};

export default Sidebar;
