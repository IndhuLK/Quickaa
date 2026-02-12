import React from 'react';
import { Search, ShoppingBag, Smartphone, Truck, Sparkles, Star, ArrowRight } from 'lucide-react';

const steps = [
  {
    id: "01",
    title: "Download App",
    desc: "Get the Quickaa app from Play Store or App Store.",
    icon: <Smartphone size={24} />,
  },
  {
    id: "02",
    title: "Find & Select",
    desc: "Browse through our wide variety of categories.",
    icon: <Search size={24} />,
  },
  {
    id: "03",
    title: "Place Order",
    desc: "Add your favorites to cart and pay securely.",
    icon: <ShoppingBag size={24} />,
  },
  {
    id: "04",
    title: "Fast Delivery",
    desc: "Sit back while we deliver it in 15-20 mins.",
    icon: <Truck size={24} />,
  }
];

const HowWorks = () => {
  return (
    <section className="py-16 bg-white relative overflow-hidden">
      
      {/* --- Background Design (Retained) --- */}
      <div className="absolute -top-10 -right-10 w-[400px] h-[400px] bg-[#FAC9C9]/30 rounded-full blur-[100px] animate-pulse"></div>
      
      <div className="absolute top-10 left-10 text-[#FAC9C9] animate-bounce delay-100 opacity-60">
        <Star size={30} fill="currentColor" />
      </div>
      <div className="absolute bottom-10 right-10 text-[#E91C27] animate-pulse opacity-20">
        <Star size={45} fill="currentColor" />
      </div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        
        {/* Header Section - Adjusted for Medium size */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-5 py-1.5 rounded-xl bg-[#FAC9C9]/30 border border-[#FAC9C9] mb-4 shadow-sm">
            <Sparkles className="text-[#E91C27]" size={14} />
            <span className="text-[#E91C27] font-black text-[10px] uppercase tracking-widest">How it Works</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-black text-gray-900 tracking-tight mb-4 leading-tight">
            Your Delivery in <span className="text-[#E91C27] italic">4 Simple Steps</span>
          </h2>
          <p className="text-gray-500 font-bold text-sm max-w-xl mx-auto leading-relaxed">
            We've simplified the process to make your life easier. Just tap, choose, and relax.
          </p>
        </div>

        {/* Steps Grid - Scaled to Medium */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          
          {/* Connecting Curved Path (Scaled down) */}
          <div className="hidden lg:block absolute top-1/2 left-0 w-full h-16 -translate-y-16 opacity-10 pointer-events-none">
             <svg width="100%" height="100%" viewBox="0 0 1000 100" preserveAspectRatio="none">
               <path d="M0,50 Q250,0 500,50 T1000,50" fill="none" stroke="#E91C27" strokeWidth="4" strokeDasharray="10,10" />
             </svg>
          </div>

          {steps.map((step, index) => (
            <div key={step.id} className="relative group">
              {/* Large Background ID - Adjusted size */}
              <span className="absolute -top-6 left-1/2 -translate-x-1/2 text-7xl font-black text-[#FAC9C9]/20 group-hover:text-[#E91C27]/10 transition-colors duration-500 select-none">
                {step.id}
              </span>

              {/* Card Container - Compact Padding */}
              <div className="relative h-full bg-white/60 backdrop-blur-md p-7 rounded-[2.5rem] border border-[#FAC9C9]/50 shadow-lg shadow-[#FAC9C9]/10 transition-all duration-500 group-hover:-translate-y-3 group-hover:border-[#E91C27]/30 flex flex-col items-center text-center z-10 overflow-hidden">
                
                <div className="absolute -top-10 -right-10 w-24 h-24 bg-[#FAC9C9]/20 rounded-full group-hover:scale-150 transition-transform duration-700"></div>

                {/* Icon Container - Scaled down */}
                <div className="relative mb-8">
                  <div className="w-16 h-16 rounded-2xl bg-white shadow-xl flex items-center justify-center text-[#E91C27] transform transition-all duration-700 group-hover:rotate-[15deg] group-hover:scale-110 border border-[#FAC9C9]/50">
                    {step.icon}
                  </div>
                  <div className="absolute inset-0 w-16 h-16 bg-[#E91C27]/10 rounded-2xl animate-ping opacity-0 group-hover:opacity-100"></div>
                </div>

                <h3 className="text-xl font-black text-gray-900 mb-3 group-hover:text-[#E91C27] transition-colors">
                  {step.title}
                </h3>
                
                <p className="text-gray-500 text-xs leading-relaxed font-bold px-2">
                  {step.desc}
                </p>

                {/* Bottom Status Dots */}
                <div className="mt-6 flex gap-1">
                  {[...Array(4)].map((_, i) => (
                    <div key={i} className={`h-1 w-2.5 rounded-full ${index >= i ? 'bg-[#E91C27]' : 'bg-gray-100'}`}></div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Action Button Section - Compact */}
        <div className="mt-16 flex flex-col items-center">
          <button className="group relative bg-[#E91C27] text-white px-10 py-4 rounded-[1.5rem] font-black text-base flex items-center gap-3 transition-all hover:px-11 shadow-[0_15px_30px_rgba(233,28,39,0.25)] active:scale-95 overflow-hidden">
             <span className="relative z-10">Start Your First Order</span>
             <div className="w-6 h-6 bg-white/20 rounded-full flex items-center justify-center relative z-10">
                <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
             </div>
             <div className="absolute inset-0 bg-white/10 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
          </button>

          <div className="mt-8 flex items-center gap-3">
             <div className="flex -space-x-2">
                {[1,2,3].map(i => (
                  <div key={i} className="w-8 h-8 rounded-full bg-[#FAC9C9] border-2 border-white flex items-center justify-center text-[8px] font-black text-[#E91C27]">Q</div>
                ))}
             </div>
             <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">
               Joined by <span className="text-gray-900">10,000+</span> daily users
             </p>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-15px) rotate(5deg); }
        }
        .animate-float {
          animation: float 6s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
};

export default HowWorks;