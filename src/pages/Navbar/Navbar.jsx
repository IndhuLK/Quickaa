import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { Menu, X, LogIn, Sparkles, UserPlus } from "lucide-react";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  const navItems = [
    { name: "Home", path: "/home" },
    { name: "Product", path: "/product" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <div className=" top-6 w-full z-50 ">
      <header className=" backdrop-blur-md bg-white/70 border
       border-white/40 shadow-[0_20px_50px_rgba(0,0,0,0.05)]  px-2 py-2">
        <div className="flex items-center justify-between h-14 px-4">
          
          {/* Logo */}
          <div 
            className="flex items-center gap-2 cursor-pointer group"
            onClick={() => navigate("/home")}
          >
            <div className="bg-emerald-600 p-2 rounded-2xl group-hover:rotate-12 transition-transform duration-300 shadow-lg shadow-emerald-200">
              <Sparkles className="text-white" size={20} />
            </div>
            <span className="font-black text-xl tracking-tighter text-gray-800">
              QUICKAA
            </span>
          </div>

          {/* Nav Links */}
          <nav className="hidden md:flex items-center gap-1 bg-gray-100/50 rounded-2xl p-1">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `px-6 py-2 rounded-xl text-sm font-bold transition-all duration-300 ${
                    isActive
                      ? "bg-white text-emerald-600 shadow-sm"
                      : "text-gray-500 hover:text-emerald-500"
                  }`
                }
              >
                {item.name}
              </NavLink>
            ))}
          </nav>

          {/* Auth Buttons: Register & Login */}
          <div className="hidden md:flex items-center gap-3">
            {/* Register Button - Outline Style */}
            <button 
              onClick={() => navigate("/register")}
              className="flex items-center gap-2 px-5 py-2.5 rounded-2xl text-sm font-bold text-gray-700 hover:bg-white transition-all border border-transparent hover:border-gray-200"
            >
              <UserPlus size={16} />
              <span>Register</span>
            </button>

            {/* Login Button - Solid Style */}
            <button 
              onClick={() => navigate("/login")}
              className="flex items-center gap-2 bg-gray-900 hover:bg-emerald-600 text-white px-6 py-2.5 rounded-2xl text-sm font-bold transition-all duration-300 shadow-lg hover:shadow-emerald-200 active:scale-95"
            >
              <LogIn size={16} />
              <span>Login</span>
            </button>
          </div>

          {/* Mobile Toggle */}
          <button
            className="md:hidden p-2 text-gray-600 bg-gray-100 rounded-xl"
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {open && (
          <div className="md:hidden mt-2 p-4 space-y-2 bg-white rounded-3xl border border-gray-100 shadow-xl">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => setOpen(false)}
                className="block px-6 py-3 rounded-xl text-gray-600 hover:bg-emerald-50 hover:text-emerald-600 font-bold"
              >
                {item.name}
              </NavLink>
            ))}
            <div className="pt-4 border-t border-gray-100 flex flex-col gap-2">
              <button 
                onClick={() => navigate("/register")}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl font-bold text-gray-600 bg-gray-50"
              >
                Register
              </button>
              <button 
                onClick={() => navigate("/login")}
                className="w-full flex items-center justify-center gap-2 bg-gray-900 text-white py-3 rounded-xl font-bold"
              >
                Login
              </button>
            </div>
          </div>
        )}
      </header>
    </div>
  );
};

export default Navbar;