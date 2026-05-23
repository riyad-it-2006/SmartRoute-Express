import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Truck, 
  Building, 
  Package, 
  Zap, 
  Coins, 
  Globe, 
  ArrowRight, 
  X, 
  CheckCircle, 
  Sparkles 
} from 'lucide-react';
import { SERVICES } from '../data';
import { ServiceDetail } from '../types';

export default function Services() {
  const [activeModal, setActiveModal] = useState<ServiceDetail | null>(null);

  // Resolve icons dynamically
  const getIcon = (iconName: string, className: string = "w-6 h-6") => {
    switch (iconName) {
      case 'Truck': return <Truck className={className} />;
      case 'Building': return <Building className={className} />;
      case 'Package': return <Package className={className} />;
      case 'Zap': return <Zap className={className} />;
      case 'Coins': return <Coins className={className} />;
      case 'Globe': return <Globe className={className} />;
      default: return <Package className={className} />;
    }
  };

  return (
    <section 
      id="services" 
      className="py-24 bg-white relative"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Title */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="inline-flex items-center space-x-1.5 text-xs font-bold tracking-widest text-[#FF5733] bg-orange-100 px-4 py-1.5 rounded-full uppercase shadow-sm">
            <Sparkles className="w-3.5 h-3.5 text-[#FF5733]" />
            <span>Enterprise Logistics Solutions</span>
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mt-6 text-slate-900">
            Engineered Delivery Solvers
          </h2>
          <p className="text-slate-500 mt-4 text-sm sm:text-base leading-relaxed font-semibold">
            Discover customized, fast-loading physical transport layers perfectly calibrated for eCommerce builders, corporate agencies, and micro-entrepreneurs.
          </p>
        </div>

        {/* Services Render Section Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service, idx) => {
            return (
              <motion.div
                key={service.id}
                whileHover={{ y: -6 }}
                className="group relative bg-slate-50/50 hover:bg-white p-8 rounded-3xl border border-slate-100 hover:border-[#FF5733] hover:shadow-xl hover:shadow-slate-100/50 transition-all duration-300 flex flex-col justify-between"
                id={`service-card-${service.id}`}
              >
                {/* Visual Accent Hover Bar */}
                <div className="absolute top-0 left-12 right-12 h-0.5 rounded-b-xl bg-[#FF5733] scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />

                <div>
                  {/* Icon Frame */}
                  <div className="w-12 h-12 rounded-2xl bg-orange-50 text-[#FF5733] group-hover:bg-[#FF5733] group-hover:text-white flex items-center justify-center transition-all duration-300 shadow-sm">
                    {getIcon(service.icon, "w-5 h-5 group-hover:rotate-3 transition-transform")}
                  </div>

                  {/* Title */}
                  <h3 className="text-lg font-extrabold text-slate-800 mt-6 group-hover:text-[#FF5733] transition-colors duration-200">
                    {service.title}
                  </h3>

                  {/* Description */}
                  <p className="text-xs text-slate-500 mt-2.5 leading-relaxed font-semibold">
                    {service.description}
                  </p>
                </div>

                {/* Sub-features or CTA */}
                <div className="pt-6 mt-6 border-t border-slate-100 flex items-center justify-between">
                  <span className="text-[10px] font-bold text-slate-400 group-hover:text-[#FF5733]/70 transition-colors uppercase tracking-widest">
                    Smart Solution
                  </span>
                  
                  <button
                    onClick={() => setActiveModal(service)}
                    className="flex items-center space-x-1 text-xs font-bold text-slate-600 hover:text-[#FF5733] transition-colors cursor-pointer focus:outline-none"
                    id={`btn-learn-more-${service.id}`}
                  >
                    <span>Configure</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Interactive Learn More Drawer/Modal with full feature maps */}
      <AnimatePresence>
        {activeModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4 font-sans">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveModal(null)}
              className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
            />

            {/* Modal Body */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 30 }}
              className="relative w-full max-w-lg bg-white rounded-3xl overflow-hidden shadow-2xl z-10 border border-slate-100"
              id="service-modal"
            >
              {/* Top Graphic Accent */}
              <div className="h-1 bg-[#FF5733]" />
              
              <button
                onClick={() => setActiveModal(null)}
                className="absolute top-4 right-4 p-2.5 rounded-full bg-slate-50 text-slate-400 hover:text-slate-755 hover:bg-slate-100 transition-colors cursor-pointer text-xs font-bold"
                id="btn-close-service-modal"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="p-8">
                {/* Icon & Title */}
                <div className="flex items-center space-x-3.5 mb-5">
                  <div className="w-12 h-12 rounded-xl bg-orange-50 text-[#FF5733] flex items-center justify-center">
                    {getIcon(activeModal.icon, "w-5 h-5")}
                  </div>
                  <div>
                    <h3 className="text-lg font-extrabold text-slate-900 leading-tight">
                      {activeModal.title}
                    </h3>
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">
                      SmartRoute Core Service
                    </p>
                  </div>
                </div>

                {/* Substantially detailed explanation */}
                <p className="text-xs sm:text-sm text-slate-500 leading-relaxed font-semibold mb-6">
                  {activeModal.detailedDescription}
                </p>

                {/* Bullet Points Container */}
                <div className="bg-slate-50/70 p-5 rounded-2xl border border-slate-100 mb-6">
                  <h4 className="text-[10px] font-bold text-slate-400 opacity-80 uppercase tracking-widest mb-3">
                    Core SLA Features & Guarantees
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pb-1">
                    {activeModal.features.map((feat, i) => (
                      <div key={i} className="flex items-start space-x-2 text-xs font-bold text-slate-600">
                        <CheckCircle className="w-4.5 h-4.5 text-green-500 shrink-0 mt-0.5" />
                        <span className="leading-tight">{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Action CTA */}
                <div className="flex flex-col sm:flex-row gap-3">
                  <a
                    href="#contact"
                    onClick={(e) => {
                      e.preventDefault();
                      setActiveModal(null);
                      const contactEl = document.getElementById('contact');
                      if (contactEl) {
                        const top = contactEl.offsetTop - 85;
                        window.scrollTo({ top, behavior: 'smooth' });
                      }
                    }}
                    className="flex-1 text-center py-3 bg-[#FF5733] hover:bg-[#E64A19] text-white font-bold rounded-full shadow-md shadow-orange-500/10 hover:shadow-lg hover:shadow-orange-500/20 active:scale-95 transition-all text-xs uppercase tracking-wider leading-9"
                  >
                    Partner with Us
                  </a>
                  <button
                    onClick={() => setActiveModal(null)}
                    className="px-5 py-3 border border-slate-200 hover:border-slate-300 text-slate-600 font-bold rounded-full text-xs uppercase tracking-wider transition-colors cursor-pointer"
                  >
                    Done
                  </button>
                </div>

              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
