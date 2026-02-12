import React from 'react';
import { Apple, Smartphone, Star, ShieldCheck, Zap, QrCode, ArrowDown } from 'lucide-react';

const DownloadApp = () => {
  return (
    <section className="relative py-16 bg-white overflow-hidden">
      
      {/* --- Unique Background Design --- */}
      {/* Curved Primary Background */}
      <div className="absolute top-0 right-0 w-full lg:w-[60%] h-full bg-[#E91C27] rounded-l-[5rem] lg:rounded-l-[10rem] z-0 transform translate-x-10 lg:translate-x-20 shadow-2xl" />
      
      {/* Decorative Circles & Patterns */}
      <div className="absolute top-10 left-10 w-32 h-32 bg-[#FAC9C9]/30 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-20 w-64 h-64 bg-white/10 rounded-full blur-[80px]" />
      <div className="absolute top-0 left-0 w-full h-full opacity-[0.05] pointer-events-none" 
           style={{ backgroundImage: `radial-gradient(#E91C27 1px, transparent 1px)`, backgroundSize: '30px 30px' }}></div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">

          {/* --- Left Content: White/Gray Background Area --- */}
          <div className="order-2 lg:order-1 text-gray-900 pr-0 lg:pr-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-[#FAC9C9]/50 border border-[#FAC9C9] mb-6">
              <Star size={14} className="fill-[#E91C27] text-[#E91C27]" />
              <span className="text-[10px] font-black uppercase tracking-widest text-[#E91C27]">Top Rated App 2024</span>
            </div>

            <h2 className="text-3xl lg:text-5xl font-black mb-6 tracking-tighter leading-tight">
              Order Faster with <br />
              <span className="text-[#E91C27] italic">Quickaa Mobile</span>
            </h2>

            <p className="text-sm md:text-base text-gray-500 mb-8 leading-relaxed max-w-sm font-bold">
              Exclusive deals, real-time tracking, and one-tap checkout. Everything you love, optimized for your thumb.
            </p>

            {/* Feature Pills */}
            <div className="grid grid-cols-2 gap-3 mb-10">
              <div className="flex items-center gap-2 p-3 bg-gray-50 rounded-xl border border-gray-100">
                <ShieldCheck size={18} className="text-[#E91C27]" />
                <span className="text-[10px] font-black uppercase tracking-tight">100% Secure</span>
              </div>
              <div className="flex items-center gap-2 p-3 bg-gray-50 rounded-xl border border-gray-100">
                <Zap size={18} className="text-[#E91C27]" fill="#E91C27" />
                <span className="text-[10px] font-black uppercase tracking-tight">Fastest GPS</span>
              </div>
            </div>

            {/* Buttons Row */}
            <div className="flex flex-wrap gap-4">
              <button className="flex items-center gap-3 bg-gray-900 text-white px-5 py-2.5 rounded-xl hover:bg-[#E91C27] transition-all duration-300 shadow-lg active:scale-95 group">
                <Apple size={20} fill="currentColor" />
                <div className="text-left leading-none">
                  <span className="text-[8px] uppercase font-bold opacity-60">Get it on</span>
                  <p className="text-sm font-black">App Store</p>
                </div>
              </button>
              <button className="flex items-center gap-3 bg-white text-gray-900 border-2 border-gray-900 px-5 py-2.5 rounded-xl hover:border-[#E91C27] hover:text-[#E91C27] transition-all duration-300 active:scale-95">
                <Smartphone size={20} />
                <div className="text-left leading-none">
                  <span className="text-[8px] uppercase font-bold opacity-60">Download for</span>
                  <p className="text-sm font-black">Android</p>
                </div>
              </button>
            </div>
          </div>

          {/* --- Right Content: Red Background Area (Mockup) --- */}
          <div className="order-1 lg:order-2 flex justify-center lg:justify-center relative py-10 lg:py-0">
            
            {/* Floating Circle Badge */}
            <div className="absolute top-0 right-0 lg:right-10 bg-white text-[#E91C27] w-20 h-20 rounded-full flex flex-col items-center justify-center shadow-2xl z-20 border-4 border-[#FAC9C9] animate-bounce-slow">
              <ArrowDown size={20} strokeWidth={3} />
              <span className="text-[8px] font-black uppercase">Free</span>
            </div>

            {/* Phone Mockup - Medium Size */}
            <div className="relative z-10 w-56 md:w-64 aspect-[9/18.5] bg-gray-950 rounded-[2.5rem] border-[6px] border-white/20 shadow-2xl overflow-hidden group">
              <img
                src="https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=600"
                alt="Quickaa App"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              
              {/* Internal Glass Overlay */}
              <div className="absolute bottom-4 left-4 right-4 bg-white/10 backdrop-blur-md border border-white/20 p-3 rounded-2xl">
                 <div className="flex items-center gap-2">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                    <span className="text-white text-[10px] font-bold">New Version Available</span>
                 </div>
              </div>
            </div>

            {/* QR Code Container (Unique) */}
            <div className="absolute -left-6 bottom-16 bg-white p-4 rounded-3xl shadow-2xl hidden md:flex flex-col items-center gap-2 border border-[#FAC9C9] z-20 transition-transform hover:scale-110">
              <div className="p-2 bg-gray-50 rounded-xl">
                <QrCode size={36} className="text-gray-900" />
              </div>
              <p className="text-[8px] font-black text-gray-400 uppercase tracking-widest">Scan to Get</p>
            </div>

            {/* Glowing Halo */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-white/10 rounded-full blur-[60px] -z-10"></div>
          </div>

        </div>
      </div>

      <style dangerouslySetInnerHTML={{
        __html: `
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-15px); }
        }
        .animate-bounce-slow { animation: bounce-slow 4s infinite ease-in-out; }
      `}} />
    </section>
  );
};

export default DownloadApp;