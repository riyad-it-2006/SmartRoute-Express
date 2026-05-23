import React from 'react';
import { motion } from 'motion/react';
import { 
  Flame, 
  Compass, 
  ShieldAlert, 
  Headphones, 
  TrendingUp, 
  Lightbulb,
  CheckCircle 
} from 'lucide-react';
import { FEATURES } from '../data';

export default function WhyChooseUs() {
  const getIcon = (iconName: string) => {
    const cls = "w-6 h-6 text-[#FF5733]";
    switch (iconName) {
      case 'Flame': return <Flame className={cls} />;
      case 'Compass': return <Compass className={cls} />;
      case 'ShieldAlert': return <ShieldAlert className={cls} />;
      case 'Headphones': return <Headphones className={cls} />;
      case 'TrendingUp': return <TrendingUp className={cls} />;
      case 'Lightbulb': return <Lightbulb className={cls} />;
      default: return <Flame className={cls} />;
    }
  };

  return (
    <section id="why-choose-us" className="py-24 bg-white relative overflow-hidden border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-20">
          <div className="lg:col-span-6">
            <span className="text-xs font-bold tracking-widest text-[#FF5733] bg-orange-100 px-3.5 py-1.5 rounded-full uppercase shadow-sm">
              Brand Integrity
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mt-6 text-slate-900 leading-tight">
              We Don&apos;t Just Ship. <br />We Optimize Physical Logistics.
            </h2>
          </div>
          <div className="lg:col-span-6">
            <p className="text-sm sm:text-base text-slate-500 leading-relaxed font-semibold">
              Behind every parcel is a commitment to speed, customer retention, and intelligent software integrations. Businesses scale faster because we provide transparent logistics.
            </p>
          </div>
        </div>

        {/* Capabilities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {FEATURES.map((feat) => {
            return (
              <div 
                key={feat.id}
                className="group p-8 rounded-3xl bg-slate-50 hover:bg-white border border-slate-100 hover:border-[#FF5733] hover:shadow-xl hover:shadow-slate-100/50 transition-all duration-300"
                id={`feature-card-${feat.id}`}
              >
                {/* Icon Container */}
                <div className="w-12 h-12 rounded-xl bg-orange-50 flex items-center justify-center group-hover:bg-[#FF5733] transition-all duration-300">
                  <div className="group-hover:text-white text-[#FF5733]">
                    {getIcon(feat.icon)}
                  </div>
                </div>

                {/* Title */}
                <h3 className="text-base font-extrabold text-slate-800 mt-6 group-hover:text-[#FF5733] transition-colors">
                  {feat.title}
                </h3>

                {/* Description */}
                <p className="text-xs text-slate-500 font-semibold leading-relaxed mt-3">
                  {feat.description}
                </p>

                {/* Tiny checklist details */}
                <div className="mt-5 pt-5 border-t border-slate-100 flex items-center space-x-2 text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                  <span className="text-green-500">✓</span>
                  <span>99.8% Consistent Rate</span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Secondary trust row */}
        <div className="mt-16 bg-slate-50 text-slate-800 p-8 md:p-10 rounded-3xl border border-slate-200 flex flex-col md:flex-row items-center justify-between gap-6 shadow-sm relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-orange-100/10 rounded-full blur-3xl pointer-events-none" />
          
          <div className="text-center md:text-left">
            <h3 className="text-lg font-extrabold text-slate-900">Need a bespoke operational pipeline?</h3>
            <p className="text-xs sm:text-sm text-slate-500 font-semibold mt-1">Get custom APIs, dedicated drivers, and micro-fulfillment spaces tailored to your scale.</p>
          </div>

          <a 
            href="#contact"
            className="px-6 py-4 bg-[#FF5733] hover:bg-[#E64A19] text-white text-[10px] uppercase tracking-widest font-extrabold rounded-full shadow-md shadow-orange-500/10 hover:shadow-lg hover:shadow-orange-500/25 active:scale-95 transition-all whitespace-nowrap"
            id="btn-bespoke-consult"
          >
            Schedule Free Strategy Review
          </a>
        </div>

      </div>
    </section>
  );
}
