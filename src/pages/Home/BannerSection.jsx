import React, { useState, useEffect } from 'react';
import { Tag, ArrowRight, ShieldCheck, Zap, Star, Clock, Gift, Percent } from 'lucide-react';

const banners = [
  {
    id: 1,
    title: "Flat 50% OFF",
    subtitle: "Your First Feast",
    desc: "Order from top-rated restaurants and get instant half-price discount.",
    code: "WELCOME50",
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: 2,
    title: "Zero Fees",
    subtitle: "Grocery Delivery",
    desc: "Fresh farm produce delivered without any shipping cost. Min order ₹299.",
    code: "FREESHIP",
    image: "https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=800",
  },
  {
    id: 3,
    title: "₹100 Back",
    subtitle: "UPI Cashback",
    desc: "Guaranteed cashback on your wallet for every UPI transaction above ₹500.",
    code: "CASH100",
    image: "https://images.unsplash.com/photo-1556742044-3c52d6e88c62?auto=format&fit=crop&q=80&w=800",
  }
];

const BannerSection = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev === banners.length - 1 ? 0 : prev + 1));
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-16 bg-white relative overflow-hidden">
      
      {/* --- Background Decorative Waves --- */}
      <div className="absolute top-0 right-0 w-[40%] h-full opacity-10 pointer-events-none">
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
          <path fill="#E91C27" d="M44.7,-76.4C58.8,-69.2,71.8,-59.1,79.6,-46.1C87.4,-33.1,90,-17.2,88.2,-1.6C86.4,14,80.1,29.3,71,43.2C61.9,57.1,50,69.5,35.6,76.5C21.2,83.5,4.4,85.1,-11.9,82.4C-28.2,79.7,-44,72.7,-57.4,62.1C-70.8,51.5,-81.8,37.3,-86.3,21.5C-90.8,5.7,-88.7,-11.6,-81.9,-26.8C-75.1,-42,-63.5,-55.1,-49.8,-62.5C-36.1,-69.9,-20.3,-71.6,-4.2,-64.3C11.9,-57,28.2,-63.4,44.7,-76.4Z" transform="translate(100 100)" />
        </svg>
      </div>
      <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-[#FAC9C9]/20 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">

        {/* --- Section Header --- */}
        <div className="flex items-center gap-6 mb-12">
          <div className="flex flex-col">
            <h2 className="text-3xl font-black text-gray-900 tracking-tight">Best <span className="text-[#E91C27]">Offers</span></h2>
            <div className="w-12 h-1 bg-[#E91C27] mt-1 rounded-full"></div>
          </div>
          <div className="h-[1px] flex-1 bg-[#FAC9C9]/50 relative overflow-hidden">
            <div className="absolute inset-0 bg-[#E91C27] w-24 animate-[slideLine_4s_infinite]" />
          </div>
        </div>

        {/* --- Main Banner Card --- */}
        <div className="relative h-[450px] md:h-[380px] flex bg-white rounded-[3rem] shadow-[0_40px_80px_-20px_rgba(233,28,39,0.12)] border border-[#FAC9C9]/30 overflow-hidden">
          
          {/* Left Icon Strip */}
          <div className="hidden sm:flex w-16 bg-[#E91C27] flex-col items-center justify-center gap-10">
            <Percent className="text-white/40" size={18} />
            <Gift className="text-white" size={22} />
            <Tag className="text-white/40" size={18} />
          </div>

          <div className="flex-1 flex flex-col md:flex-row">
            
            {/* Text Content */}
            <div className="w-full md:w-1/2 relative h-full">
              {banners.map((banner, index) => (
                <div
                  key={banner.id}
                  className={`absolute inset-0 p-10 md:p-14 flex flex-col justify-center transition-all duration-700 ease-in-out ${
                    index === current ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-12 pointer-events-none'
                  }`}
                >
                  <div className="flex items-center gap-3 mb-4">
                    <span className="px-3 py-1 bg-[#FAC9C9] text-[#E91C27] text-[10px] font-black uppercase tracking-widest rounded-full">Exclusive</span>
                    <p className="font-bold text-xs text-gray-400 uppercase tracking-tight">{banner.subtitle}</p>
                  </div>

                  <h3 className="text-4xl md:text-5xl font-black text-gray-900 leading-none mb-4">
                    {banner.title}
                  </h3>

                  <p className="text-gray-500 text-sm md:text-base mb-8 max-w-sm leading-relaxed font-medium">
                    {banner.desc}
                  </p>

                  <div className="flex items-center gap-4">
                    <div className="bg-gray-50 border-2 border-dashed border-[#FAC9C9] px-5 py-2 rounded-2xl">
                      <p className="text-[9px] text-gray-400 font-bold uppercase mb-0.5 text-center">Use Code</p>
                      <p className="text-lg font-mono font-black text-gray-900">{banner.code}</p>
                    </div>

                    <button className="flex items-center gap-2 bg-[#E91C27] text-white px-6 py-4 rounded-2xl font-bold hover:shadow-[0_10px_20px_rgba(233,28,39,0.3)] transition-all active:scale-95 group">
                      Claim Now
                      <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Image Section */}
            <div className="hidden md:flex w-1/2 relative bg-[#FAC9C9]/10 items-center justify-center overflow-hidden">
               {/* Animated Background Shape */}
              <div className="absolute w-64 h-64 bg-[#E91C27]/5 rounded-full animate-pulse"></div>
              
              {banners.map((banner, index) => (
                <img
                  key={banner.id}
                  src={banner.image}
                  alt="promo"
                  className={`absolute w-[75%] aspect-square object-cover rounded-[2.5rem] shadow-2xl border-8 border-white transition-all duration-1000 ease-out ${
                    index === current ? 'opacity-100 scale-100 rotate-0' : 'opacity-0 scale-90 rotate-6'
                  }`}
                />
              ))}

              {/* Delivery Speed Badge */}
              <div className="absolute bottom-10 right-10 bg-white p-3 rounded-2xl shadow-xl flex items-center gap-3 z-20 border border-[#FAC9C9]">
                <div className="h-10 w-10 bg-[#E91C27] rounded-xl flex items-center justify-center text-white shadow-lg">
                  <Zap fill="currentColor" size={18} />
                </div>
                <div>
                  <p className="text-[9px] text-gray-400 font-black uppercase leading-none">Flash</p>
                  <p className="text-gray-900 font-black text-xs">DELIVERY</p>
                </div>
              </div>
            </div>
          </div>

          {/* Pagination Indicators */}
          <div className="absolute bottom-6 left-1/2 md:left-auto md:right-10 -translate-x-1/2 md:translate-x-0 flex md:flex-col gap-2 z-30">
            {banners.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`transition-all duration-500 rounded-full ${
                  i === current ? 'w-8 md:w-2 md:h-8 bg-[#E91C27]' : 'w-2 h-2 bg-[#FAC9C9] hover:bg-[#E91C27]/50'
                }`}
              />
            ))}
          </div>
        </div>

        {/* --- Feature Grid --- */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mt-16">
          {[
            { icon: <Zap size={20} />, label: "Express", sub: "15-30 Mins" },
            { icon: <ShieldCheck size={20} />, label: "Safety", sub: "Verified" },
            { icon: <Star size={20} />, label: "Quality", sub: "Top Rated" },
            { icon: <Clock size={20} />, label: "Support", sub: "24/7 Live" },
          ].map((item, i) => (
            <div key={i} className="bg-white p-6 rounded-3xl border border-[#FAC9C9]/40 flex items-center gap-4 hover:border-[#E91C27]/30 hover:shadow-xl transition-all group">
              <div className="w-12 h-12 rounded-2xl bg-[#FAC9C9]/30 text-[#E91C27] flex items-center justify-center group-hover:bg-[#E91C27] group-hover:text-white transition-all duration-300">
                {item.icon}
              </div>
              <div>
                <p className="font-black text-gray-900 text-sm leading-none">{item.label}</p>
                <p className="text-[10px] text-gray-400 font-bold uppercase mt-1">{item.sub}</p>
              </div>
            </div>
          ))}
        </div>

      </div>

      <style jsx>{`
        @keyframes slideLine {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(500%); }
        }
      `}</style>
    </section>
  );
};

export default BannerSection;