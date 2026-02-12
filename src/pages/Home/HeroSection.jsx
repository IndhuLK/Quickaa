import React from 'react';
import { Play } from 'lucide-react';
import hero from "../../assets/images/hero2.png";
import bgWave from "../../assets/images/wave1.png"; 

const HeroSection = () => {
  return (
    <section className="relative min-h-[80vh] w-full overflow-hidden flex items-center pt-24 pb-12 bg-[#FDFBFB]">
      
      {/* --- Advanced Background Layers (Attractive Glow) --- */}
      {/* 1. Subtle Radial Glow */}
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_20%_30%,_rgba(233,28,39,0.03)_0%,_transparent_50%)]" />
      
      {/* 2. Main Red Wave Image (Right Side) */}
      <div 
        className="absolute right-0 top-0 w-full lg:w-[60%] h-full pointer-events-none z-0"
        style={{
          backgroundImage: `url(${bgWave})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center right',
          backgroundRepeat: 'no-repeat',
        }}
      />

      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
        
        {/* --- Left Content Area --- */}
        <div className="flex flex-col gap-8 text-left">
          
          

          <div className="space-y-4">
            <h1 className="text-2xl md:text-5xl font-black text-gray-900 leading-[1.05] tracking-tight">
              Everything <span className="text-[#E91C27]">You Need.</span><br />
              Delivered in Minutes.
            </h1>
            
            <p className="text-lg md:text-xl text-gray-600 max-w-lg leading-relaxed font-medium">
              From groceries to medicines, food to parcels — <br />
              <span className="text-gray-900 font-bold">Quickaa</span> delivers it all with speed and reliability.
            </p>
          </div>

          {/* Download Button Section (Image Style) */}
          <div className="flex items-center pt-4">
            <button className="flex items-center gap-4 bg-gradient-to-r from-[#E91C27] to-[#FF5C5C] text-white px-8 py-4 rounded-full font-bold text-lg hover:shadow-[0_15px_30px_rgba(233,28,39,0.4)] transition-all hover:scale-105 active:scale-95 group relative overflow-hidden">
               {/* Shine Effect */}
               <div className="absolute top-0 -left-[100%] w-[50%] h-full bg-white/20 skew-x-[-30deg] group-hover:left-[120%] transition-all duration-700" />
               
               <div className="bg-white rounded-full p-1.5 shadow-md">
                  <Play size={16} className="text-[#E91C27] fill-[#E91C27]" />
               </div>
               Download on Play Store
            </button>
          </div>
        </div>

        {/* --- Right Visual Area (The Mockup) --- */}
        <div className="relative flex justify-center lg:justify-end">
          
          {/* Extra Floating Elements (Matching your image) */}
          <div className="relative w-full max-w-[900px] lg:scale-110 xl:scale-125 z-20 
          transition-transform duration-700 animate-float">
            <img 
              src={hero} 
              alt="Quickaa App Mockup" 
              className="w-full h-auto drop-shadow-[0_50px_60px_rgba(0,0,0,0.12)]"
            />
          </div>
          
          {/* Subtle Red Dots (Matching your image texture) */}
          <div className="absolute top-1/4 right-10 w-2 h-2 bg-[#E91C27] rounded-full opacity-30 animate-pulse" />
          <div className="absolute bottom-1/4 right-20 w-3 h-3 bg-[#E91C27] rounded-full opacity-20" />
        </div>

      </div>

      {/* Explore Indicator (Matching your image_998ff4.jpg) */}
      <div className="absolute bottom-12 right-12 hidden md:flex flex-col items-center gap-4">
        <span className="text-[10px] font-black uppercase tracking-[0.5em] vertical-text text-gray-400">Explore</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-gray-400 to-transparent"></div>
      </div>

      <style dangerouslySetInnerHTML={{
        __html: `
        .vertical-text {
          writing-mode: vertical-rl;
          transform: rotate(180deg);
        }
        @keyframes float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-20px); }
        }
        .animate-float { animation: float 5s ease-in-out infinite; }
      `}} />
    </section>
  );
};

export default HeroSection;