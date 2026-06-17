import React from "react";
import { Sparkles, Cpu, Database, Clock } from "lucide-react";

export default function NeuralClonePanel({ data }: { data: any }) {
  return (
    <div className="w-full h-full flex flex-col justify-between z-10">
      {/* Top Header Section */}
      <div className="w-full flex justify-between items-center">
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-[#6b38d4]" />
          <span className="font-mono text-[9px] text-white/40 tracking-widest uppercase font-bold">
            {data.headerLabel}
          </span>
        </div>
        <span className="text-[10px] text-white/20 font-mono tracking-wider font-semibold">
          {data.version}
        </span>
      </div>

      {/* Glowing Neural Visualization */}
      <div className="relative w-full flex-1 flex flex-col items-center justify-center py-6 select-none">
        <div className="relative w-40 h-40 flex items-center justify-center">
          {/* Concentric rings */}
          <div className="absolute inset-0 rounded-full border border-dashed border-[#6b38d4]/25 animate-[spin_40s_linear_infinite]" />
          <div className="absolute inset-4 rounded-full border border-dotted border-[#8455ef]/35 animate-[spin_20s_linear_infinite_reverse]" />
          <div className="absolute inset-8 rounded-full border border-dashed border-[#6b38d4]/40 animate-[spin_10s_linear_infinite]" />

          {/* Central glowing core */}
          <div className="relative w-16 h-16 rounded-full bg-[#0c0b0e] border border-[#6b38d4]/50 flex items-center justify-center shadow-[0_0_40px_rgba(107,56,212,0.35)]">
            <Sparkles className="w-6 h-6 text-[#8455ef]" />
          </div>
        </div>

        <div className="mt-8 text-center space-y-1.5">
          <h3 className="font-mono text-xs text-white/95 tracking-widest uppercase font-bold">
            {data.title}
          </h3>
          <p className="text-[9px] text-white/40 font-mono">
            Status: <span className="text-[#10b981] font-semibold">{data.status}</span>
          </p>
        </div>
      </div>

      {/* Systems Diagnostics */}
      <div className="w-full space-y-2.5 border-t border-white/5 pt-4 font-mono text-[9px] text-white/30">
        <div className="flex justify-between items-center">
          <span className="flex items-center gap-1.5"><Cpu className="w-3.5 h-3.5 text-[#8455ef]/70" /> SYSTEM</span>
          <span className="text-white/60">{data.system}</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="flex items-center gap-1.5"><Database className="w-3.5 h-3.5 text-[#8455ef]/70" /> DATASOURCE</span>
          <span className="text-white/60">{data.datasource}</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5 text-[#8455ef]/70" /> LATENCY</span>
          <span className="text-[#10b981]">{data.latency}</span>
        </div>
      </div>
    </div>
  );
}
