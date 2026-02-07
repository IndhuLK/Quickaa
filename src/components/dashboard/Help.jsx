import React, { useState } from "react";
import { useCollection } from "../../hooks/useCollection";
import {
  Search,
  MessageCircle,
  Phone,
  Mail,
  ChevronRight,
  ShoppingBag,
  Wallet,
  User,
  Truck
} from "lucide-react";

const Help = () => {
  const [searchQuery, setSearchQuery] = useState("");

  // Fetch from Firestore
  const { documents: fetchedCategories } = useCollection('help_categories');
  const { documents: fetchedFaqs } = useCollection('faqs');

  // Icon Mapping
  const iconMap = {
    ShoppingBag: <ShoppingBag className="text-rose-500" />,
    Wallet: <Wallet className="text-rose-500" />,
    User: <User className="text-rose-500" />,
    Truck: <Truck className="text-rose-500" />,
    MessageCircle: <MessageCircle className="text-rose-500" />,
    Phone: <Phone className="text-rose-500" />,
    Mail: <Mail className="text-rose-500" />
  };

  const defaultCategories = [
    { id: 1, title: "Order Issues", icon: "ShoppingBag", desc: "Track, cancel or change orders" },
    { id: 2, title: "Payments", icon: "Wallet", desc: "Refunds and payment failures" },
    { id: 3, title: "Account", icon: "User", desc: "Manage profile and security" },
    { id: 4, title: "Delivery", icon: "Truck", desc: "Partner and timing queries" },
  ];

  const defaultFaqs = [
    { q: "How do I track my Quickaa order?", a: "Go to 'Live Orders' in your dashboard and click on the specific Order ID." },
    { q: "What is the refund timeline?", a: "Refunds usually take 5-7 business days to reflect in your original payment method." },
    { q: "How to contact the delivery partner?", a: "Partner details are visible in the 'Order Details' page once assigned." },
  ];

  // Merge/Use Data
  const categories = fetchedCategories && fetchedCategories.length > 0 ? fetchedCategories : defaultCategories;
  const faqs = fetchedFaqs && fetchedFaqs.length > 0 ? fetchedFaqs : defaultFaqs;

  return (
    <div className="p-4 md:p-8 bg-slate-50 min-h-screen">
      {/* Search Header */}
      <div className="bg-rose-500 rounded-[2.5rem] p-10 text-white mb-10 shadow-lg shadow-rose-200 text-center">
        <h2 className="text-3xl font-black mb-4">How can we help you, Admin?</h2>
        <div className="max-w-xl mx-auto relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-rose-500" size={20} />
          <input
            type="text"
            placeholder="Search for issues (e.g. refund, tracking)..."
            className="w-full py-4 pl-12 pr-4 rounded-2xl text-gray-800 outline-none shadow-sm"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {/* Left: Categories */}
        <div className="lg:col-span-2 space-y-6">
          <h3 className="text-xl font-bold text-gray-800 ml-2">Quick Support Categories</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {categories.map((cat) => (
              <div key={cat.id} className="bg-white p-6 rounded-[2rem] border border-rose-100 hover:shadow-md transition-all cursor-pointer group flex items-center gap-5">
                <div className="w-14 h-14 bg-rose-50 rounded-2xl flex items-center justify-center group-hover:bg-rose-500 group-hover:text-white transition-colors">
                  {typeof cat.icon === 'string' ? (iconMap[cat.icon] || <MessageCircle />) : cat.icon}
                </div>
                <div>
                  <h4 className="font-bold text-gray-800">{cat.title}</h4>
                  <p className="text-xs text-gray-400 font-medium">{cat.desc}</p>
                </div>
                <ChevronRight className="ml-auto text-gray-300" size={18} />
              </div>
            ))}
          </div>

          {/* FAQs */}
          <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm mt-8">
            <h3 className="text-xl font-bold text-gray-800 mb-6">Frequently Asked Questions</h3>
            <div className="space-y-4">
              {faqs.map((faq, i) => (
                <details key={i} className="group border-b border-gray-50 pb-4 outline-none">
                  <summary className="list-none flex justify-between items-center cursor-pointer font-bold text-gray-700">
                    {faq.q}
                    <span className="group-open:rotate-180 transition-transform text-rose-500">+</span>
                  </summary>
                  <p className="mt-3 text-sm text-gray-500 font-medium leading-relaxed">
                    {faq.a}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Contact Cards */}
        <div className="space-y-6">
          <div className="bg-white p-8 rounded-[2.5rem] border border-rose-100 shadow-sm text-center">
            <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <MessageCircle size={30} />
            </div>
            <h3 className="font-bold text-gray-800 mb-2">Live Chat</h3>
            <p className="text-xs text-gray-400 font-medium mb-6">Average response time: 2 mins</p>
            <button className="w-full bg-emerald-500 text-white py-3 rounded-xl font-bold hover:bg-emerald-600 transition-colors shadow-md shadow-emerald-100">
              Start Chat
            </button>
          </div>

          <div className="bg-white p-8 rounded-[2.5rem] border border-gray-100 shadow-sm">
            <h3 className="font-bold text-gray-800 mb-6 flex items-center gap-2">
              <Phone size={18} className="text-rose-500" /> Other Ways to Connect
            </h3>
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-rose-50 rounded-xl text-rose-500"><Mail size={18} /></div>
                <div>
                  <p className="text-[10px] font-black text-gray-300 uppercase">Email Us</p>
                  <p className="text-sm font-bold text-gray-700">support@quickaa.com</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="p-3 bg-rose-50 rounded-xl text-rose-500"><Phone size={18} /></div>
                <div>
                  <p className="text-[10px] font-black text-gray-300 uppercase">Call Support</p>
                  <p className="text-sm font-bold text-gray-700">+91 98765 43210</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Help;