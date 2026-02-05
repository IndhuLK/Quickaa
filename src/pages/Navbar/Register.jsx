import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { UserPlus, Mail, Lock, User, ArrowRight } from "lucide-react";

const Register = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    username: "",
    email: "",
    password: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    // Logic: Save to localStorage for demo purposes
    localStorage.setItem("user", JSON.stringify(formData));
    alert("Registration Successful! Now please login.");
    navigate("/login");
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6">
      <div className="max-w-md w-full backdrop-blur-xl bg-white/80 border border-white shadow-2xl rounded-[2.5rem] p-10">
        <div className="text-center mb-8">
          <div className="inline-flex p-4 bg-emerald-100 text-emerald-600 rounded-2xl mb-4">
            <UserPlus size={32} />
          </div>
          <h2 className="text-3xl font-black text-gray-800 tracking-tight">Create Account</h2>
          <p className="text-gray-500 mt-2">Join Quickaa to start managing orders</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="relative">
            <User className="absolute left-4 top-3.5 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="Username"
              className="w-full bg-white border border-gray-200 rounded-2xl py-3 px-12 outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 transition-all"
              onChange={(e) => setFormData({...formData, username: e.target.value})}
              required
            />
          </div>

          <div className="relative">
            <Mail className="absolute left-4 top-3.5 text-gray-400" size={18} />
            <input
              type="email"
              placeholder="Email Address"
              className="w-full bg-white border border-gray-200 rounded-2xl py-3 px-12 outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 transition-all"
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              required
            />
          </div>

          <div className="relative">
            <Lock className="absolute left-4 top-3.5 text-gray-400" size={18} />
            <input
              type="password"
              placeholder="Password"
              className="w-full bg-white border border-gray-200 rounded-2xl py-3 px-12 outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-500/10 transition-all"
              onChange={(e) => setFormData({...formData, password: e.target.value})}
              required
            />
          </div>

          <button className="w-full bg-gray-900 hover:bg-emerald-600 text-white font-bold py-4 rounded-2xl transition-all shadow-lg hover:shadow-emerald-200 flex items-center justify-center gap-2 group">
            Create Account
            <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
          </button>
        </form>

        <p className="text-center text-gray-500 mt-8 text-sm">
          Already have an account? 
          <button onClick={() => navigate("/login")} className="text-emerald-600 font-bold ml-1 hover:underline">Log In</button>
        </p>
      </div>
    </div>
  );
};

export default Register;