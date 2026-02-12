import React from 'react';
import { Truck, ShieldCheck, Clock, BadgePercent } from 'lucide-react';

const features = [
  {
    icon: <Clock className="text-white" size={28} />,
    title: "15-Min Delivery",
    desc: "Speed is in our name. We deliver faster than your cravings change.",
    color: "bg-red-500"
  },
  {
    icon: <ShieldCheck className="text-white" size={28} />,
    title: "Best Quality",
    desc: "Handpicked fresh groceries and top-rated restaurant meals only.",
    color: "bg-blue-500"
  },
  {
    icon: <Truck className="text-white" size={28} />,
    title: "Live Tracking",
    desc: "Know exactly where your order is with real-time GPS tracking.",
    color: "bg-orange-500"
  },
  {
    icon: <BadgePercent className="text-white" size={28} />,
    title: "Honest Pricing",
    desc: "No hidden charges. Get the best deals and discounts every day.",
    color: "bg-green-500"
  }
];

const AboutSection = () => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          {/* Left: Text Content */}
          <div>
            <h4 className="text-[#E31E24] font-bold tracking-widest uppercase mb-3">About Quickaa</h4>
            <h2 className="text-4xl md:text-5xl font-black text-gray-900 mb-6 leading-tight">
              We're redefining the <br />
              <span className="text-[#E31E24]">Speed of Living</span>
            </h2>
            <p className="text-gray-600 text-lg mb-8 leading-relaxed">
              Quickaa started with a simple idea: Everything you need should be available at your doorstep in minutes. Whether it's a late-night snack, fresh veggies for lunch, or urgent medicine, we've got you covered.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {features.map((item, idx) => (
                <div key={idx} className="flex gap-4 group cursor-default">
                  <div className={`flex-shrink-0 h-14 w-14 rounded-2xl ${item.color} flex items-center justify-center shadow-lg transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-110 group-hover:rotate-3`}>
                    {item.icon}
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-gray-900 mb-1 group-hover:text-[#E31E24] transition-colors duration-300">{item.title}</h3>
                    <p className="text-sm text-gray-500 leading-relaxed">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Visual Content */}
          <div className="relative">
            <div className="rounded-[2rem] overflow-hidden shadow-2xl rotate-2 hover:rotate-0 transition-transform duration-500">
              <img
                src="https://images.unsplash.com/photo-1580915411954-282cb1b0d780?auto=format&fit=crop&q=80&w=800"
                alt="Delivery Service"
              />
            </div>
            {/* Experience Card */}
            <div className="absolute -bottom-10 -left-10 bg-white p-6 rounded-2xl shadow-xl hidden md:block">
              <p className="text-4xl font-black text-[#E31E24]">5+</p>
              <p className="text-gray-500 font-bold uppercase text-xs tracking-widest">Cities Covered</p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default AboutSection;