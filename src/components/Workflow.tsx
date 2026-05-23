import React from 'react';
import { ClipboardCheck, MapPin, Boxes, Navigation, CheckCircle2, ArrowRight } from 'lucide-react';
import { WORKFLOW_STEPS } from '../data';

export default function Workflow() {
  const getIcon = (iconName: string) => {
    const cls = "w-6 h-6 text-[#FF5733] group-hover:scale-110 transition-transform duration-300";
    switch (iconName) {
      case 'ClipboardCheck': return <ClipboardCheck className={cls} />;
      case 'MapPin': return <MapPin className={cls} />;
      case 'Boxes': return <Boxes className={cls} />;
      case 'Navigation': return <Navigation className={cls} />;
      case 'CheckCircle2': return <CheckCircle2 className={cls} />;
      default: return <ClipboardCheck className={cls} />;
    }
  };

  return (
    <section id="workflow" className="py-24 bg-[#F9FAFB] relative overflow-hidden border-b border-slate-100">
      {/* Structural background details */}
      <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-[#FF5733]/10 to-transparent -translate-y-1/2 z-0 hidden lg:block" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20">
          <span className="text-xs font-bold tracking-widest text-[#FF5733] bg-orange-100 px-3.5 py-1.5 rounded-full uppercase shadow-sm">
            Operational Blueprint
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight mt-6 text-slate-900">
            How SmartRoute Runs
          </h2>
          <p className="text-slate-500 mt-4 text-sm sm:text-base leading-relaxed font-semibold">
            Our step-by-step physical and digital handling pipeline designed to move items effortlessly with optimal safety checks.
          </p>
        </div>

        {/* Workflow Infographic Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 relative">
          {WORKFLOW_STEPS.map((step, idx) => {
            return (
              <div 
                key={step.number} 
                className="group flex flex-col items-center text-center relative"
                id={`workflow-step-${step.number}`}
              >
                {/* Step Circular Badge Frame */}
                <div className="relative mb-6">
                  {/* Step index overlay */}
                  <span className="absolute -top-3.5 -right-3.5 w-7 h-7 bg-slate-900 text-white flex items-center justify-center rounded-xl text-xs font-mono font-black border-2 border-white shadow-md">
                    {step.number}
                  </span>

                  {/* Icon Circular container */}
                  <div className="w-20 h-20 rounded-2xl bg-white border border-slate-100 group-hover:border-[#FF5733] flex items-center justify-center shadow-sm hover:shadow-md transition-all duration-300">
                    {getIcon(step.icon)}
                  </div>
                </div>

                {/* Arrow connector for large desktop only (excluding the final card) */}
                {idx < WORKFLOW_STEPS.length - 1 && (
                  <div className="hidden lg:block absolute top-10 left-[75%] translate-x-2.5 text-[#FF5733]/30 pointer-events-none">
                    <ArrowRight className="w-6 h-6 animate-pulse" />
                  </div>
                )}

                {/* Text specifics */}
                <h3 className="text-sm font-extrabold text-slate-800 group-hover:text-[#FF5733] transition-colors duration-200">
                  {step.title}
                </h3>
                <p className="text-xs text-slate-500 font-semibold leading-relaxed max-w-[190px] mt-2.5">
                  {step.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
