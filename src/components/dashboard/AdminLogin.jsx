import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Eye, EyeOff, Mail, Lock } from "lucide-react";
import logo from "../../assets/images/logo.png";
// Right side-la vekka oru vector image (optional)
import loginIllustration from "../../assets/images/loginImg.png"; 

const AdminLogin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    const validEmail = "admin@quickaa.com";
    const validPassword = "admin123";

    if (email === validEmail && password === validPassword) {
      localStorage.setItem("adminToken", "quickaa_secret_auth_2026");
      navigate("/admin");
    } else {
      alert("Invalid Credentials!");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#fdf2f2] p-4">
      {/* MAIN CONTAINER */}
      <div className="flex w-full max-w-[1000px] bg-white rounded-[2.5rem] shadow-2xl overflow-hidden min-h-[600px]">
        
        {/* LEFT SECTION: BRANDING */}
        <div className="hidden md:flex w-1/2 bg-[#fbe4e4] flex-col items-center justify-center p-12 text-center relative">
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-gray-800">Welcome to</h3>
            <img src={logo} alt="Quickaa Logo" className="w-48 mx-auto" />
            <p className="text-gray-600 font-medium leading-relaxed max-w-[280px] mx-auto pt-4 border-t border-rose-200">
              Powering seamless food delivery through smart management and real-time insights.
            </p>
          </div>
          {/* Bottom decorative elements if needed */}
        </div>

        {/* RIGHT SECTION: LOGIN FORM */}
        <div className="w-full md:w-1/2 p-8 md:p-16 flex flex-col justify-center relative">
          {/* Small Top Illustration matching image_006fa0.png */}
          <div className="absolute top-8 right-8 w-24 opacity-80">
             <img src={loginIllustration} alt="secure" />
          </div>

          <div className="mb-10">
            <h2 className="text-2xl font-black text-[#1d5fb1] mb-2">Login to your Account</h2>
            <p className="text-gray-400 text-sm font-medium">Enter your credentials to access the dashboard</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-6">
            {/* EMAIL */}
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-xs font-bold text-gray-600 uppercase ml-1">
                <Mail size={14} className="text-rose-500" /> Email Id
              </label>
              <input
                type="email"
                required
                className="w-full border border-gray-200 rounded-xl py-4 px-4 outline-none focus:border-rose-500 focus:ring-1 focus:ring-rose-500 transition-all font-semibold text-gray-700 bg-gray-50/50"
                placeholder="admin@quickaa.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            {/* PASSWORD */}
            <div className="space-y-2">
              <label className="flex items-center gap-2 text-xs font-bold text-gray-600 uppercase ml-1">
                <Lock size={14} className="text-rose-500" /> Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  required
                  className="w-full border border-gray-200 rounded-xl py-4 px-4 outline-none focus:border-rose-500 focus:ring-1 focus:ring-rose-500 transition-all font-semibold text-gray-700 bg-gray-50/50"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-rose-500"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
            </div>

            {/* FORGOT PASSWORD */}
            <div className="text-right">
              <button type="button" className="text-sm font-bold text-gray-400 hover:text-rose-500 transition-colors">
                Forgot Password?
              </button>
            </div>

            {/* LOGIN BUTTON */}
            <button
              type="submit"
              className="w-full bg-[#ef4444] text-white py-4 rounded-2xl font-black text-xl shadow-lg shadow-rose-200 hover:bg-[#d93636] transition-all transform active:scale-95"
            >
              Login
            </button>
          </form>

          {/* FOOTER TEXT */}
          <div className="mt-12 text-center">
             <p className="text-[10px] text-gray-400 font-bold uppercase tracking-widest">
                Authorized Personnel Only
             </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminLogin;