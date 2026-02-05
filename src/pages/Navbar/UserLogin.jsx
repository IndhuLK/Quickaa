import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { LogIn, Lock, User, ArrowRight } from "lucide-react";

const UserLogin = () => {
  const navigate = useNavigate();
  const [loginData, setLoginData] = useState({ username: "", password: "" });

  const handleLogin = (e) => {
    e.preventDefault();
    const savedUser = JSON.parse(localStorage.getItem("user"));

    if (savedUser && savedUser.username === loginData.username && savedUser.password === loginData.password) {
      alert("Welcome back, " + savedUser.username + "!");
      navigate("/dashboard");
    } else {
      alert("Invalid credentials! Please register first.");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
      <div className="max-w-md w-full backdrop-blur-xl bg-white/80 border border-white shadow-2xl rounded-[2.5rem] p-10">
        <div className="text-center mb-8">
          <div className="inline-flex p-4 bg-gray-900 text-white rounded-2xl mb-4 shadow-xl">
            <LogIn size={32} />
          </div>
          <h2 className="text-3xl font-black text-gray-800 tracking-tight">Admin Login</h2>
          <p className="text-gray-500 mt-2">Enter your credentials to access dashboard</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-5">
          <div className="relative">
            <User className="absolute left-4 top-3.5 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="Username"
              className="w-full bg-white border border-gray-200 rounded-2xl py-3 px-12 outline-none focus:border-emerald-500 transition-all"
              onChange={(e) => setLoginData({...loginData, username: e.target.value})}
              required
            />
          </div>

          <div className="relative">
            <Lock className="absolute left-4 top-3.5 text-gray-400" size={18} />
            <input
              type="password"
              placeholder="Password"
              className="w-full bg-white border border-gray-200 rounded-2xl py-3 px-12 outline-none focus:border-emerald-500 transition-all"
              onChange={(e) => setLoginData({...loginData, password: e.target.value})}
              required
            />
          </div>

          <button className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-4 rounded-2xl transition-all shadow-lg shadow-emerald-200 flex items-center justify-center gap-2 group">
            Sign In
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </form>

        <p className="text-center text-gray-500 mt-8 text-sm">
          Don't have an account? 
          <button onClick={() => navigate("/register")} className="text-emerald-600 font-bold ml-1 hover:underline">Register Now</button>
        </p>
      </div>
    </div>
  );
};

export default UserLogin;