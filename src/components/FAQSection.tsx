import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { HelpCircle, ChevronRight, MessageSquareCode } from 'lucide-react';
import { FAQS } from '../data';

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggleFAQ = (idx: number) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section id="faq" className="py-24 bg-slate-50 relative overflow-hidden border-b border-slate-100 font-sans">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Title */}
        <div className="text-center max-w-2xl mx-auto mb-16 animate-fade-in">
          <span className="text-xs font-bold tracking-widest text-[#FF5733] bg-orange-100 px-3.5 py-1.5 rounded-full uppercase shadow-sm">
            Information Bureau
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mt-6">
            Frequently Asked Questions
          </h2>
          <p className="text-sm text-slate-500 mt-4 font-semibold">
            Find answers regarding pickup schedules, custom route parameters, physical COD remittals, and SLA configurations.
          </p>
        </div>

        {/* FAQs list cards */}
        <div className="space-y-4">
          {FAQS.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={idx}
                className={`bg-white rounded-2xl border transition-all duration-300 shadow-xs ${
                  isOpen 
                    ? 'border-[#FF5733] shadow-md shadow-orange-500/5' 
                    : 'border-slate-150 hover:border-slate-250'
                }`}
                id={`faq-item-${idx}`}
              >
                {/* Accordion Trigger button */}
                <button
                  onClick={() => toggleFAQ(idx)}
                  className="w-full text-left px-6 py-5 sm:py-6 flex items-center justify-between gap-4 focus:outline-none cursor-pointer"
                  aria-expanded={isOpen}
                  id={`btn-faq-toggle-${idx}`}
                >
                  <div className="flex items-start space-x-3.5">
                    <HelpCircle className={`w-4.5 h-4.5 shrink-0 mt-0.5 transition-colors duration-200 ${isOpen ? 'text-[#FF5733]' : 'text-slate-400'}`} />
                    <span className="text-sm sm:text-base font-extrabold text-slate-800 tracking-tight">
                      {faq.question}
                    </span>
                  </div>
                  {/* Chevron Indicator */}
                  <ChevronRight className={`w-4 h-4 text-slate-400 shrink-0 transform transition-transform duration-300 ${isOpen ? 'rotate-90 text-[#FF5733]' : ''}`} />
                </button>

                {/* Collapsing section */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: 'easeInOut' }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 pt-1 text-xs sm:text-sm text-slate-500 leading-relaxed font-semibold border-t border-slate-50">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Callout Info widget */}
        <div className="mt-12 bg-white border border-slate-200 p-6 rounded-3xl flex flex-col sm:flex-row items-center justify-between text-center sm:text-left gap-6 shadow-sm">
          <div className="flex items-center space-x-3.5 text-slate-600">
            <MessageSquareCode className="w-5.5 h-5.5 text-[#FF5733]" />
            <div>
              <h4 className="text-sm font-extrabold text-slate-900">Have a unique shipping requirement?</h4>
              <p className="text-xs text-slate-500 font-semibold mt-0.5">Connect directly with our multi-sector operations desk.</p>
            </div>
          </div>
          <a
            href="#contact"
            className="px-6 py-3 bg-[#FF5733] hover:bg-[#E64A19] text-white rounded-full text-xs font-extrabold uppercase tracking-widest transition-colors shadow-sm"
            id="btn-faq-redirect-contact"
          >
            Ask Directly
          </a>
        </div>

      </div>
    </section>
  );
}
