import React from "react";
import { User, Mail, Phone, MapPin, ShieldCheck, Edit3 } from "lucide-react";

import { useCollection } from "../../hooks/useCollection";

const Profile = () => {
  const { documents: admins } = useCollection('admins');

  // Fallback user if DB is empty
  const defaultUser = {
    name: "David Abraham",
    role: "Super Admin",
    email: "david@quickaa.com",
    phone: "+91 9876543210",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=David",
    joinedAt: null
  };

  // Show loading only on initial fetch
  if (!admins) return <div className="p-8">Loading Profile...</div>;

  const currentUser = admins.length > 0 ? admins[0] : defaultUser;

  return (
    <div className="p-4 md:p-8 max-w-5xl mx-auto space-y-6">
      {/* Profile Header Card */}
      <div className="bg-white rounded-[2.5rem] p-8 shadow-sm border border-gray-100 flex flex-col md:flex-row items-center gap-8">
        <div className="relative">
          <div className="w-32 h-32 bg-rose-100 rounded-[2rem] overflow-hidden border-4 border-white shadow-md">
            <img src={currentUser.image || "https://api.dicebear.com/7.x/avataaars/svg?seed=Admin"} alt="Admin" className="w-full h-full object-cover" />
          </div>
          <button className="absolute -bottom-2 -right-2 bg-rose-500 text-white p-2 rounded-xl shadow-lg border-2 border-white hover:scale-110 transition-transform">
            <Edit3 size={16} />
          </button>
        </div>

        <div className="text-center md:text-left space-y-2">
          <h2 className="text-2xl font-black text-gray-800">{currentUser.name || "Admin User"}</h2>
          <p className="text-rose-500 font-bold text-sm bg-rose-50 px-4 py-1 rounded-full inline-block">{currentUser.role || "Admin"}</p>
          <div className="flex flex-wrap justify-center md:justify-start gap-4 mt-4">
            <div className="flex items-center gap-2 text-gray-500 text-sm font-medium"><Mail size={14} /> {currentUser.email || "admin@quickaa.com"}</div>
            <div className="flex items-center gap-2 text-gray-500 text-sm font-medium"><Phone size={14} /> {currentUser.phone || "+91 9000000000"}</div>
          </div>
        </div>
      </div>

      {/* Details Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Personal Info */}
        <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm space-y-6">
          <h3 className="font-bold text-gray-800 flex items-center gap-2">
            <User size={18} className="text-rose-500" /> Account Information
          </h3>
          <div className="space-y-4">
            <div className="bg-slate-50 p-4 rounded-2xl">
              <p className="text-[10px] font-black text-gray-400 uppercase">Username</p>
              <p className="text-sm font-bold text-gray-700">{currentUser.name ? currentUser.name.toLowerCase().replace(/\s/g, '_') : "admin_user"}</p>
            </div>
            <div className="bg-slate-50 p-4 rounded-2xl">
              <p className="text-[10px] font-black text-gray-400 uppercase">Joined</p>
              <p className="text-sm font-bold text-gray-700">{currentUser.joinedAt ? new Date(currentUser.joinedAt.toDate()).toLocaleDateString() : "Recently"}</p>
            </div>
          </div>
        </div>

        {/* Security Info */}
        <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm space-y-6">
          <h3 className="font-bold text-gray-800 flex items-center gap-2">
            <ShieldCheck size={18} className="text-rose-500" /> Security Status
          </h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center p-4 bg-emerald-50 rounded-2xl border border-emerald-100">
              <span className="text-sm font-bold text-emerald-700">Two-Factor Auth</span>
              <span className="text-xs bg-emerald-500 text-white px-3 py-1 rounded-lg font-bold">Enabled</span>
            </div>
            <button className="w-full py-4 text-sm font-bold text-rose-500 border-2 border-rose-100 rounded-2xl hover:bg-rose-500 hover:text-white transition-all">
              Change Password
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;