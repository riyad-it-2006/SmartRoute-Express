import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Phone, Mail, MapPin, Send, MessageSquareCode, CheckCircle2, User, Building, MessageCircle } from 'lucide-react';

export default function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [company, setCompany] = useState('');
  const [msg, setMsg] = useState('');
  const [category, setCategory] = useState('nextday');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    // Simulated API route callback timeout
    setTimeout(() => {
      setSubmitted(true);
      setSubmitting(false);
      setName('');
      setEmail('');
      setCompany('');
      setMsg('');
    }, 1200);
  };

  return (
    <section id="contact" className="py-24 bg-white relative overflow-hidden border-b border-slate-100">
      {/* Visual glowing meshes */}
      <div className="absolute bottom-[10%] left-[-10%] w-[35rem] h-[35rem] rounded-full bg-orange-100/10 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 animate-fade-in font-sans">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-xs font-bold tracking-widest text-[#FF5733] bg-orange-100 px-3.5 py-1.5 rounded-full uppercase shadow-sm">
            Let&apos;s Integrate
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mt-6">
            Connect with Logistics Gurus
          </h2>
          <p className="text-slate-500 mt-4 text-sm max-w-lg mx-auto leading-relaxed font-semibold">
            Have questions about custom pipelines, webhook integrations, or dedicated fulfillment spaces? Our managers reply in 15 minutes.
          </p>
        </div>

        {/* Info & Form Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Info Card Column */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8 bg-slate-900 text-white p-8 sm:p-10 rounded-3xl shadow-sm relative overflow-hidden border border-slate-800">
            {/* Design glow element inside dark box */}
            <div className="absolute top-0 right-0 w-48 h-48 bg-[#FF5733]/5 rounded-full blur-3xl pointer-events-none" />

            <div>
              <span className="text-[9px] font-bold tracking-widest text-[#FF5733] uppercase">Corporate channels</span>
              <h3 className="text-xl font-extrabold mt-3 mb-8 text-white leading-tight">Headquarters Info</h3>
              
              {/* Contact list channels */}
              <div className="space-y-6">
                
                {/* Channel */}
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 bg-slate-800/85 text-[#FF5733] border border-slate-700/50 rounded-full flex items-center justify-center shrink-0">
                    <Phone className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <h5 className="text-[9px] uppercase font-bold tracking-wider text-slate-400">Call Regional Desk</h5>
                    <p className="font-extrabold text-sm sm:text-base mt-0.5 text-white hover:text-[#FF5733] transition-colors">
                      <a href="tel:+18005557688">+1 (800) 555-ROUT</a>
                    </p>
                    <p className="text-[10px] text-slate-400">Toll-Free (Mon - Sat, 24 Hours Active)</p>
                  </div>
                </div>

                {/* Channel */}
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 bg-slate-800/85 text-[#FF5733] border border-slate-700/50 rounded-full flex items-center justify-center shrink-0">
                    <Mail className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <h5 className="text-[9px] uppercase font-bold tracking-wider text-slate-400">Official Electronic Mail</h5>
                    <p className="font-extrabold text-sm sm:text-base mt-0.5 text-white hover:text-[#FF5733] transition-colors truncate">
                      <a href="mailto:support@smartroute-express.com">support@smartroute-express.com</a>
                    </p>
                    <p className="text-[10px] text-slate-400">Response guaranteed in 15 minutes</p>
                  </div>
                </div>

                {/* Channel */}
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 bg-slate-800/85 text-[#FF5733] border border-slate-700/50 rounded-full flex items-center justify-center shrink-0">
                    <MapPin className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <h5 className="text-[9px] uppercase font-bold tracking-wider text-slate-400">Physical Sorting Terminal</h5>
                    <p className="font-extrabold text-xs sm:text-sm mt-0.5 text-slate-200">
                      404 South Logistics Parkway, Chicago IL, 60601
                    </p>
                    <p className="text-[10px] text-slate-400">Hub gates are open for pickup tours</p>
                  </div>
                </div>

              </div>
            </div>

            {/* Quick Chat Triggers Container */}
            <div className="pt-8 border-t border-slate-800">
              <h4 className="text-[9px] uppercase font-bold text-slate-400 mb-4 tracking-widest">Instant Messaging</h4>
              <div className="grid grid-cols-2 gap-3 text-xs">
                
                {/* Whatsapp trigger */}
                <button
                  onClick={() => window.open("https://wa.me/18005557688?text=Hello%20SmartRoute%20Express%20Logistics", "_blank")}
                  className="flex items-center justify-center space-x-2 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 border border-emerald-500/25 py-3 px-4 rounded-full shadow-xs transition-all active:scale-95 cursor-pointer font-bold uppercase tracking-wider text-[10px]"
                  id="contact-whatsapp-btn"
                >
                  <MessageCircle className="w-3.5 h-3.5 fill-current" />
                  <span>WhatsApp</span>
                </button>

                {/* Messenger trigger */}
                <button
                  onClick={() => window.open("https://m.me/smartrouteexpress", "_blank")}
                  className="flex items-center justify-center space-x-2 bg-blue-500/10 hover:bg-blue-500/20 text-blue-400 border border-blue-500/25 py-3 px-4 rounded-full shadow-xs transition-all active:scale-95 cursor-pointer font-bold uppercase tracking-wider text-[10px]"
                  id="contact-messenger-btn"
                >
                  <MessageSquareCode className="w-3.5 h-3.5" />
                  <span>Messenger</span>
                </button>

              </div>
            </div>
          </div>

          {/* Form and Google Map Row Column */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-8">
            
            {/* Premium styled client reservation form */}
            <div className="bg-slate-50 p-8 sm:p-10 rounded-3xl border border-slate-100 shadow-sm flex-1">
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    initial={{ scale: 0.95, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col items-center justify-center text-center py-12"
                    id="contact-success-alert"
                  >
                    <div className="w-16 h-16 bg-emerald-50 text-emerald-600 flex items-center justify-center rounded-full mb-4 shadow-sm">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <h3 className="text-lg font-extrabold text-slate-900">Operational Proposal Received</h3>
                    <p className="text-xs text-slate-500 max-w-sm mt-2 leading-relaxed font-semibold">
                      Thank you! Your tracking ticket number has been registered on our central board. A route manager will reach out within 15 minutes to schedule your dispatch.
                    </p>
                    <button
                      onClick={() => setSubmitted(false)}
                      className="mt-6 px-6 py-3 bg-slate-900 hover:bg-slate-850 text-white text-[10px] uppercase font-bold tracking-widest rounded-full active:scale-95 transition-all shadow-sm"
                      id="btn-dismiss-contact-success"
                    >
                      Send Another Ticket
                    </button>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Name input */}
                      <div>
                        <label className="block text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">Business Contact *</label>
                        <div className="relative">
                          <input
                            type="text"
                            required
                            placeholder="Julian Rivera"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-full text-xs font-semibold focus:outline-none focus:border-[#FF5733] transition-colors text-slate-800 placeholder-slate-400 shadow-sm"
                            id="contact-form-name"
                          />
                          <User className="w-4 h-4 text-slate-300 absolute left-3.5 top-3.5" />
                        </div>
                      </div>

                      {/* Email input */}
                      <div>
                        <label className="block text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">Business Email *</label>
                        <div className="relative">
                          <input
                            type="email"
                            required
                            placeholder="julian@auraoutfitters.com"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-full text-xs font-semibold focus:outline-none focus:border-[#FF5733] transition-colors text-slate-800 placeholder-slate-400 shadow-sm"
                            id="contact-form-email"
                          />
                          <Mail className="w-4 h-4 text-slate-300 absolute left-3.5 top-3.5" />
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      {/* Corporation Name */}
                      <div>
                        <label className="block text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 font-bold uppercase tracking-widest">Brand / Store URL (Optional)</label>
                        <div className="relative">
                          <input
                            type="text"
                            placeholder="Aura Outfitters Inc."
                            value={company}
                            onChange={(e) => setCompany(e.target.value)}
                            className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-full text-xs font-semibold focus:outline-none focus:border-[#FF5733] transition-colors text-slate-800 placeholder-slate-400 shadow-sm"
                            id="contact-form-company"
                          />
                          <Building className="w-4 h-4 text-slate-300 absolute left-3.5 top-3.5" />
                        </div>
                      </div>

                      {/* Select Sector category */}
                      <div>
                        <label className="block text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 font-bold uppercase tracking-widest">Logistical Requirement</label>
                        <select
                          value={category}
                          onChange={(e) => setCategory(e.target.value)}
                          className="w-full px-4 py-3 bg-white border border-slate-200 rounded-full text-xs font-semibold text-slate-700 focus:outline-none focus:border-[#FF5733] shadow-sm select-none"
                          id="contact-form-category"
                        >
                          <option value="nextday">eCommerce Next-Day Delivery</option>
                          <option value="corp">Corporate Documents Courier</option>
                          <option value="warehouse">Storage & Micro-Fulfillment</option>
                          <option value="freight">Heavy Carrier & Global Freight</option>
                        </select>
                      </div>
                    </div>

                    {/* Detailed message area */}
                    <div>
                      <label className="block text-[9px] font-bold text-slate-400 uppercase tracking-widest mb-1.5">Cargo Details or Message *</label>
                      <textarea
                        required
                        rows={4}
                        placeholder="We dispatch approximately 50 packages per week. We would love to configure automated Shopify webhooks..."
                        value={msg}
                        onChange={(e) => setMsg(e.target.value)}
                        className="w-full p-4 bg-white border border-slate-200 rounded-3xl text-xs font-semibold focus:outline-none focus:border-[#FF5733] transition-colors text-slate-800 placeholder-slate-400 shadow-sm"
                        id="contact-form-message"
                      />
                    </div>

                    {/* Dispatch Button */}
                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full py-4 px-4 bg-[#FF5733] hover:bg-[#E64A19] text-white text-xs font-bold rounded-full shadow-md shadow-orange-500/10 hover:shadow-lg hover:shadow-orange-500/25 transition-all flex items-center justify-center space-x-2 disabled:opacity-85 cursor-pointer uppercase tracking-widest"
                      id="contact-form-submit-btn"
                    >
                      {submitting ? (
                        <span>Registering Ticket...</span>
                      ) : (
                        <>
                          <span>Transmit Secure Courier Request</span>
                          <Send className="w-3.5 h-3.5" />
                        </>
                      )}
                    </button>
                  </form>
                )}
              </AnimatePresence>
            </div>

            {/* Embedded Google Map with custom markers representing location */}
            <div className="h-56 sm:h-64 rounded-3xl bg-slate-150 overflow-hidden relative border border-slate-200 shadow-inner">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d11880.492048995383!2d-87.62512061184333!3d41.87811361245842!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x880e2caa3bc727ab%3A0x74bdc3f6f1c713b6!2sChicago%20Loop%2C%20Chicago%2C%20IL!5e0!3m2!1sen!2sus!4v1716422114251!5m2!1sen!2sus"
                className="absolute inset-0 w-full h-full border-0 select-none grayscale pointer-events-none"
                allowFullScreen={false}
                loading="lazy"
                referrerPolicy="no-referrer"
                title="SmartRoute Express Headquarters Location Map"
              />
              
              {/* Glass overlay badge inside map */}
              <div className="absolute top-4 left-4 bg-slate-950/90 text-white backdrop-blur-md p-3.5 rounded-full flex items-center space-x-2.5 shadow-md border border-slate-800 max-w-[210px]">
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse shrink-0" />
                <div className="text-left text-[9px] font-mono leading-none">
                  <p className="font-bold text-white tracking-wider">CENTRAL OFFICE</p>
                  <p className="text-slate-400 mt-1">Chicago Main Terminal Gate</p>
                </div>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
