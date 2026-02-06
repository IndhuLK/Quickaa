import React from 'react';
import { Mail, Phone, MapPin, Clock, MessageSquare } from 'lucide-react';

const ContactPage = () => {
  const contactDetails = [
    {
      icon: <Phone className="text-[#e61e26]" size={24} />,
      title: "Call Us",
      detail: "+1 (555) 000-QUICK",
      subDetail: "Mon-Sat from 9am to 8pm"
    },
    {
      icon: <Mail className="text-[#e61e26]" size={24} />,
      title: "Email Support",
      detail: "support@quickaa.com",
      subDetail: "Online support 24/7"
    },
    {
      icon: <MapPin className="text-[#e61e26]" size={24} />,
      title: "Headquarters",
      detail: "123 Delivery Lane",
      subDetail: "Tech City, TC 54321"
    }
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <div className="bg-[#fdefef] py-16 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl font-black text-black mb-4">
            How can we <span className="text-[#e61e26]">help?</span>
          </h1>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">
            Have a question about your delivery? Our team is ready to help you 24/7.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Left Side: Contact Info */}
          <div>
            <h2 className="text-2xl font-bold text-black mb-8">Get in touch</h2>
            <div className="space-y-8">
              {contactDetails.map((item, index) => (
                <div key={index} className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-[#fdefef] rounded-2xl flex items-center justify-center">
                    {item.icon}
                  </div>
                  <div>
                    <h3 className="font-bold text-black">{item.title}</h3>
                    <p className="text-gray-900 font-medium">{item.detail}</p>
                    <p className="text-sm text-gray-500">{item.subDetail}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Live Chat Prompt */}
            <div className="mt-12 p-6 bg-black rounded-3xl text-white flex items-center justify-between">
              <div>
                <h3 className="font-bold text-lg">Need instant help?</h3>
                <p className="text-gray-400 text-sm">Chat with our support bot.</p>
              </div>
              <button className="bg-[#e61e26] p-3 rounded-2xl hover:bg-white hover:text-[#e61e26] transition-colors">
                <MessageSquare size={24} />
              </button>
            </div>
          </div>

          {/* Right Side: Contact Form */}
          <div className="bg-white border border-gray-100 shadow-2xl shadow-gray-200/50 rounded-3xl p-8">
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-bold text-black mb-2 uppercase tracking-wide">Name</label>
                  <input 
                    type="text" 
                    placeholder="John Doe"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#e61e26] focus:ring-2 focus:ring-[#fdefef] outline-none transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-black mb-2 uppercase tracking-wide">Order ID</label>
                  <input 
                    type="text" 
                    placeholder="#QK-9928"
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#e61e26] focus:ring-2 focus:ring-[#fdefef] outline-none transition-all"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-black mb-2 uppercase tracking-wide">Email</label>
                <input 
                  type="email" 
                  placeholder="john@example.com"
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#e61e26] focus:ring-2 focus:ring-[#fdefef] outline-none transition-all"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-black mb-2 uppercase tracking-wide">Subject</label>
                <select className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#e61e26] focus:ring-2 focus:ring-[#fdefef] outline-none transition-all appearance-none">
                  <option>Delivery Delay</option>
                  <option>Refund Request</option>
                  <option>Account Issues</option>
                  <option>Other</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-bold text-black mb-2 uppercase tracking-wide">Message</label>
                <textarea 
                  rows="4" 
                  placeholder="Tell us more about your issue..."
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#e61e26] focus:ring-2 focus:ring-[#fdefef] outline-none transition-all"
                ></textarea>
              </div>

              <button className="w-full bg-[#e61e26] text-white font-black py-4 rounded-2xl shadow-lg shadow-[#e61e26]/30 hover:bg-black transition-all transform active:scale-95">
                SEND MESSAGE
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;