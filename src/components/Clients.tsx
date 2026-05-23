import React from 'react';
import { Layers, Command, Cpu, Compass, Activity, Shield } from 'lucide-react';

export default function Clients() {
  const corporateLogos = [
    { name: "Apex Global", icon: Layers, text: "APEXGLOBAL" },
    { name: "Vanguard Tech", icon: Command, text: "VANGUARD" },
    { name: "Aura Commerce", icon: Cpu, text: "AURA_ECOM" },
    { name: "BioPharma Lab", icon: Activity, text: "BIOPHARMA" },
    { name: "Luxe Furnish", icon: Compass, text: "LUXEFURN" },
    { name: "St. Jude Clinic", icon: Shield, text: "STJUDE_MED" }
  ];

  return (
    <section className="py-12 bg-[#F9FAFB] border-y border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-[10px] font-mono font-black uppercase text-gray-400 tracking-widest mb-8">
          Trusted by High-Velocity Enterprise Networks
        </p>

        {/* Corporate Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6 md:gap-8 items-center justify-items-center">
          {corporateLogos.map((logo, idx) => {
            const Icon = logo.icon;
            return (
              <div 
                key={idx}
                className="flex items-center space-x-2 grayscale opacity-45 hover:grayscale-0 hover:opacity-100 transition-all duration-300 group cursor-pointer"
                title={`Official Shipping Partner under SLA for ${logo.name}`}
              >
                <div className="p-2 bg-transparent text-[#333333] group-hover:text-[#FF5733] transition-colors duration-200">
                  <Icon className="w-5 h-5" />
                </div>
                <span className="text-xs font-mono font-extrabold tracking-widest text-gray-600 group-hover:text-[#333333] transition-colors">
                  {logo.text}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
