import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { Menu, X, LogIn, Sparkles, UserPlus, ShoppingCart } from "lucide-react";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  // Assuming cart count is 2 for UI demonstration
  const cartCount = 2;

  const navItems = [
    { name: "Home", path: "/" },
    { name: "Product", path: "/product" },
    { name: "About", path: "/about" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <div className="sticky top-0 w-full z-50">
      <header className="backdrop-blur-md bg-white/80 border-b border-gray-100 shadow-sm px-2 py-2">
        <div className="flex items-center justify-between h-14 px-4 max-w-7xl mx-auto">
          
          {/* Logo */}
          <div 
            className="flex items-center gap-2 cursor-pointer group"
            onClick={() => navigate("/")}
          >
            <div className="bg-[#e61e26] p-2 rounded-2xl group-hover:rotate-12 transition-transform duration-300 shadow-lg shadow-red-100">
              <Sparkles className="text-white" size={20} />
            </div>
            <span className="font-black text-2xl tracking-tighter text-black">
              QUICK<span className="text-[#e61e26]">AA</span>
            </span>
          </div>

          {/* Nav Links */}
          <nav className="hidden md:flex items-center gap-1 bg-[#fdefef]/50 rounded-2xl p-1">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                className={({ isActive }) =>
                  `px-6 py-2 rounded-xl text-sm font-bold transition-all duration-300 ${
                    isActive
                      ? "bg-white text-[#e61e26] shadow-sm"
                      : "text-gray-600 hover:text-[#e61e26]"
                  }`
                }
              >
                {item.name}
              </NavLink>
            ))}
          </nav>

          {/* Action Buttons */}
          <div className="flex items-center gap-2 md:gap-4">
            
            {/* Cart Button */}
            <button 
              onClick={() => navigate("/cart")}
              className="relative p-2.5 text-gray-700 hover:bg-[#fdefef] hover:text-[#e61e26] rounded-xl transition-all mr-2"
            >
              <ShoppingCart size={22} />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-black text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full border-2 border-white">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Auth Buttons - Hidden on Mobile */}
            <div className="hidden lg:flex items-center gap-2">
              <button 
                onClick={() => navigate("/register")}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold text-gray-700 hover:bg-[#fdefef] transition-all"
              >
                <UserPlus size={16} />
                <span>Register</span>
              </button>

              <button 
                onClick={() => navigate("/login")}
                className="flex items-center gap-2 bg-black hover:bg-[#e61e26] text-white px-6 py-2.5 rounded-xl text-sm font-bold transition-all duration-300 shadow-md active:scale-95"
              >
                <LogIn size={16} />
                <span>Login</span>
              </button>
            </div>

            {/* Mobile Toggle */}
            <button
              className="md:hidden p-2 text-gray-600 bg-gray-50 rounded-xl hover:text-[#e61e26]"
              onClick={() => setOpen(!open)}
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {open && (
          <div className="md:hidden mt-2 p-4 space-y-2 bg-white rounded-2xl border border-gray-100 shadow-xl animate-in fade-in zoom-in duration-200">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={() => setOpen(false)}
                className="block px-6 py-3 rounded-xl text-gray-600 hover:bg-[#fdefef] hover:text-[#e61e26] font-bold"
              >
                {item.name}
              </NavLink>
            ))}
            <div className="pt-4 border-t border-gray-50 flex flex-col gap-2">
              <button 
                onClick={() => { navigate("/register"); setOpen(false); }}
                className="w-full py-3 rounded-xl font-bold text-gray-700 bg-gray-50"
              >
                Register
              </button>
              <button 
                onClick={() => { navigate("/login"); setOpen(false); }}
                className="w-full py-3 rounded-xl font-bold bg-black text-white hover:bg-[#e61e26]"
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