import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Star, Quote } from 'lucide-react';
import { TESTIMONIALS } from '../data';

export default function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1));
  };

  const current = TESTIMONIALS[activeIndex];

  return (
    <section id="testimonials" className="py-24 bg-white relative overflow-hidden border-b border-slate-100">
      {/* Visual backdrops */}
      <div className="absolute top-[10%] left-[-5%] w-[25rem] h-[25rem] rounded-full bg-orange-100/20 blur-[80px]" />
      
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Intro Banner */}
        <div className="text-center max-w-2xl mx-auto mb-16 animate-fade-in">
          <span className="text-xs font-bold tracking-widest text-[#FF5733] bg-orange-100 px-3.5 py-1.5 rounded-full uppercase shadow-sm">
            Customer Sentiments
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mt-6">
            Partner Stories
          </h2>
          <p className="text-sm text-slate-500 mt-4 font-semibold">
            Hear from leading e-commerce founders and operations leaders scaling rapidly with physical route automation.
          </p>
        </div>

        {/* Carousel Container */}
        <div className="relative bg-slate-50 border border-slate-100 p-8 sm:p-12 md:p-16 rounded-3xl shadow-sm">
          {/* Big Quote Marks Accent */}
          <div className="absolute top-8 right-12 text-[#FF5733]/5 pointer-events-none">
            <Quote className="w-20 h-20 rotate-180" />
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeIndex}
              initial={{ opacity: 0, x: 15 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -15 }}
              transition={{ duration: 0.3 }}
              className="flex flex-col items-center text-center max-w-3xl mx-auto"
              id={`testimonial-${current.id}`}
            >
              {/* Stars rendering */}
              <div className="flex items-center space-x-1.5 mb-6 text-[#FF5733]">
                {[...Array(current.rating)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>

              {/* Review Text block */}
              <blockquote className="text-base sm:text-lg font-bold text-slate-800 leading-relaxed mb-8 italic">
                &ldquo;{current.review}&rdquo;
              </blockquote>

              {/* User Identity Frame */}
              <div className="flex items-center space-x-4">
                <img
                  src={current.image}
                  alt={current.name}
                  className="w-14 h-14 rounded-full object-cover border-2 border-white shadow-sm"
                  referrerPolicy="no-referrer"
                />
                <div className="text-left leading-tight">
                  <h4 className="text-sm sm:text-base font-extrabold text-slate-900">{current.name}</h4>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mt-0.5">{current.role}</p>
                  <p className="text-xs font-bold text-[#FF5733] mt-0.5">{current.company}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Nav Buttons */}
          <div className="flex items-center justify-center space-x-4 mt-12">
            <button
              onClick={handlePrev}
              className="p-3 bg-white text-slate-600 hover:text-[#FF5733] rounded-full border border-slate-150 hover:border-[#FF5733] shadow-sm active:scale-95 transition-all cursor-pointer"
              title="Previous testimonial"
              id="testimonial-prev-btn"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            
            {/* Nav Bullets Indicators */}
            <div className="flex space-x-2">
              {TESTIMONIALS.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveIndex(idx)}
                  className={`w-2 h-2 rounded-full transition-all cursor-pointer ${
                    activeIndex === idx 
                      ? 'bg-[#FF5733] w-5' 
                      : 'bg-slate-300 hover:bg-slate-400'
                  }`}
                  aria-label={`Go to testimonial ${idx + 1}`}
                />
              ))}
            </div>

            <button
              onClick={handleNext}
              className="p-3 bg-white text-slate-600 hover:text-[#FF5733] rounded-full border border-slate-150 hover:border-[#FF5733] shadow-sm active:scale-95 transition-all cursor-pointer"
              title="Next testimonial"
              id="testimonial-next-btn"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

      </div>
    </section>
  );
}
