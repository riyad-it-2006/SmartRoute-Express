import React, { useState } from 'react';
import { Smartphone, Sparkles, Navigation, Award, CheckCircle } from 'lucide-react';

export default function AppPromotion() {
  const [activeTab, setActiveTab] = useState<'track' | 'analytics'>('track');
  const [downloadMsg, setDownloadMsg] = useState<string | null>(null);

  const triggerDownload = (store: string) => {
    setDownloadMsg(`Initializing secure routing ticket to the ${store} companion app...`);
    setTimeout(() => {
      setDownloadMsg(null);
    }, 4000);
  };

  return (
    <section id="app-promo" className="py-24 bg-white relative overflow-hidden border-b border-slate-100 font-sans">
      {/* Background design elements */}
      <div className="absolute top-1/2 left-[-10%] w-[40rem] h-[40rem] rounded-full bg-orange-100/10 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 animate-fade-in">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Main Content Column */}
          <div className="lg:col-span-6 flex flex-col space-y-6 text-center lg:text-left">
            <span className="inline-flex items-center space-x-1.5 text-xs font-bold tracking-widest text-[#FF5733] bg-orange-100 px-4 py-1.5 rounded-full uppercase self-center lg:self-start shadow-sm">
              <Sparkles className="w-4 h-4 text-[#FF5733]" />
              <span>SmartRoute App Ecosystem</span>
            </span>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
              Manage Cargo from <br />Your Sovereign Pocket
            </h2>

            <p className="text-sm sm:text-base text-slate-500 leading-relaxed font-semibold max-w-2xl mx-auto lg:mx-0">
              Get our lightweight, feature-complete native mobile companion. Scan barcodes directly using your device camera, review route maps, and receive notifications on recipient handovers.
            </p>

            {/* Smart mini bullet lists */}
            <div className="space-y-3 pt-2">
              <div className="flex items-start justify-center lg:justify-start space-x-2.5">
                <CheckCircle className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                <span className="text-xs sm:text-sm text-slate-700 font-bold">1-Tap barcode camera scanner</span>
              </div>
              <div className="flex items-start justify-center lg:justify-start space-x-2.5">
                <CheckCircle className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                <span className="text-xs sm:text-sm text-slate-700 font-bold">Push notifications & instant courier chat</span>
              </div>
              <div className="flex items-start justify-center lg:justify-start space-x-2.5">
                <CheckCircle className="w-5 h-5 text-emerald-500 shrink-0 mt-0.5" />
                <span className="text-xs sm:text-sm text-slate-700 font-bold">In-app live route signatures storage</span>
              </div>
            </div>

            {/* Inline message banner */}
            {downloadMsg && (
              <div className="bg-slate-50 text-slate-600 border border-slate-200 text-xs py-3 px-4 rounded-xl font-bold tracking-wide animate-pulse">
                {downloadMsg}
              </div>
            )}

            {/* Styled Download buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-4">
              
              {/* Apple Store button */}
              <button
                onClick={() => triggerDownload("Apple App Store")}
                className="w-full sm:w-auto bg-slate-900 hover:bg-slate-800 text-white px-6 py-3.5 rounded-full flex items-center justify-center space-x-3 shadow-md hover:shadow-lg transition-all focus:outline-none cursor-pointer"
                id="apple-download-btn"
              >
                <Smartphone className="w-4 h-4 text-white" />
                <div className="text-left leading-none">
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Download on the</p>
                  <p className="text-xs font-extrabold mt-1">App Store</p>
                </div>
              </button>

              {/* Google Play store button */}
              <button
                onClick={() => triggerDownload("Google Play Store")}
                className="w-full sm:w-auto bg-slate-50 border border-slate-200 hover:bg-slate-100 text-slate-800 px-6 py-3.5 rounded-full flex items-center justify-center space-x-3 shadow-sm hover:shadow-md transition-all focus:outline-none cursor-pointer"
                id="google-download-btn"
              >
                <Smartphone className="w-4 h-4 text-[#FF5733]" />
                <div className="text-left leading-none">
                  <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">Get it on</p>
                  <p className="text-xs font-extrabold mt-1">Google Play</p>
                </div>
              </button>

            </div>
          </div>

          {/* Interactive Phone Frame Mockup Column */}
          <div className="lg:col-span-6 relative flex justify-center mt-8 lg:mt-0">
            {/* Soft decorative elements behind phone */}
            <div className="absolute top-[20%] right-[20%] w-[330px] h-[330px] rounded-[5rem] bg-orange-100/20 rotate-12 blur-xl pointer-events-none" />

            {/* Outer Case (Light UI Ceramic Minimalist case) */}
            <div className="relative w-[280px] h-[540px] rounded-[3.5rem] bg-white p-3 shadow-xl border border-slate-200 flex flex-col overflow-hidden">
              
              {/* Phone Speaker / Camera Notch */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-white border-b border-l border-r border-slate-100 rounded-b-2xl z-20 flex items-center justify-center">
                <div className="w-12 h-1 bg-slate-200 rounded-full mb-1" />
              </div>

              {/* Screen Canvas (Light UI Theme) */}
              <div className="flex-1 bg-slate-50 rounded-[2.8rem] overflow-hidden relative flex flex-col justify-between pt-8 pb-4 px-4 border border-slate-100">
                
                {/* Inside Screen Header */}
                <div>
                  <div className="flex items-center justify-between text-[9px] font-bold text-slate-400 pb-2 border-b border-slate-200 uppercase tracking-wider">
                    <span>SmartRoute Mobile</span>
                    <span>11:24 AM</span>
                  </div>

                  {/* Switch mockup tab buttons */}
                  <div className="flex bg-slate-100 p-0.5 rounded-xl text-[10px] font-bold mt-4 shadow-sm">
                    <button 
                      onClick={() => setActiveTab('track')}
                      className={`flex-1 py-1.5 rounded-lg text-center cursor-pointer transition-colors ${activeTab === 'track' ? 'bg-white shadow-xs text-[#FF5733]' : 'text-slate-500 hover:text-slate-700'}`}
                    >
                      Tracking
                    </button>
                    <button 
                      onClick={() => setActiveTab('analytics')}
                      className={`flex-1 py-1.5 rounded-lg text-center cursor-pointer transition-colors ${activeTab === 'analytics' ? 'bg-white shadow-xs text-[#FF5733]' : 'text-slate-500 hover:text-slate-700'}`}
                    >
                      Telemetry
                    </button>
                  </div>
                </div>

                {/* Simulated live visual dashboard details */}
                <div className="flex-1 py-4 flex flex-col justify-center">
                  
                  {activeTab === 'track' ? (
                    <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-xs space-y-3 text-left">
                      <div className="flex items-center justify-between">
                        <span className="text-[10px] bg-orange-50 text-[#FF5733] px-2.5 py-0.5 rounded-lg font-bold">Transit #2026</span>
                        <span className="text-[9px] text-slate-400 font-bold">99% SLA</span>
                      </div>
                      <div>
                        <p className="text-[11px] font-extrabold leading-none text-slate-800">En route to North-Side</p>
                        <p className="text-[9px] text-slate-400 font-semibold mt-1">ETA: 35 minutes</p>
                      </div>

                      {/* Vector loader visual trail */}
                      <div className="h-1 bg-slate-100 rounded-full relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-[65%] h-full bg-[#FF5733] rounded-full" />
                      </div>

                      {/* Small visual map mockup */}
                      <div className="h-16 rounded-xl bg-[#F9FAFB] border border-slate-100 relative overflow-hidden flex items-center justify-center">
                        <div className="absolute top-3 left-4 w-2 h-2 rounded-full bg-[#FF5733] animate-ping" />
                        <span className="text-[8px] font-bold text-slate-400 tracking-wider">MAP ACTIVE GRID</span>
                      </div>
                    </div>
                  ) : (
                    <div className="bg-white p-4 rounded-2xl border border-slate-100 shadow-xs space-y-3 text-left">
                      <span className="text-[9px] uppercase font-bold text-slate-400 leading-none tracking-wide">Weekly Dispatch</span>
                      <h4 className="text-base font-extrabold text-slate-800 mt-1">456 orders</h4>
                      
                      {/* Grid representation */}
                      <div className="grid grid-cols-7 gap-1 items-end pt-3 h-14">
                        <div className="h-[40%] bg-orange-200 rounded-sm" />
                        <div className="h-[55%] bg-orange-200 rounded-sm" />
                        <div className="h-[30%] bg-orange-200 rounded-sm" />
                        <div className="h-[75%] bg-orange-200 rounded-sm" />
                        <div className="h-[90%] bg-[#FF5733] rounded-sm" />
                        <div className="h-[60%] bg-orange-200 rounded-sm" />
                        <div className="h-[45%] bg-orange-200 rounded-sm" />
                      </div>

                      <div className="text-[9px] font-bold text-emerald-600 flex items-center space-x-1 mt-2">
                        <span>↑ 22.4% vs last week</span>
                      </div>
                    </div>
                  )}

                </div>

                {/* Inside Screen Footer */}
                <div className="text-center text-[9px] font-bold uppercase tracking-wider text-slate-300">
                  <span>SmartRoute Certified</span>
                </div>

              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
