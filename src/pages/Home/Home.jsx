import React from "react";
import { useNavigate } from "react-router-dom";
import { ShoppingBag, MapPin, Navigation, Clock, ShieldCheck, ArrowRight, Zap } from "lucide-react";

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white">
      {/* --- HERO SECTION --- */}
      <section className="relative pt-32 pb-20 px-6 overflow-hidden">
        {/* Decorative Background Elements using #fac9c9 */}
        <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/4 w-[600px] h-[600px] bg-[#fac9c9]/30 rounded-full blur-3xl z-0" />
        
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center relative z-10">
          <div>
            <div className="inline-flex items-center gap-2 bg-[#fac9c9] px-4 py-2 rounded-full text-[#e22e32] text-sm font-black mb-6">
              <Zap size={16} fill="#e22e32" />
              <span className="uppercase tracking-wider">Lightning Fast Delivery</span>
            </div>
            
            <h1 className="text-6xl md:text-7xl font-black text-black leading-[1.1] mb-6">
              Hungry? Get it <br />
              <span className="text-[#e22e32]">Quickaa.</span>
            </h1>
            
            <p className="text-xl text-gray-600 mb-8 max-w-lg leading-relaxed font-medium">
              The fastest delivery in the city. Food, groceries, and essentials delivered in a blink using our signature speed.
            </p>

            {/* Location Bar with #e22e32 accents */}
            <div className="flex flex-col sm:flex-row gap-3 p-2 bg-white border-2 border-[#fac9c9] shadow-[0_20px_40px_rgba(226,46,50,0.1)] rounded-[2rem] max-w-xl">
              <div className="flex-1 flex items-center gap-3 px-4 py-3">
                <MapPin className="text-[#e22e32]" size={24} />
                <input 
                  type="text" 
                  placeholder="Enter delivery address..." 
                  className="w-full outline-none text-black font-bold placeholder:text-gray-400"
                />
              </div>
              <button className="bg-[#e22e32] hover:bg-black text-white px-8 py-4 rounded-[1.5rem] font-black transition-all flex items-center justify-center gap-2 group shadow-lg shadow-[#e22e32]/30">
                FIND FOOD
                <Navigation size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>

          {/* Hero Image Section */}
          <div className="relative">
            <div className="relative z-10 rounded-[3rem] overflow-hidden border-[12px] border-[#fac9c9] shadow-2xl bg-black">
              <img 
                src="https://images.unsplash.com/photo-1619194472461-a4197652705d?auto=format&fit=crop&q=80&w=800" 
                alt="Delivery" 
                className="w-full h-auto opacity-90 object-cover"
              />
            </div>
            
            {/* Floating Red Badge */}
            <div className="absolute -top-6 -right-6 bg-black text-white p-6 rounded-3xl shadow-2xl z-20 rotate-12 border-2 border-[#e22e32]">
              <p className="text-3xl font-black text-[#e22e32]">10</p>
              <p className="text-xs font-bold uppercase tracking-widest">Minutes</p>
            </div>
          </div>
        </div>
      </section>

      {/* --- FEATURES SECTION --- */}
      <section className="py-24 bg-black">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div>
              <h2 className="text-5xl font-black text-white mb-4">Why <span className="text-[#e22e32]">Quickaa?</span></h2>
              <p className="text-gray-400 font-medium">We’ve redefined what "Fast" means.</p>
            </div>
            <div className="h-1 w-32 bg-[#e22e32] hidden md:block mb-4"></div>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="bg-[#111] p-10 rounded-[2.5rem] border border-white/5 hover:border-[#e22e32]/50 transition-all group">
              <div className="w-16 h-16 bg-[#e22e32] text-white rounded-2xl flex items-center justify-center mb-6 shadow-[0_0_20px_rgba(226,46,50,0.4)]">
                <Clock size={32} />
              </div>
              <h3 className="text-2xl font-black text-white mb-4 italic">INSTANT SPEED</h3>
              <p className="text-gray-400 leading-relaxed font-medium">
                Our hyper-local points ensure your order is picked up and delivered before your coffee gets cold.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-[#111] p-10 rounded-[2.5rem] border border-white/5 hover:border-[#e22e32]/50 transition-all group">
              <div className="w-16 h-16 bg-[#fac9c9] text-[#e22e32] rounded-2xl flex items-center justify-center mb-6">
                <ShieldCheck size={32} />
              </div>
              <h3 className="text-2xl font-black text-white mb-4 italic">SECURE PAY</h3>
              <p className="text-gray-400 leading-relaxed font-medium">
                Every transaction is encrypted. We ensure your money and your data are always 100% safe.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-[#111] p-10 rounded-[2.5rem] border border-white/5 hover:border-[#e22e32]/50 transition-all group">
              <div className="w-16 h-16 bg-white text-black rounded-2xl flex items-center justify-center mb-6">
                <ShoppingBag size={32} />
              </div>
              <h3 className="text-2xl font-black text-white mb-4 italic">FRESH PICK</h3>
              <p className="text-gray-400 leading-relaxed font-medium">
                We partner only with top-rated vendors to make sure you get premium quality every single time.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* --- UNIQUE CALL TO ACTION --- */}
      <section className="py-20 px-6">
        <div className="max-w-6xl mx-auto bg-[#fac9c9] rounded-[4rem] p-12 md:p-20 relative overflow-hidden flex flex-col items-center text-center">
          <div className="absolute -top-20 -left-20 w-64 h-64 bg-[#e22e32]/10 rounded-full blur-3xl"></div>
          
          <h2 className="text-5xl md:text-6xl font-black text-black mb-8">
            Don't Wait. <br /><span className="text-[#e22e32]">Get Quickaa.</span>
          </h2>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <button 
              onClick={() => navigate("/register")}
              className="bg-black text-white px-12 py-5 rounded-2xl font-black text-xl hover:bg-[#e22e32] transition-all shadow-2xl flex items-center gap-3 active:scale-95"
            >
              REGISTER NOW <ArrowRight size={24} />
            </button>
          </div>
          
          <p className="mt-8 text-black font-bold opacity-60 uppercase tracking-widest text-xs">
            Available on iOS and Android
          </p>
        </div>
      </section>
    </div>
  );
};

export default Home;