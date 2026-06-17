import React from "react";
import { Network, Mail, Globe, Radio } from "lucide-react";

export default function NetworkModulePanel({ data }: { data: any }) {
  return (
    <div className="w-full h-full flex flex-col justify-between z-10">
      {/* Top Header Section */}
      <div className="w-full flex justify-between items-center">
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-[#10b981]" />
          <span className="font-mono text-[9px] text-white/40 tracking-widest uppercase font-bold">
            {data.headerLabel}
          </span>
        </div>
        <span className="text-[10px] text-white/20 font-mono tracking-wider font-semibold">
          {data.version}
        </span>
      </div>

      {/* Network Radar Visualization */}
      <div className="relative w-full flex-1 flex flex-col items-center justify-center py-6 select-none">
        <div className="relative w-40 h-40 flex items-center justify-center overflow-hidden rounded-full">
          {/* Radar lines */}
          <div className="absolute inset-0 rounded-full border border-[#10b981]/20" />
          <div className="absolute inset-8 rounded-full border border-[#10b981]/20" />
          <div className="absolute inset-16 rounded-full border border-[#10b981]/20" />
          
          {/* Radar sweep */}
          <div className="absolute top-1/2 left-1/2 w-20 h-20 origin-top-left bg-gradient-to-br from-[#10b981]/40 to-transparent animate-[spin_4s_linear_infinite]" />

          {/* Central glowing core */}
          <div className="relative w-16 h-16 rounded-full bg-[#0c0b0e] border border-[#10b981]/50 flex items-center justify-center shadow-[0_0_40px_rgba(16,185,129,0.35)] z-10">
            <Radio className="w-6 h-6 text-[#10b981] animate-pulse" />
          </div>
        </div>

        <div className="mt-8 text-center space-y-1.5 z-10">
          <h3 className="font-mono text-xs text-white/95 tracking-widest uppercase font-bold">
            {data.title}
          </h3>
          <p className="text-[9px] text-white/40 font-mono">
            Status: <span className="text-[#10b981] font-semibold animate-pulse">{data.status}</span>
          </p>
        </div>
      </div>

      {/* Systems Diagnostics */}
      <div className="w-full space-y-2.5 border-t border-white/5 pt-4 font-mono text-[9px] text-white/30">
        <div className="flex justify-between items-center">
          <span className="flex items-center gap-1.5"><Network className="w-3.5 h-3.5 text-[#10b981]/70" /> SYSTEM</span>
          <span className="text-white/60">{data.system}</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="flex items-center gap-1.5"><Mail className="w-3.5 h-3.5 text-[#10b981]/70" /> DATASOURCE</span>
          <span className="text-white/60">{data.datasource}</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="flex items-center gap-1.5"><Globe className="w-3.5 h-3.5 text-[#10b981]/70" /> LATENCY</span>
          <span className="text-[#10b981]">{data.latency}</span>
        </div>
      </div>
    </div>
  );
}
