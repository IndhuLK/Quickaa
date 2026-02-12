import React, { useRef } from 'react';
import { Pizza, Pill, Coffee, Drumstick, Apple, ChevronRight, Cake, ChevronLeft } from 'lucide-react';
import biriyani from "../../assets/images/biriyani.jpg"
import meats from "../../assets/images/meats.jpg"

const categories = [
  { id: 1, name: 'Biryani', items: '240+ Places', icon: <Pizza />, img: biriyani },
  { id: 2, name: 'Groceries', items: 'Fresh Farm', icon: <Apple />, img: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=400' },
  { id: 3, name: 'Medicines', items: '24/7 Pharma', icon: <Pill />, img: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?auto=format&fit=crop&q=80&w=400' },
  { id: 4, name: 'Meats', items: 'Fresh Cuts', icon: <Drumstick />, img: meats },
  { id: 5, name: 'Coffee', items: 'Hot Brews', icon: <Coffee />, img: 'https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&q=80&w=400' },
  { id: 6, name: 'Desserts', items: 'Sweet Treats', icon: <Cake />, img: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&q=80&w=400' },
];

const CategoriesSection = () => {
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    if (scrollRef.current) {
      const { current } = scrollRef;
      const scrollAmount = direction === 'left' ? -350 : 350;
      current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  return (
    <section className="py-20 bg-white relative overflow-hidden">
      
      {/* --- Background Decorations --- */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[#FAC9C9]/30 rounded-full blur-[100px] -mr-40 -mt-40"></div>
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#E91C27]/5 rounded-full blur-[80px] -ml-20 -mb-20"></div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        
        {/* --- Header Section --- */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="relative">
            <div className="absolute -left-4 top-0 w-1 h-12 bg-[#E91C27] rounded-full"></div>
            <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight leading-none">
              What's on your <span className="text-[#E91C27]">Mind?</span>
            </h2>
            <p className="text-gray-500 text-lg mt-3 font-medium flex items-center gap-2">
              <span className="w-8 h-[2px] bg-[#FAC9C9]"></span>
              Discover the best categories near you
            </p>
          </div>

          <div className="flex gap-4">
            <button 
              onClick={() => scroll('left')} 
              className="group w-12 h-12 flex items-center justify-center rounded-2xl bg-white border border-[#FAC9C9] text-[#E91C27] hover:bg-[#E91C27] hover:text-white transition-all duration-300 shadow-sm active:scale-90"
            >
              <ChevronLeft size={24} />
            </button>
            <button 
              onClick={() => scroll('right')} 
              className="group w-12 h-12 flex items-center justify-center rounded-2xl bg-white border border-[#FAC9C9] text-[#E91C27] hover:bg-[#E91C27] hover:text-white transition-all duration-300 shadow-sm active:scale-90"
            >
              <ChevronRight size={24} />
            </button>
          </div>
        </div>

        {/* --- Categories Scrollable Container --- */}
        <div
          ref={scrollRef}
          className="flex gap-6 md:gap-10 overflow-x-auto pb-10 hide-scrollbar snap-x"
        >
          {categories.map((cat) => (
            <div
              key={cat.id}
              className="flex flex-col items-center group cursor-pointer snap-start min-w-[160px] md:min-w-[190px]"
            >
              {/* Image Circle with Red Border Ring */}
              <div className="relative p-2 rounded-full border-2 border-dashed border-[#FAC9C9] group-hover:border-[#E91C27] transition-all duration-500">
                <div className="relative w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden shadow-xl transition-all duration-500 group-hover:-rotate-3 group-hover:scale-105">
                  <img
                    src={cat.img}
                    alt={cat.name}
                    className="w-full h-full object-cover"
                  />
                  
                  {/* Glassmorphism Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#E91C27]/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end justify-center pb-4">
                    <span className="text-white text-xs font-bold tracking-widest uppercase">Quickaa</span>
                  </div>
                </div>

                {/* Floating Icon Badge */}
                <div className="absolute -top-1 -right-1 w-12 h-12 bg-white rounded-2xl flex items-center justify-center shadow-lg border border-[#FAC9C9] transform group-hover:rotate-12 transition-all duration-500">
                   {React.cloneElement(cat.icon, { size: 22, className: "text-[#E91C27]" })}
                </div>
              </div>

              {/* Title Card */}
              <div className="mt-6 text-center">
                <div className="bg-[#FAC9C9]/20 group-hover:bg-[#E91C27] px-4 py-1 rounded-full transition-all duration-300 mb-2">
                  <h3 className="text-sm md:text-base font-black text-[#E91C27] group-hover:text-white transition-colors">
                    {cat.name}
                  </h3>
                </div>
                <div className="flex items-center justify-center gap-1 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-2 group-hover:translate-y-0">
                   <p className="text-[10px] font-bold text-gray-500 uppercase tracking-widest">
                    {cat.items}
                  </p>
                  <ChevronRight size={10} className="text-[#E91C27]" />
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* --- Custom CSS for Smoothness --- */}
      <style dangerouslySetInnerHTML={{
        __html: `
        .hide-scrollbar::-webkit-scrollbar { display: none; }
        .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        .hide-scrollbar { scroll-behavior: smooth; }
      `}} />
    </section>
  );
};

export default CategoriesSection;