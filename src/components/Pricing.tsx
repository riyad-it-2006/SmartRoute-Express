import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Check, ArrowRight, ShieldCheck, Sparkles, X, HeartHandshake, CheckCircle } from 'lucide-react';
import { PRICING_PLANS } from '../data';
import { PricingPlan } from '../types';

export default function Pricing() {
  const [selectedPlan, setSelectedPlan] = useState<PricingPlan | null>(null);
  const [promoCode, setPromoCode] = useState('');
  const [promoApplied, setPromoApplied] = useState(false);
  const [checkoutComplete, setCheckoutComplete] = useState(false);

  const handleSelectPlan = (plan: PricingPlan) => {
    setSelectedPlan(plan);
    setPromoApplied(false);
    setPromoCode('');
    setCheckoutComplete(false);
  };

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (promoCode.trim().toLowerCase() === 'smart20') {
      setPromoApplied(true);
    }
  };

  return (
    <section id="pricing" className="py-24 bg-white relative overflow-hidden border-b border-slate-100">
      {/* Visual embellishments */}
      <div className="absolute top-[30%] right-[-5%] w-[35rem] h-[35rem] rounded-full bg-orange-100/20 blur-[120px]" />
      <div className="absolute -bottom-10 left-[-5%] w-[30rem] h-[30rem] rounded-full bg-blue-50/20 blur-[100px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 animate-fade-in">
        
        {/* Header Title */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-xs font-bold tracking-widest text-[#FF5733] bg-orange-100 px-3.5 py-1.5 rounded-full uppercase shadow-sm">
            Simple Transparent Billing
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mt-6 text-slate-900">
            Rates Built for Scale
          </h2>
          <p className="text-slate-500 mt-4 text-sm sm:text-base leading-relaxed font-semibold">
            Choose the monthly shipping package capacity that matches your dispatch speed. No setups, no lock-ins.
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {PRICING_PLANS.map((plan) => {
            return (
              <div
                key={plan.name}
                className={`relative bg-[#F9FAFB] rounded-[2.5rem] p-8 sm:p-10 border transition-all duration-300 flex flex-col justify-between ${
                  plan.popular 
                    ? 'border-[#FF5733] shadow-md shadow-orange-500/5 bg-white' 
                    : 'border-slate-100 shadow-sm hover:border-slate-200 hover:shadow-md'
                }`}
                id={`pricing-card-${plan.name.split(' ')[0].toLowerCase()}`}
              >
                {/* Popular Pill Accent */}
                {plan.popular && (
                  <div className="absolute top-0 right-10 -translate-y-1/2 bg-[#FF5733] text-white px-4 py-1.5 rounded-full text-[10px] font-bold uppercase tracking-widest flex items-center space-x-1 shadow-lg shadow-orange-500/20">
                    <Sparkles className="w-3.5 h-3.5 text-white" />
                    <span>Most Requested</span>
                  </div>
                )}

                <div>
                  {/* Category Plan Header */}
                  <span className="text-[10px] font-extrabold text-[#FF5733] uppercase tracking-widest">
                    {plan.name}
                  </span>
                  
                  {/* Core Price label */}
                  <div className="flex items-baseline mt-4 mb-2">
                    <span className="text-4xl sm:text-5xl font-extrabold text-slate-800 tracking-tight">{plan.price}</span>
                    <span className="text-slate-400 text-xs font-bold ml-2">/ {plan.period}</span>
                  </div>
                  
                  <p className="text-[10px] text-slate-400 font-bold mb-6 uppercase tracking-wider">Carbon-offset operations included</p>

                  {/* Plan Description paragraph */}
                  <p className="text-xs sm:text-sm font-semibold text-slate-500 leading-relaxed min-h-[50px] mb-6">
                    {plan.description}
                  </p>

                  <hr className="border-slate-100 my-6" />

                  {/* Dispatch parameters */}
                  <div className="space-y-3 mb-6">
                    <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none">Courier Capacity</h4>
                    {plan.limits.map((limit, idx) => (
                      <div key={idx} className="flex items-start space-x-2 text-xs font-semibold text-slate-600">
                        <span className="text-[#FF5733] shrink-0 font-bold">•</span>
                        <span>{limit}</span>
                      </div>
                    ))}
                  </div>

                  <hr className="border-slate-100 my-6" />

                  {/* Core features listing */}
                  <div className="space-y-3 mb-8">
                    <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none">SLA Specifications</h4>
                    {plan.features.map((feature, idx) => (
                      <div key={idx} className="flex items-start space-x-2.5 text-xs text-slate-600 font-semibold">
                        <Check className="w-4 h-4 text-[#FF5733] shrink-0 mt-0.5" />
                        <span>{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Card CTA Trigger */}
                <button
                  onClick={() => handleSelectPlan(plan)}
                  className={`w-full py-4 rounded-full font-bold transition-all duration-300 active:scale-95 text-center text-xs uppercase tracking-widest cursor-pointer ${
                    plan.popular
                      ? 'bg-[#FF5733] text-white hover:bg-[#E64A19] shadow-md shadow-orange-500/10 hover:shadow-lg hover:shadow-orange-500/25'
                      : 'bg-white hover:bg-slate-50 text-slate-700 border border-slate-250 hover:border-slate-300 shadow-sm'
                  }`}
                  id={`btn-select-${plan.name.split(' ')[0].toLowerCase()}`}
                >
                  {plan.ctaText}
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Plan Checkout Modal */}
      <AnimatePresence>
        {selectedPlan && (
          <div className="fixed inset-0 z-50 flex items-center justify-center px-4 font-sans">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedPlan(null)}
              className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 30 }}
              className="relative w-full max-w-md bg-white rounded-3xl overflow-hidden shadow-2xl z-10 border border-slate-100 p-8 text-slate-800"
              id="checkout-modal"
            >
              <button
                onClick={() => setSelectedPlan(null)}
                className="absolute top-4 right-4 p-2.5 rounded-full bg-slate-50 text-slate-400 hover:text-slate-700 transition-colors cursor-pointer text-xs font-bold"
                id="btn-close-checkout"
              >
                <X className="w-4 h-4" />
              </button>

              <AnimatePresence mode="wait">
                {!checkoutComplete ? (
                  <motion.div
                    key="step-checkout"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <div className="text-center mb-6">
                      <div className="w-12 h-12 bg-orange-50 text-[#FF5733] rounded-2xl flex items-center justify-center mx-auto mb-3">
                        <HeartHandshake className="w-5 h-5" />
                      </div>
                      <h3 className="text-lg font-extrabold text-slate-900">Configure Billing Gateway</h3>
                      <p className="text-xs text-slate-500 font-semibold mt-1">Setup route subscription for <strong>{selectedPlan.name}</strong></p>
                    </div>

                    {/* Order total info */}
                    <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100 mb-6 flex items-center justify-between">
                      <div>
                        <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider leading-none">Starting Rate</p>
                        <p className="text-base font-extrabold text-slate-850 mt-2">{selectedPlan.price} <span className="text-xs text-slate-400 font-normal">/ {selectedPlan.period}</span></p>
                      </div>
                      {promoApplied && (
                        <div className="text-right">
                          <span className="text-[9px] font-bold text-emerald-600 bg-emerald-50 px-2.5 py-1 rounded-full uppercase leading-none">20% Off Code Applied</span>
                          <p className="text-xs font-bold text-slate-400 line-through mt-2">{selectedPlan.price}</p>
                        </div>
                      )}
                    </div>

                    {/* Promo input field */}
                    <form onSubmit={handleApplyPromo} className="flex gap-2 mb-6">
                      <input
                        type="text"
                        placeholder="Enter Code (e.g., SMART20)"
                        value={promoCode}
                        onChange={(e) => setPromoCode(e.target.value)}
                        className="flex-1 px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-xs font-semibold focus:outline-none focus:border-[#FF5733] text-slate-800 placeholder-slate-400"
                        id="promo-input"
                      />
                      <button
                        type="submit"
                        className="px-5 py-3 bg-slate-900 hover:bg-slate-850 text-white rounded-full text-xs font-extrabold uppercase tracking-wider cursor-pointer"
                        id="btn-apply-promo"
                      >
                        Apply
                      </button>
                    </form>

                    {/* Next Steps CTA */}
                    <button
                      onClick={() => setCheckoutComplete(true)}
                      className="w-full py-4 bg-[#FF5733] hover:bg-[#E64A19] text-white font-extrabold rounded-full shadow-md shadow-orange-500/15 hover:shadow-lg hover:shadow-orange-500/25 flex items-center justify-center space-x-2 text-xs uppercase tracking-widest cursor-pointer"
                      id="btn-confirm-checkout"
                    >
                      <span>Proceed to Secure Checkout</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    <p className="text-[9px] text-slate-400 text-center mt-4 font-bold uppercase tracking-wider">Secured by 256-bit automated encryption.</p>
                  </motion.div>
                ) : (
                  <motion.div
                    key="step-complete"
                    initial={{ opacity: 0, scale: 0.97 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="text-center py-6"
                  >
                    <div className="w-14 h-14 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm shadow-emerald-555">
                      <CheckCircle className="w-7 h-7" />
                    </div>
                    <h3 className="text-lg font-extrabold text-slate-900">Application Received</h3>
                    <p className="text-xs text-slate-500 font-semibold mt-2 max-w-sm mx-auto leading-relaxed">
                      SLA Gateway setup completely successful! Our route-engineer will drop a dispatch reservation panel inside your email in under 12 minutes.
                    </p>

                    <button
                      onClick={() => {
                        setSelectedPlan(null);
                        setCheckoutComplete(false);
                      }}
                      className="mt-6 px-8 py-3 bg-slate-900 hover:bg-slate-850 text-white font-extrabold text-xs uppercase tracking-widest rounded-full transition-all"
                    >
                      Done
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
