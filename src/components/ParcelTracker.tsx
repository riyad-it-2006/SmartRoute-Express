import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, Loader2, Package, CheckCircle, ShieldAlert, Truck, ArrowRight, CornerDownRight, Smartphone, Calendar } from 'lucide-react';
import { MOCK_PARCELS } from '../data';
import { ParcelDetails } from '../types';

export default function ParcelTracker() {
  const [trackingId, setTrackingId] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [result, setResult] = useState<ParcelDetails | null>(null);
  const resultsRef = useRef<HTMLDivElement>(null);

  const handleTrack = (id: string) => {
    if (!id.trim()) return;
    setLoading(true);
    setError(false);
    setResult(null);

    // Simulated short network delay for realism
    setTimeout(() => {
      const match = MOCK_PARCELS[id.trim().toUpperCase()];
      if (match) {
        setResult(match);
        setError(false);
      } else {
        setError(true);
        setResult(null);
      }
      setLoading(false);

      // Scroll to result smoothly
      setTimeout(() => {
        resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }, 100);
    }, 900);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    handleTrack(trackingId);
  };

  const triggerPreset = (presetId: string) => {
    setTrackingId(presetId);
    handleTrack(presetId);
  };

  return (
    <section 
      id="tracking" 
      className="py-24 bg-[#F9FAFB] text-slate-800 relative overflow-hidden border-b border-slate-100"
    >
      {/* Decorative subtle vectors */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(255,87,51,0.03),transparent_50%)]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="bg-orange-100 text-[#FF5733] text-xs font-bold px-3.5 py-1.5 rounded-full uppercase tracking-widest shadow-sm">
            Live Route Console
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mt-6 text-slate-900">
            Live Parcel Routing Center
          </h2>
          <p className="text-slate-500 mt-4 text-sm sm:text-base leading-relaxed font-semibold">
            Track your parcel and view its scheduled operations, container checkpoints, and real-time transit telemetry.
          </p>
        </div>

        {/* Tracking Input Card */}
        <div className="max-w-3xl mx-auto bg-white p-6 sm:p-8 rounded-3xl border border-slate-100 shadow-xl shadow-slate-100/50">
          <form onSubmit={handleSearchSubmit} className="relative flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <input
                type="text"
                placeholder="Enter ID e.g., SR-2026-X, SR-829-FAST..."
                value={trackingId}
                onChange={(e) => setTrackingId(e.target.value)}
                className="w-full px-5 py-4 bg-slate-50 border border-slate-200 focus:border-[#FF5733] rounded-2xl text-slate-800 placeholder-slate-400 text-sm sm:text-base font-semibold focus:outline-none transition-all"
                id="tracker-input-field"
              />
              <Search className="w-5 h-5 text-slate-400 absolute right-4 top-4.5 pointer-events-none" />
            </div>
            
            <button
              type="submit"
              disabled={loading}
              className="px-8 py-4 bg-[#FF5733] hover:bg-[#E64A19] text-white font-extrabold rounded-full active:scale-95 transition-all shadow-md shadow-orange-500/15 hover:shadow-lg hover:shadow-orange-500/25 flex items-center justify-center space-x-2 disabled:opacity-80 uppercase tracking-widest text-xs shrink-0"
              id="tracker-submit-btn"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>Scanning...</span>
                </>
              ) : (
                <span>Track Route</span>
              )}
            </button>
          </form>

          {/* Quick Demo Presets */}
          <div className="mt-5 flex flex-wrap items-center gap-2.5 text-[10px] uppercase font-bold text-slate-400 tracking-wider">
            <span>Quick Demo Presets:</span>
            <button
              type="button"
              onClick={() => triggerPreset('SR-2026-X')}
              className="bg-slate-50 hover:bg-slate-100 text-slate-600 px-3 py-1.5 rounded-full border border-slate-150 transition-colors cursor-pointer font-mono font-bold"
            >
              SR-2026-X (Out for Delivery)
            </button>
            <button
              type="button"
              onClick={() => triggerPreset('SR-829-FAST')}
              className="bg-slate-50 hover:bg-slate-100 text-slate-600 px-3 py-1.5 rounded-full border border-slate-150 transition-colors cursor-pointer font-mono font-bold"
            >
              SR-829-FAST (In Transit)
            </button>
            <button
              type="button"
              onClick={() => triggerPreset('SR-404-DELIVERED')}
              className="bg-slate-50 hover:bg-slate-100 text-slate-600 px-3 py-1.5 rounded-full border border-slate-150 transition-colors cursor-pointer font-mono font-bold"
            >
              SR-404-DELIVERED (Delivered)
            </button>
          </div>
        </div>

        {/* Results Ref Hook Point */}
        <div ref={resultsRef} />

        {/* Dynamic Display Board */}
        <AnimatePresence mode="wait">
          {error && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="max-w-3xl mx-auto mt-8 bg-orange-50 border border-orange-100 p-5 rounded-2xl flex items-start space-x-3.5"
              id="tracker-error-alert"
            >
              <ShieldAlert className="w-5 h-5 text-[#FF5733] shrink-0 mt-0.5" />
              <div>
                <h4 className="text-sm font-bold text-slate-800">Tracking Code Unmatched</h4>
                <p className="text-xs text-slate-500 mt-1">
                  We could not locate route logs for that ID. Try searching for <strong className="text-[#FF5733] hover:underline cursor-pointer" onClick={() => triggerPreset('SR-2026-X')}>SR-2026-X</strong> (live demonstration mode).
                </p>
              </div>
            </motion.div>
          )}

          {result && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="max-w-4xl mx-auto mt-10 bg-white text-gray-800 rounded-3xl p-6 sm:p-8 shadow-2xl overflow-hidden border border-gray-100"
              id="tracker-results-board"
            >
              {/* Header Info Banner */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-gray-100">
                <div>
                  <div className="flex items-center space-x-2">
                    <span className="text-xs font-bold text-[#FF5733] bg-[#FF5733]/5 px-2.5 py-1 rounded-full uppercase font-mono tracking-wider">
                      Shipment Details
                    </span>
                    <span className="text-xs text-gray-400 font-mono">ID: {result.id}</span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-black text-gray-900 mt-1">
                    {result.type}
                  </h3>
                </div>
                
                <div className="bg-gray-50 border border-gray-100 p-3 rounded-2xl flex items-center space-x-3">
                  <div className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse shrink-0" />
                  <div className="text-left">
                    <p className="text-[10px] text-gray-400 uppercase font-bold tracking-wider leading-none">Status</p>
                    <p className="text-sm font-black text-gray-800 mt-1">{result.currentStatus}</p>
                  </div>
                </div>
              </div>

              {/* Transit Attributes Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 py-6 border-b border-gray-100 text-sm">
                <div>
                  <span className="text-xs font-semibold text-gray-400 uppercase tracking-wide">Origin Port</span>
                  <p className="font-extrabold text-gray-800 mt-0.5 truncate">{result.origin.split(',')[0]}</p>
                  <p className="text-[10px] text-gray-500 truncate">{result.origin.split(',')[1] || 'Hub Area'}</p>
                </div>
                <div>
                  <span className="text-xs font-semibold text-gray-400 uppercase tracking-wide">Recipient Hub</span>
                  <p className="font-extrabold text-gray-800 mt-0.5 truncate">{result.destination.split(',')[0]}</p>
                  <p className="text-[10px] text-gray-500 truncate">{result.destination.split(',')[1] || 'Hub Area'}</p>
                </div>
                <div>
                  <span className="text-xs font-semibold text-gray-400 uppercase tracking-wide">Cargo Weight</span>
                  <p className="font-extrabold text-gray-800 mt-0.5">{result.weight}</p>
                  <p className="text-[10px] text-gray-500">Premium Freight</p>
                </div>
                <div>
                  <span className="text-xs font-semibold text-gray-400 uppercase tracking-wide">Delivery ETA</span>
                  <p className="font-extrabold text-[#FF5733] mt-0.5">{result.estimatedDelivery}</p>
                  <p className="text-[10px] text-gray-500">On Schedule</p>
                </div>
              </div>

              {/* Detailed Progress Line (Timeline) */}
              <div className="pt-8">
                <h4 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-6 flex items-center space-x-2">
                  <CornerDownRight className="w-4 h-4 text-[#FF5733]" />
                  <span>Operational Route Telemetry</span>
                </h4>

                <div className="space-y-6 relative before:absolute before:inset-0 before:left-5 sm:before:left-7 before:w-0.5 before:bg-gray-100">
                  {result.steps.map((step, idx) => {
                    // Logic to set icons based on type
                    const getIcon = (status: string) => {
                      if (status.includes("Picked")) return <Package className="w-4.5 h-4.5" />;
                      if (status.includes("Sorting")) return <Smartphone className="w-4.5 h-4.5" />;
                      if (status.includes("Transit")) return <Truck className="w-4.5 h-4.5" />;
                      if (status.includes("Delivery")) return <Truck className="w-4.5 h-4.5 animate-bounce" />;
                      return <CheckCircle className="w-4.5 h-4.5" />;
                    };

                    return (
                      <div key={idx} className="flex items-start space-x-4 sm:space-x-6 relative">
                        {/* Bullet Icon */}
                        <div 
                          className={`w-10 h-10 sm:w-14 sm:h-14 rounded-2xl flex items-center justify-center shrink-0 border z-10 transition-all ${
                            step.completed
                              ? step.current
                                ? 'bg-[#FF5733] text-white border-[#FF5733] shadow-lg shadow-orange-500/25 scale-105'
                                : 'bg-emerald-500 text-white border-emerald-500'
                              : 'bg-white text-gray-300 border-slate-200'
                          }`}
                        >
                          {getIcon(step.status)}
                        </div>

                        {/* Step Details */}
                        <div className="flex-1 bg-gray-50/50 hover:bg-gray-50 p-4 rounded-2xl border border-gray-100 transition-all">
                          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                            <span 
                              className={`text-sm sm:text-base font-extrabold ${
                                step.completed 
                                  ? step.current 
                                    ? 'text-[#FF5733]' 
                                    : 'text-gray-900' 
                                  : 'text-gray-400'
                              }`}
                            >
                              {step.status}
                            </span>
                            <span className="text-[10px] sm:text-xs font-mono text-gray-400 flex items-center space-x-1">
                              <Calendar className="w-3.5 h-3.5 text-gray-400 inline" />
                              <span>{step.time}</span>
                            </span>
                          </div>
                          
                          <p className="text-xs sm:text-sm font-semibold text-gray-600 mt-1 bg-white p-2 rounded-xl border border-gray-100 mt-1.5 leading-relaxed">
                            {step.location}
                          </p>
                          <p className="text-xs text-gray-500 mt-1.5">
                            {step.description}
                          </p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
