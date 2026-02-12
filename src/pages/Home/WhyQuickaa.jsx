import React from 'react';
import { Zap, ShoppingBag, MapPin, ShieldCheck } from 'lucide-react';

const features = [
  {
    id: 1,
    title: "Super Fast Delivery",
    desc: "Get your order delivered to your doorstep in minutes, not hours.",
    icon: <Zap size={48} />,
    color: "text-amber-500",
    bg: "bg-amber-50",
    border: "group-hover:border-amber-200"
  },
  {
    id: 2,
    title: "No Minimum Order",
    desc: "Order a single packet of chips or your monthly groceries. No restrictions.",
    icon: <ShoppingBag size={48} />,
    color: "text-[#e61e26]",
    bg: "bg-red-50",
    border: "group-hover:border-red-200"
  },
  {
    id: 3,
    title: "Live Order Tracking",
    desc: "Know exactly where your order is at every step of the way.",
    icon: <MapPin size={48} />,
    color: "text-blue-500",
    bg: "bg-blue-50",
    border: "group-hover:border-blue-200"
  },
  {
    id: 4,
    title: "Safe & Secure",
    desc: "Your safety is our priority. Contactless delivery and sanitized packs.",
    icon: <ShieldCheck size={48} />,
    color: "text-green-600",
    bg: "bg-green-50",
    border: "group-hover:border-green-200"
  }
];

const WhyQuickaa = () => {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-[#e61e26] font-bold tracking-widest uppercase text-sm">Why Quickaa?</span>
          <h2 className="text-4xl md:text-5xl font-black text-gray-900 mt-2 mb-6 tracking-tight">
            We deliver more than just <span className="text-[#e61e26] underline decoration-4 decoration-yellow-400">food.</span>
          </h2>
          <p className="text-lg text-gray-500">
            Experience the new standard of delivery. Fast, reliable, and designed for your convenience.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature) => (
            <div
              key={feature.id}
              className={`group p-8 rounded-[2.5rem] border border-gray-100 bg-white hover:shadow-[0_20px_40px_-5px_rgba(0,0,0,0.1)] transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] hover:-translate-y-2 ${feature.border}`}
            >
              <div className={`h-20 w-20 rounded-2xl ${feature.bg} ${feature.color} flex items-center justify-center mb-8 transition-transform group-hover:scale-110 group-hover:rotate-3`}>
                {feature.icon}
              </div>
              <h3 className="text-xl font-black text-gray-900 mb-3 group-hover:text-[#e61e26] transition-colors">
                {feature.title}
              </h3>
              <p className="text-gray-500 font-medium leading-relaxed">
                {feature.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default WhyQuickaa;