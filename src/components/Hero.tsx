import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Play, ShoppingBag, ShieldCheck, Zap, Award } from 'lucide-react';

interface HeroProps {
  onTrackClick: () => void;
  onBookClick: () => void;
}

export default function Hero({ onTrackClick, onBookClick }: HeroProps) {
  const stats = [
    { value: "4.8M+", label: "Deliveries Completed", icon: ShieldCheck, color: "text-emerald-500", bg: "bg-emerald-50" },
    { value: "12,900+", label: "Active Pro Riders", icon: Zap, color: "text-amber-500", bg: "bg-amber-50" },
    { value: "1,540+", label: "Corporate Partners", icon: ShoppingBag, color: "text-[#FF5733]", bg: "bg-orange-50" },
    { value: "99.82%", label: "Delivery Success SLA", icon: Award, color: "text-blue-500", bg: "bg-blue-50" }
  ];

  return (
    <section 
      id="home" 
      className="relative pt-32 pb-20 md:pt-40 md:pb-28 bg-[#F9FAFB] overflow-hidden border-b border-slate-100"
    >
      {/* Decorative Gradients / Grid backgrounds */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#f1f5f9_1px,transparent_1px),linear-gradient(to_bottom,#f1f5f9_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-[0.5]" />
      <div className="absolute top-[20%] left-[-10%] w-[45rem] h-[45rem] rounded-full bg-orange-100/20 blur-[120px]" />
      <div className="absolute bottom-[10%] right-[-10%] w-[35rem] h-[35rem] rounded-full bg-blue-50/20 blur-[100px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Headline Content */}
          <div className="lg:col-span-7 flex flex-col space-y-6 text-center lg:text-left">
            {/* Promo Pill */}
            <div className="inline-flex items-center space-x-2 self-center lg:self-start bg-orange-100 text-[#FF5733] px-3.5 py-1.5 rounded-full text-[10px] font-extrabold uppercase tracking-widest shadow-sm">
              <span className="flex h-2 w-2 rounded-full bg-[#FF5733] animate-pulse" />
              <span>Smart Delivery Solutions</span>
            </div>

            {/* Title */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-black text-slate-900 tracking-tight leading-[1.05]">
              Logistics that <br /><span className="text-[#FF5733]">moves</span> at the <br />speed of tech.
            </h1>

            {/* Description */}
            <p className="text-base sm:text-lg text-slate-500 max-w-md mx-auto lg:mx-0 leading-relaxed font-semibold">
              Next-day eCommerce delivery, corporate logistics, and smart warehousing for the digital age.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                id="hero-track-btn"
                onClick={onTrackClick}
                className="w-full sm:w-auto px-8 py-4 text-xs font-extrabold text-white bg-[#FF5733] hover:bg-[#E64A19] rounded-full shadow-lg shadow-orange-500/10 hover:shadow-orange-500/20 transition-all duration-200 flex items-center justify-center space-x-2 uppercase tracking-widest cursor-pointer"
              >
                <span>Track Custom Parcel</span>
                <ArrowRight className="w-4 h-4" />
              </motion.button>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                id="hero-book-btn"
                onClick={onBookClick}
                className="w-full sm:w-auto px-8 py-4 text-xs font-bold text-slate-800 hover:text-[#FF5733] bg-white border border-slate-200 hover:border-[#FF5733] rounded-full shadow-sm hover:shadow transition-all duration-200 flex items-center justify-center space-x-2 uppercase tracking-widest cursor-pointer"
              >
                <span>Book Delivery Now</span>
              </motion.button>
            </div>

            {/* Security Note badge */}
            <div className="flex flex-wrap justify-center lg:justify-start items-center gap-x-6 gap-y-2 pt-4 text-[10px] text-slate-400 font-bold uppercase tracking-wider">
              <div className="flex items-center space-x-1.5">
                <span className="text-green-500 font-black">✓</span>
                <span>Fully Cargo Insured</span>
              </div>
              <div className="flex items-center space-x-1.5">
                <span className="text-green-500 font-black">✓</span>
                <span>Real-Time SMS Alerts</span>
              </div>
              <div className="flex items-center space-x-1.5">
                <span className="text-green-500 font-black">✓</span>
                <span>No Monthly Base Fee</span>
              </div>
            </div>
          </div>

          {/* Premium Image Column */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-[450px] lg:max-w-none">
              
              {/* Image Frame Glassmorphism Backdrop */}
              <div className="absolute inset-4 bg-[#FF5733] rounded-[2.5rem] rotate-3 blur-md opacity-10" />
              
              {/* Main Premium Custom Render */}
              <div className="relative bg-white p-3 rounded-[2.5rem] border border-slate-100 shadow-2xl overflow-hidden group">
                <img
                  src="/src/assets/images/hero_logistics_1779508742888.png"
                  alt="Futuristic Fast Cargo Delivery Vehicle on smart city routes"
                  className="rounded-[2rem] w-full h-auto object-cover transform duration-700 group-hover:scale-[1.02]"
                  referrerPolicy="no-referrer"
                  id="hero-main-img"
                />
                
                {/* Floating telemetry widget */}
                <div id="hero-mini-status" className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-md px-4 py-3 rounded-2xl border border-slate-100 flex items-center justify-between shadow-xl">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-emerald-50 rounded-xl flex items-center justify-center text-emerald-600">
                      <Zap className="w-4 h-4" />
                    </div>
                    <div>
                      <h4 className="text-xs font-extrabold text-slate-800 leading-none">SmartRoute Service</h4>
                      <p className="text-[9px] text-slate-400 font-mono mt-0.5">Route optimized in 8ms</p>
                    </div>
                  </div>
                  <span className="text-[9px] font-extrabold bg-orange-100 text-[#FF5733] px-2.5 py-1 rounded-full uppercase tracking-wider">Transit Pro</span>
                </div>
              </div>

              {/* Decorative design pills */}
              <div className="absolute -top-6 -right-6 bg-slate-950 text-white p-4 rounded-2xl shadow-xl border border-slate-800 hidden sm:flex items-center space-x-2">
                <div className="w-5 h-5 bg-[#FF5733] rounded-md flex items-center justify-center">
                  <div className="w-2.5 h-2.5 border border-white transform rotate-45" />
                </div>
                <div className="text-left leading-none">
                  <p className="text-[9px] uppercase font-mono tracking-wider font-semibold text-slate-400">Hub Service</p>
                  <p className="text-xs font-bold mt-0.5">Instant dispatch active</p>
                </div>
              </div>
              
            </div>
          </div>

        </div>

        {/* Statistics Cards */}
        <div className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {stats.map((stat, idx) => {
            const IconComponent = stat.icon;
            return (
              <div 
                key={idx}
                className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-all duration-300"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-2xl md:text-3xl font-extrabold text-[#333333] tracking-tight">{stat.value}</span>
                  <div className={`p-2.5 rounded-xl ${stat.bg} ${stat.color}`}>
                    <IconComponent className="w-5 h-5" />
                  </div>
                </div>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">{stat.label}</p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
