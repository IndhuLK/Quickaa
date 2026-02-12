import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Search, Smartphone, X } from "lucide-react";
import logo from "../../assets/images/logo.png";

const Navbar = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearchFocused, setIsSearchFocused] = useState(false);

  return (
    <div className="sticky top-0 w-full z-50">
      {/* Background with Blur Effect */}
      <div className="absolute inset-0 bg-white/80 backdrop-blur-md border-b border-gray-100/50 shadow-sm shadow-red-50/30"></div>

      <header className="relative flex items-center justify-between h-20 px-4 md:px-8 max-w-7xl mx-auto gap-4">

        {/* Left Side: Logo */}
        <div
          className="flex-shrink-0 cursor-pointer group relative"
          onClick={() => navigate("/")}
        >
          <div className="absolute -inset-3 bg-gradient-to-tr from-red-100/50 to-transparent rounded-full blur-lg opacity-0 group-hover:opacity-100 transition duration-500"></div>
          <img
            src={logo}
            alt="Quickaa Logo"
            className="relative h-10 md:h-12 w-auto object-contain transition-transform duration-300 group-hover:scale-105 drop-shadow-sm"
            onError={(e) => { e.target.src = "https://via.placeholder.com/150x50?text=QUICKAA"; }}
          />
        </div>

        {/* Center: unique Home Page Search */}
        <div className="flex-1 max-w-2xl mx-auto hidden md:block relative z-10">
          <div className={`relative flex items-center w-full transition-all duration-300 ${isSearchFocused ? 'scale-[1.02]' : 'scale-100'}`}>
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Search className={`h-5 w-5 transition-colors duration-300 ${isSearchFocused ? 'text-[#e61e26]' : 'text-gray-400'}`} />
            </div>
            <input
              type="text"
              className={`block w-full pl-12 pr-4 py-3 rounded-2xl border-2 text-gray-900 placeholder-gray-400 focus:outline-none transition-all duration-300 bg-gray-50/50 hover:bg-white
                      ${isSearchFocused
                  ? 'border-[#e61e26]/20 bg-white shadow-[0_0_0_4px_rgba(230,30,38,0.05)]'
                  : 'border-transparent hover:border-gray-200'
                }`}
              placeholder="Search for 'Biryani', 'Grocery' or more..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => setIsSearchFocused(true)}
              onBlur={() => setIsSearchFocused(false)}
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute inset-y-0 right-0 pr-4 flex items-center cursor-pointer text-gray-400 hover:text-gray-600"
              >
                <X size={16} />
              </button>
            )}
          </div>
        </div>

        {/* Right Side: Download App Button */}
        <div className="flex-shrink-0">
          <button
            onClick={() => navigate("/download")}
            className="relative overflow-hidden group bg-gray-900 text-white px-5 py-2.5 rounded-xl font-bold text-sm transition-all hover:shadow-lg hover:shadow-red-500/20 active:scale-95"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-[#e61e26] to-[#ff4757] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            <div className="relative flex items-center gap-2.5">
              <Smartphone size={18} className="group-hover:rotate-12 transition-transform duration-300" />
              <span>Download App</span>
            </div>
          </button>
        </div>
      </header>

      {/* Mobile Search - Visible only on mobile */}
      <div className="md:hidden px-4 pb-3 relative z-10">
        <div className="relative flex items-center w-full">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-4 w-4 text-gray-400" />
          </div>
          <input
            type="text"
            className="block w-full pl-10 pr-3 py-2.5 rounded-xl bg-gray-50 border border-gray-100 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#e61e26]/10 focus:bg-white transition-all"
            placeholder="Search for food..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>
    </div>
  );
};

export default Navbar;