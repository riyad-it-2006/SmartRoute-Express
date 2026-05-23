import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, X, Smartphone, MessageCircle, Send, Check } from 'lucide-react';

export default function FloatingSupport() {
  const [isOpen, setIsOpen] = useState(false);
  const [helpMsg, setHelpMsg] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleQuickSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (helpMsg.trim()) {
      setSubmitted(true);
      setTimeout(() => {
        // Redirect to whatsapp with prefilled message
        window.open(`https://wa.me/18005557688?text=${encodeURIComponent(helpMsg)}`, '_blank');
        setHelpMsg('');
        setSubmitted(false);
        setIsOpen(false);
      }, 700);
    }
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
      
      {/* Bubble Modal Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 15 }}
            transition={{ type: 'spring', duration: 0.3 }}
            className="w-80 bg-white rounded-3xl overflow-hidden shadow-2xl border border-gray-100 flex flex-col mb-4"
            id="floating-support-drawer"
          >
            {/* Header Banner */}
            <div className="bg-slate-900 p-5 text-white flex items-center justify-between border-b border-slate-800">
              <div className="flex items-center space-x-2.5">
                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse shrink-0" />
                <div className="text-left font-sans">
                  <h4 className="text-xs font-bold text-white leading-none">Support Dispatchers</h4>
                  <p className="text-[9px] text-slate-400 mt-1 uppercase tracking-wider font-semibold">Average wait: 30s</p>
                </div>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-1 px-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-slate-300 hover:text-white transition-colors cursor-pointer text-xs"
                id="btn-close-floating-drawer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Quick action buttons list */}
            <div className="p-4 space-y-3 bg-slate-50">
              <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest text-center">Instant Channels</p>
              
              {/* WhatsApp instant channel link */}
              <a
                href="https://wa.me/18005557688?text=Hi%20there,%20I%20have%20questions%20on%20eCommerce%20SLA%20deliveries."
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between p-3 bg-[#E8F5E9] hover:bg-[#C8E6C9] text-emerald-900 rounded-full border border-emerald-100 transition-colors"
                id="floating-drawer-whatsapp"
              >
                <div className="flex items-center space-x-2 pl-2">
                  <MessageCircle className="w-4.5 h-4.5 text-emerald-600 fill-current" />
                  <span className="text-[11px] font-extrabold font-sans">WhatsApp Business Hub</span>
                </div>
                <span className="text-[8px] font-bold bg-emerald-600 text-white px-2 py-0.5 rounded-full mr-1">LIVE</span>
              </a>

              {/* Messenger instant channel link */}
              <a
                href="https://m.me/smartrouteexpress"
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between p-3 bg-blue-50 hover:bg-blue-100 text-blue-950 rounded-full border border-blue-100 transition-colors"
                id="floating-drawer-messenger"
              >
                <div className="flex items-center space-x-2 pl-2">
                  <MessageSquare className="w-4.5 h-4.5 text-blue-600 fill-current" />
                  <span className="text-[11px] font-extrabold font-sans">Facebook Messenger</span>
                </div>
                <span className="text-[8px] font-bold bg-blue-500 text-white px-2 py-0.5 rounded-full mr-1">ONLINE</span>
              </a>
            </div>

            {/* In-Drawer Quick Query input form */}
            <form onSubmit={handleQuickSubmit} className="p-4 border-t border-slate-100 bg-white">
              <label className="block text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 text-left pl-1">Direct Ticket Request</label>
              <div className="relative">
                <input
                  type="text"
                  required
                  placeholder="Ask a quick dispatch question..."
                  value={helpMsg}
                  onChange={(e) => setHelpMsg(e.target.value)}
                  className="w-full pl-3 pr-10 py-3 bg-white border border-slate-200 rounded-full text-xs font-semibold focus:outline-none focus:border-[#FF5733] transition-colors placeholder-slate-400 text-slate-800 shadow-sm"
                  id="drawer-form-input"
                />
                
                <button
                  type="submit"
                  disabled={submitted}
                  className="w-8 h-8 bg-[#FF5733] hover:bg-[#E64A19] text-white rounded-full absolute right-1 top-1 shadow-md active:scale-95 transition-all flex items-center justify-center cursor-pointer"
                  id="drawer-form-submit-btn"
                >
                  {submitted ? <Check className="w-3.5 h-3.5 animate-bounce" /> : <Send className="w-3.5 h-3.5" />}
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Support Trigger Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-14 h-14 rounded-full bg-slate-900 text-white flex items-center justify-center shadow-lg hover:scale-105 active:scale-95 transition-all duration-300 relative border border-slate-850 select-none cursor-pointer"
        title="Open interactive chat support channels"
        id="btn-trigger-floating"
      >
        <span className="absolute top-0 right-0 w-3 h-3 rounded-full bg-emerald-500 border-2 border-slate-900 animate-pulse" />
        {isOpen ? <X className="w-5 h-5 rotate-90" /> : <MessageSquare className="w-5 h-5" />}
      </button>

    </div>
  );
}
