import React from "react";
import logo from "../../assets/images/logo.png";

import {
  LayoutDashboard,
  Activity,
   NotepadText,
  Motorbike,
  Store,
 UsersRound,
  Wallet,
  Tag,
 UserStar,
  Settings,
} from "lucide-react";

const Sidebar = () => {
  const menuItems = [
  { label: "Dashboard", icon: LayoutDashboard,  color: "#3946f3" },
  { label: "Live Orders", icon: Activity,  color: "#db7500" },
  { label: "Orders", icon: NotepadText,  color: "#881205" },
  { label: "Delivery Partners", icon: Motorbike, color: "#f00a0a" },
  { label: "Restaurant Management", icon: Store, color: "#fdb435" },
  { label: "Customers", icon: UsersRound,  color: "#7e33f0" },
  { label: "Finance", icon: Wallet,  color: "#3bf76a" },
  { label: "Offers & Banners", icon: Tag, color: "#de1b39" },
  { label: "Admin Management", icon: UserStar, color: "#e60063" },
  { label: "Settings", icon: Settings,  color: "#969696" },
];

  return (
    <aside className="w-68 h-full  bg-white flex flex-col brorder-r border-gray-200 shadow-[0_8px_24px_rgba(0,0,0,0.12)] rounded-t-2xl rounded-b-none mt-10 ml-5">

      {/* Logo */}
      <div className=" flex items-center justify-center ">
        <img src={logo} alt="Logo" className="w-25 h-16" />
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4">
        <ul className="space-y-2">

     {menuItems.map((item) => {
  const Icon = item.icon;

  return (
  <li
      key={item.label}
      className="flex items-center gap-3 px-4 py-2 rounded-2xl
                 border border-pink-300 cursor-pointer hover:bg-red-500 hover:text-white items-center"
    >
      <Icon size={18} color={item.color} />
      <span>{item.label}</span>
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
