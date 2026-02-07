import React, { useState } from "react";
import { useCollection } from "../../hooks/useCollection";
import { Search, Bell, HelpCircle, ChevronRight, Settings as SettingsIcon, Megaphone, CreditCard, Users } from "lucide-react";

const Settings = () => {
  const [searchQuery, setSearchQuery] = useState("");

  // Fetch admins for dynamic count
  const { documents: admins } = useCollection('admins');
  const adminCount = admins ? admins.length : 0;

  const { documents: fetchedSettings } = useCollection('settings');

  const iconMap = {
    SettingsIcon: <SettingsIcon className="text-blue-600" size={24} />,
    Megaphone: <Megaphone className="text-[#e22e32]" size={24} />,
    CreditCard: <CreditCard className="text-yellow-600" size={24} />,
    Users: <Users className="text-pink-600" size={24} />
  };

  const defaultSettings = [
    {
      id: "app",
      title: "App Configuration",
      desc: "Control core behavior of all apps",
      icon: "SettingsIcon",
      options: ["Customer app", "Restaurant app", "Delivery Partner app"]
    },
    {
      id: "notify",
      title: "Notification Rules",
      desc: "Control communication triggers and channels for all apps",
      icon: "Megaphone",
      options: ["Customer app", "Restaurant app", "Delivery Partner app"]
    },
    {
      id: "pay",
      title: "Payment Configuration",
      desc: "Control communication triggers and channels for all apps",
      icon: "CreditCard",
      options: ["Customer Payments", "Restaurant Settlements", "Delivery Partner Payouts"]
    },
    {
      id: "employee",
      title: "Employee Management",
      desc: `${adminCount} active employees managing the platform`,
      icon: "Users",
      options: ["Access Control", "Roles", "Departments"]
    }
  ];

  const settingCards = fetchedSettings && fetchedSettings.length > 0 ? fetchedSettings : defaultSettings;

  return (
    <div className="p-4 md:p-8 bg-white min-h-screen pt-24">
      {/* --- HEADER SECTION --- 
      <div className="flex flex-col md:flex-row justify-between items-center mb-10 gap-4">
        <h1 className="text-2xl font-black text-black">Offers & Banners</h1>
        
        <div className="flex items-center gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input 
              type="text" 
              placeholder="Search" 
              className="bg-[#fac9c9]/30 border-none rounded-xl pl-10 pr-4 py-2.5 w-64 outline-none text-black font-semibold"
            />
          </div>
          <button className="p-2.5 bg-[#fac9c9]/30 rounded-xl text-[#e22e32]"><HelpCircle size={22} /></button>
          <button className="p-2.5 bg-[#fac9c9]/30 rounded-xl text-[#e22e32] relative">
            <Bell size={22} />
            <span className="absolute top-2 right-2 w-2 h-2 bg-[#e22e32] rounded-full border-2 border-white"></span>
          </button>
          
          <div className="flex items-center gap-3 bg-[#fac9c9]/30 px-4 py-2 rounded-xl border border-[#fac9c9]">
             <div className="text-right">
                <p className="text-[10px] font-black text-[#e22e32]">ADN001</p>
                <p className="text-xs font-bold text-gray-700">Hlo, David ↗</p>
             </div>
             <img src="https://randomuser.me/api/portraits/men/32.jpg" className="w-10 h-10 rounded-full border-2 border-white" alt="profile" />
          </div>
        </div>
      </div>*/}

      <div className="flex flex-col lg:flex-row gap-8">
        {/* --- MAIN CONFIGURATION CARDS --- */}
        <div className="flex-1 space-y-6">
          {settingCards.map((card) => (
            <div key={card.id} className="bg-[#fff1f1] border border-pink-100 rounded-[2rem] p-6 flex items-center justify-between group hover:shadow-lg transition-all duration-300">
              <div className="flex items-center gap-6">
                <div className="w-16 h-16 bg-white rounded-2xl flex items-center justify-center shadow-sm border border-pink-50">
                  {typeof card.icon === 'string' ? (iconMap[card.icon] || <SettingsIcon className="text-gray-400" />) : card.icon}
                </div>
                <div>
                  <h3 className="text-xl font-black text-black mb-1">{card.title}</h3>
                  <p className="text-sm font-semibold text-gray-500">{card.desc}</p>
                </div>
              </div>
              <button className="bg-[#e22e32] text-white px-8 py-3 rounded-xl font-black text-sm shadow-md hover:bg-black transition-colors">
                Manage
              </button>
            </div>
          ))}
        </div>

        {/* --- RIGHT SIDE OPTIONS DROPDOWN DESIGN --- 
        <div className="w-full lg:w-80 space-y-6">
          {settingCards.slice(0, 3).map((card, idx) => (
            <div key={idx} className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm">
              {card.options.map((opt, i) => (
                <div 
                  key={i} 
                  className={`px-6 py-4 border-b border-gray-100 last:border-0 flex justify-between items-center cursor-pointer hover:bg-gray-50 transition-colors`}
                >
                  <span className={`text-[13px] font-bold ${i === 0 ? 'text-[#e22e32]' : 'text-gray-700'}`}>
                    {opt}
                  </span>
                  {i === 0 && <ChevronRight size={16} className="text-gray-400" />}
                </div>
              ))}
            </div>
          ))}
        </div>*/}
      </div>
    </div>
  );
};

export default Settings;