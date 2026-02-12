import React from 'react';
import { ArrowRight, Flame, Sparkles, Star, ShieldCheck, Clock } from 'lucide-react';

const CampaignSection = () => {
  return (
    <section className="py-12 bg-white relative overflow-hidden">
      
      {/* --- Unique Background Design --- */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-[#FAC9C9]/10 skew-x-[-12deg] translate-x-20 z-0" />
      <div className="absolute -bottom-10 left-10 text-[#FAC9C9] opacity-20 rotate-12">
        <Sparkles size={120} />
      </div>

      <div className="max-w-5xl mx-auto px-6 relative z-10">
        
        {/* Compact Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="h-6 w-1.5 bg-[#E91C27] rounded-full" />
            <h2 className="text-xl md:text-2xl font-black text-gray-900 tracking-tight uppercase">
              Limited <span className="text-[#E91C27]">Offer</span>
            </h2>
          </div>
          <div className="flex items-center gap-2 px-3 py-1 bg-[#FAC9C9]/40 rounded-lg border border-[#FAC9C9]">
            <Clock size={14} className="text-[#E91C27]" />
            <span className="text-[10px] font-black text-[#E91C27] uppercase tracking-tighter">Ends in 02:45:00</span>
          </div>
        </div>

        {/* --- Unique Campaign Card --- */}
        <div className="group relative bg-white rounded-[2rem] border border-[#FAC9C9] shadow-[0_20px_50px_-20px_rgba(233,28,39,0.15)] overflow-hidden transition-all duration-500">
          
          <div className="flex flex-col md:flex-row items-stretch min-h-[320px]">
            
            {/* Left Content Area */}
            <div className="w-full md:w-1/2 p-8 md:p-10 flex flex-col justify-center">
              <div className="flex items-center gap-2 mb-3">
                <span className="px-2 py-0.5 bg-[#E91C27] text-white text-[9px] font-black uppercase tracking-[0.15em] rounded-md">
                   Promo
                </span>
                <div className="flex text-yellow-400">
                  <Star size={12} fill="currentColor" />
                  <Star size={12} fill="currentColor" />
                  <Star size={12} fill="currentColor" />
                </div>
              </div>

              <h3 className="text-3xl md:text-4xl font-black text-gray-900 leading-[1] mb-4">
                Grab your <br />
                <span className="bg-gradient-to-r from-[#E91C27] to-orange-500 bg-clip-text text-transparent italic">Weekend Feast</span>
              </h3>

              <p className="text-gray-500 text-xs md:text-sm max-w-xs mb-8 font-semibold leading-relaxed">
                Unlock flat 40% OFF on your favorite bucket meals. Quality taste, lightning fast delivery.
              </p>

              <div className="flex flex-wrap items-center gap-4">
                <button className="bg-[#E91C27] text-white px-6 py-3 rounded-xl font-black text-xs flex items-center gap-2 shadow-lg shadow-[#E91C27]/20 hover:scale-105 transition-all active:scale-95 group/btn">
                  Claim Discount <ArrowRight size={14} className="group-hover/btn:translate-x-1 transition-transform" />
                </button>
                <p className="text-[10px] font-black text-gray-400 uppercase">*T&C Apply</p>
              </div>
            </div>

            {/* Right Image Area (Unique Layout) */}
            <div className="w-full md:w-1/2 relative min-h-[250px] md:min-h-auto p-4">
              <div className="relative h-full w-full rounded-2xl overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&q=80&w=800" 
                  alt="Campaign"
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                
                {/* Floating Badge on Image */}
                <div className="absolute top-4 right-4 w-16 h-16 bg-white rounded-full flex flex-col items-center justify-center shadow-2xl border-4 border-[#FAC9C9] -rotate-12 group-hover:rotate-0 transition-transform duration-500">
                   <p className="text-[10px] font-black text-gray-400 leading-none">OFF</p>
                   <p className="text-lg font-black text-[#E91C27] leading-none">40%</p>
                </div>

                <div className="absolute bottom-4 left-4 flex items-center gap-2">
                   <div className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-[#E91C27] shadow-lg">
                      <Flame size={16} fill="currentColor" />
                   </div>
                   <p className="text-white font-black text-xs tracking-tight bg-black/20 backdrop-blur-md px-2 py-1 rounded-md">Trending in your area</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Features - Compact Grid */}
        <div className="mt-8 grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { icon: <ShieldCheck size={14} />, text: "Quality Check" },
            { icon: <Star size={14} />, text: "Premium Deals" },
            { icon: <Flame size={14} />, text: "Fast Cooking" },
            { icon: <Clock size={14} />, text: "24/7 Support" }
          ].map((badge, i) => (
            <div key={i} className="flex items-center justify-center gap-2 px-3 py-3 bg-[#FAC9C9]/10 rounded-xl border border-[#FAC9C9]/30 text-gray-600 transition-all hover:bg-[#FAC9C9]/20">
              <span className="text-[#E91C27]">{badge.icon}</span>
              <span className="text-[9px] font-black uppercase tracking-wider">{badge.text}</span>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default CampaignSection;