import React, { useState } from 'react';
import { Globe, Mail, ArrowRight, Facebook, Twitter, Linkedin, Instagram, ArrowUp } from 'lucide-react';

export default function Footer() {
  const [subbed, setSubbed] = useState(false);
  const [subEmail, setSubEmail] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (subEmail.trim()) {
      setSubbed(true);
      setSubEmail('');
    }
  };

  const handleScrollTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="bg-slate-50 text-slate-800 pt-20 pb-10 relative overflow-hidden border-t border-slate-200 font-sans">
      {/* Visual glowing design elements */}
      <div className="absolute top-0 left-[-5%] w-96 h-96 bg-orange-100/10 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Top Grid Area */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 pb-16 border-b border-slate-200">
          
          {/* Brand Info */}
          <div className="lg:col-span-4 flex flex-col space-y-4">
            <a href="#home" className="flex items-center space-x-2.5 group">
              <div className="w-9 h-9 rounded-full bg-[#FF5733] flex items-center justify-center text-white font-bold shadow-sm">
                <Globe className="w-5 h-5" />
              </div>
              <div className="flex flex-col text-left">
                <span className="text-lg font-extrabold text-slate-900 tracking-tight leading-none">SmartRoute</span>
                <span className="text-[9px] font-bold tracking-widest text-[#FF5733] uppercase mt-0.5">Express</span>
              </div>
            </a>

            <p className="text-xs text-slate-500 font-semibold leading-relaxed max-w-sm">
              SaaS-enabled metropolitan micro-fulfillment warehouses and smart parcel dispatch lines, serving next-day eCommerce logistics with 99.9% routing accuracy.
            </p>

            {/* Social media icons */}
            <div className="flex items-center space-x-2.5 pt-2">
              <a href="#" className="w-8 h-8 rounded-full bg-white border border-slate-200 hover:bg-[#FF5733] hover:text-white text-slate-500 flex items-center justify-center transition-all shadow-xs" title="Facebook">
                <Facebook className="w-3.5 h-3.5" />
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-white border border-slate-200 hover:bg-[#FF5733] hover:text-white text-slate-500 flex items-center justify-center transition-all shadow-xs" title="Twitter">
                <Twitter className="w-3.5 h-3.5" />
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-white border border-slate-200 hover:bg-[#FF5733] hover:text-white text-slate-500 flex items-center justify-center transition-all shadow-xs" title="Linkedin">
                <Linkedin className="w-3.5 h-3.5" />
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-white border border-slate-200 hover:bg-[#FF5733] hover:text-white text-slate-500 flex items-center justify-center transition-all shadow-xs" title="Instagram">
                <Instagram className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Quick links columns */}
          <div className="lg:col-span-2 flex flex-col space-y-3 text-xs sm:text-sm text-left">
            <h5 className="text-[9px] font-bold tracking-widest text-[#FF5733] uppercase">Quick Links</h5>
            <a href="#home" className="text-slate-500 hover:text-[#FF5733] font-semibold transition-colors">Home</a>
            <a href="#services" className="text-slate-500 hover:text-[#FF5733] font-semibold transition-colors">Services</a>
            <a href="#tracking" className="text-slate-500 hover:text-[#FF5733] font-semibold transition-colors">Tracking</a>
            <a href="#pricing" className="text-slate-500 hover:text-[#FF5733] font-semibold transition-colors">Pricing Plan</a>
            <a href="#coverage" className="text-slate-500 hover:text-[#FF5733] font-semibold transition-colors">Route Maps</a>
          </div>

          <div className="lg:col-span-2 flex flex-col space-y-3 text-xs sm:text-sm text-left">
            <h5 className="text-[9px] font-bold tracking-widest text-[#FF5733] uppercase">Our Services</h5>
            <a href="#services" className="text-slate-500 hover:text-[#FF5733] font-semibold transition-colors">eCommerce Next-Day</a>
            <a href="#services" className="text-slate-500 hover:text-[#FF5733] font-semibold transition-colors">Corporate Logistics</a>
            <a href="#services" className="text-slate-500 hover:text-[#FF5733] font-semibold transition-colors">Storage Centers</a>
            <a href="#services" className="text-slate-500 hover:text-[#FF5733] font-semibold transition-colors">Hourly Express</a>
            <a href="#services" className="text-slate-500 hover:text-[#FF5733] font-semibold transition-colors">Custom Fulfillment</a>
          </div>

          {/* Newsletter Input container */}
          <div className="lg:col-span-4 flex flex-col space-y-4 text-left">
            <h5 className="text-[9px] font-bold tracking-widest text-[#FF5733] uppercase">Operational Logs</h5>
            <p className="text-xs text-slate-500 font-semibold leading-relaxed">Join 4,500+ operators receiving key updates on metropolitan dispatch strategies, traffic density models, and logistics APIs.</p>
            
            {subbed ? (
              <div className="p-3 bg-emerald-50 text-emerald-600 border border-emerald-100 rounded-full text-xs font-bold text-center">
                ✓ Perfect! You are subscribed.
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-2 relative">
                <input
                  type="email"
                  required
                  placeholder="operator@company.com"
                  value={subEmail}
                  onChange={(e) => setSubEmail(e.target.value)}
                  className="w-full bg-white border border-slate-200 focus:border-[#FF5733] text-xs font-semibold text-slate-800 px-4 py-3 rounded-full focus:outline-none transition-all placeholder-slate-400 shadow-xs"
                  id="newsletter-email-input"
                />
                <button
                  type="submit"
                  className="bg-[#FF5733] hover:bg-[#E64A19] text-white px-5 rounded-full transition-all cursor-pointer flex items-center shadow-xs"
                  id="btn-newsletter-subscribe"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>

        </div>

        {/* Bottom copyright row */}
        <div className="pt-10 flex flex-col md:flex-row items-center justify-between gap-4 text-[10px] sm:text-xs font-mono text-slate-400">
          <div className="flex flex-col md:flex-row items-center gap-x-6 gap-y-1 text-center md:text-left">
            <span>&copy; {new Date().getFullYear()} SmartRoute Express. Securely Routed.</span>
            <div className="flex space-x-3 mt-1 md:mt-0 font-bold uppercase tracking-wider text-[9px] text-slate-400">
              <a href="#" className="hover:text-slate-600">Privacy Policy</a>
              <span>•</span>
              <a href="#" className="hover:text-slate-600">Terms of SLA</a>
              <span>•</span>
              <a href="#" className="hover:text-slate-600">Operator Portal</a>
            </div>
          </div>
          
          <button
            onClick={handleScrollTop}
            className="px-4 py-2.5 bg-white border border-slate-200 hover:border-slate-350 text-slate-500 hover:text-[#FF5733] text-[9px] font-bold rounded-full transition-all cursor-pointer flex items-center space-x-1 shadow-xs"
            title="Scroll back to top"
            id="btn-footer-scroll-top"
          >
            <ArrowUp className="w-3.5 h-3.5" />
            <span>TOP SCROLL</span>
          </button>
        </div>

      </div>
    </footer>
  );
}
