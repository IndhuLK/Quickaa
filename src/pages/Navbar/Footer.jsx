import React from 'react';
import { Facebook, Instagram, Twitter, Linkedin, Send, Smartphone, Apple, MapPin } from 'lucide-react';
import logo from "../../assets/images/logo.png";

const Footer = () => {
  return (
    <footer className="relative bg-[#0A0A0B] text-[#9ca3af] pt-20 pb-10 overflow-hidden">
      
      {/* --- Unique Decorative Elements --- */}
      {/* Large Background Text */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 text-[15rem] font-black text-white/[0.02] select-none pointer-events-none tracking-tighter uppercase whitespace-nowrap">
        Quickaa Delivery
      </div>
      
      {/* Glow Accents */}
      <div className="absolute top-0 left-1/4 w-64 h-64 bg-[#E91C27]/10 blur-[120px] rounded-full" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#FAC9C9]/5 blur-[120px] rounded-full" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* Newsletter / Action Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center mb-20 p-8 rounded-[2.5rem] bg-gradient-to-r from-gray-900/50 to-transparent border border-white/5 backdrop-blur-sm">
          <div>
            <h3 className="text-2xl font-black text-white mb-2">Stay in the loop!</h3>
            <p className="text-sm text-gray-400">Get exclusive offers and delivery updates straight to your inbox.</p>
          </div>
          <div className="relative group max-w-md lg:ml-auto w-full">
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 text-white outline-none focus:border-[#E91C27]/50 transition-all"
            />
            <button className="absolute right-2 top-2 bottom-2 bg-[#E91C27] text-white px-6 rounded-xl hover:scale-95 transition-transform flex items-center gap-2 font-bold text-sm">
              Join <Send size={14} />
            </button>
          </div>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-12 mb-20">
          
          {/* Brand Column */}
          <div className="col-span-2 lg:col-span-2 flex flex-col gap-6">
            <img
              src={logo}
              alt="Quickaa Logo"
              className="h-16 w-auto object-contain self-start brightness-110 contrast-125"
              onError={(e) => { e.target.src = "https://via.placeholder.com/150x50?text=QUICKAA"; }}
            />
            <p className="text-sm leading-relaxed max-w-xs font-medium">
              We're redefining the speed of life. From local favorites to daily essentials, we bring the city to your doorstep.
            </p>
            <div className="flex gap-3">
               <button className="p-3 rounded-xl bg-white/5 border border-white/10 hover:bg-[#E91C27] hover:text-white transition-all text-gray-400">
                  <Apple size={20} />
               </button>
               <button className="p-3 rounded-xl bg-white/5 border border-white/10 hover:bg-[#E91C27] hover:text-white transition-all text-gray-400">
                  <Smartphone size={20} />
               </button>
            </div>
          </div>

          {/* Link Columns */}
          {[
            {
              title: "Company",
              links: ["About Us", "Careers", "Team", "Quickaa Instamart"]
            },
            {
              title: "Support",
              links: ["Help Center", "Ride with us", "Partner Stores", "Feedback"]
            },
            {
              title: "Legal",
              links: ["Privacy", "Refunds", "Terms", "Cookie Policy"]
            }
          ].map((col, idx) => (
            <div key={idx} className="flex flex-col gap-5">
              <h4 className="text-white font-black text-xs uppercase tracking-[0.2em]">{col.title}</h4>
              <ul className="flex flex-col gap-3 text-sm">
                {col.links.map(link => (
                  <li key={link}>
                    <a href="#" className="hover:text-[#E91C27] transition-colors duration-300 flex items-center gap-2 group">
                      <div className="w-1 h-1 bg-[#E91C27] rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Section */}
        <div className="border-t border-white/5 pt-10 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-gray-600">
            <MapPin size={12} className="text-[#E91C27]" />
            Based in Tiruchirappalli, Tamil Nadu
          </div>

          {/* Social Icons with Glass Effect */}
          <div className="flex gap-3">
            {[Facebook, Instagram, Twitter, Linkedin].map((Icon, idx) => (
              <a key={idx} href="#" className="h-10 w-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center hover:bg-[#E91C27] hover:text-white hover:-translate-y-1 transition-all duration-300">
                <Icon size={18} />
              </a>
            ))}
          </div>

          <div className="text-[10px] font-bold text-gray-600">
            © 2026 QUICKAA TECH. ALL RIGHTS RESERVED.
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;