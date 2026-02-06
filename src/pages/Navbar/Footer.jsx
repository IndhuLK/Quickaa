import React from 'react';
import { Facebook, Twitter, Instagram, Linkedin, Send, Phone, Mail } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-100">
      {/* Newsletter Section */}
      <div className="bg-[#fdefef] py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <h3 className="text-2xl font-black text-black">Get the best offers!</h3>
            <p className="text-gray-600">Subscribe to our newsletter for exclusive weekly discounts.</p>
          </div>
          <div className="flex w-full max-w-md gap-2">
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="flex-1 px-4 py-3 rounded-xl border-none focus:ring-2 focus:ring-[#e61e26] outline-none shadow-sm"
            />
            <button className="bg-[#e61e26] text-white p-3 rounded-xl hover:bg-black transition-all shadow-md">
              <Send size={20} />
            </button>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          
          {/* Brand Column */}
          <div className="space-y-6">
            <div className="text-2xl font-black tracking-tighter">
              QUICK<span className="text-[#e61e26]">AA</span>
            </div>
            <p className="text-gray-500 leading-relaxed">
              Fastest delivery in town. We bring your favorite products right to your doorstep with speed and care.
            </p>
            <div className="flex gap-4">
              {[Facebook, Twitter, Instagram, Linkedin].map((Icon, i) => (
                <a key={i} href="#" className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center text-gray-400 hover:bg-[#e61e26] hover:text-white transition-all shadow-sm">
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Company Links */}
          <div>
            <h4 className="text-black font-bold uppercase tracking-wider mb-6 text-sm">Quick Links</h4>
            <ul className="space-y-4 text-gray-500">
              <li><a href="#" className="hover:text-[#e61e26] transition-colors">About Us</a></li>
              <li><a href="#" className="hover:text-[#e61e26] transition-colors">Our Services</a></li>
              <li><a href="#" className="hover:text-[#e61e26] transition-colors">Become a Partner</a></li>
              <li><a href="#" className="hover:text-[#e61e26] transition-colors">Pricing Plans</a></li>
            </ul>
          </div>

          {/* Support Links */}
          <div>
            <h4 className="text-black font-bold uppercase tracking-wider mb-6 text-sm">Support</h4>
            <ul className="space-y-4 text-gray-500">
              <li><a href="#" className="hover:text-[#e61e26] transition-colors">Help Center</a></li>
              <li><a href="#" className="hover:text-[#e61e26] transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-[#e61e26] transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-[#e61e26] transition-colors">Track Order</a></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="text-black font-bold uppercase tracking-wider mb-6 text-sm">Contact</h4>
            <ul className="space-y-4 text-gray-500">
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-[#e61e26]" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-[#e61e26]" />
                <span>hello@quickaa.com</span>
              </li>
              <li className="mt-6">
                <p className="text-xs font-bold text-gray-400 mb-2 uppercase">Download App</p>
                <div className="flex flex-col gap-2">
                   <div className="h-10 w-32 bg-black rounded-lg flex items-center justify-center text-white text-xs cursor-pointer hover:bg-gray-800 border border-gray-700">App Store</div>
                   <div className="h-10 w-32 bg-black rounded-lg flex items-center justify-center text-white text-xs cursor-pointer hover:bg-gray-800 border border-gray-700">Google Play</div>
                </div>
              </li>
            </ul>
          </div>

        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-100 py-8 text-center text-sm text-gray-400 font-medium">
        <p>© {new Date().getFullYear()} Quickaa Delivery. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;