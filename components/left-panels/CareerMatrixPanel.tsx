import React from "react";
import { Briefcase, Activity, Database, Clock } from "lucide-react";

export default function CareerMatrixPanel({ data }: { data: any }) {
  return (
    <div className="w-full h-full flex flex-col justify-between z-10">
      {/* Top Header Section */}
      <div className="w-full flex justify-between items-center">
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-[#cbc3d7]" />
          <span className="font-mono text-[9px] text-white/40 tracking-widest uppercase font-bold">
            {data.headerLabel}
          </span>
        </div>
        <span className="text-[10px] text-white/20 font-mono tracking-wider font-semibold">
          {data.version}
        </span>
      </div>

      {/* Career Matrix Visualization */}
      <div className="relative w-full flex-1 flex flex-col items-center justify-center py-6 select-none">
        <div className="relative w-40 h-40 flex items-center justify-center">
          {/* Hexagonal/Matrix rings */}
          <div className="absolute inset-0 rounded-lg border border-dashed border-[#cbc3d7]/25 animate-[spin_30s_linear_infinite]" />
          <div className="absolute inset-4 rounded-lg border border-[#cbc3d7]/15 animate-[spin_15s_linear_infinite_reverse]" />
          
          {/* Nodes */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-[#cbc3d7]/40 rounded-full" />
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2 w-3 h-3 bg-[#cbc3d7]/40 rounded-full" />
          <div className="absolute left-0 top-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-[#cbc3d7]/40 rounded-full" />
          <div className="absolute right-0 top-1/2 translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-[#cbc3d7]/40 rounded-full" />

          {/* Central glowing core */}
          <div className="relative w-16 h-16 rounded-xl bg-[#0c0b0e] border border-[#cbc3d7]/50 flex items-center justify-center shadow-[0_0_40px_rgba(203,195,215,0.25)] rotate-45">
            <Briefcase className="w-6 h-6 text-[#cbc3d7] -rotate-45" />
          </div>
        </div>

        <div className="mt-8 text-center space-y-1.5">
          <h3 className="font-mono text-xs text-white/95 tracking-widest uppercase font-bold">
            {data.title}
          </h3>
          <p className="text-[9px] text-white/40 font-mono">
            Status: <span className="text-[#cbc3d7] font-semibold">{data.status}</span>
          </p>
        </div>
      </div>

      {/* Systems Diagnostics */}
      <div className="w-full space-y-2.5 border-t border-white/5 pt-4 font-mono text-[9px] text-white/30">
        <div className="flex justify-between items-center">
          <span className="flex items-center gap-1.5"><Activity className="w-3.5 h-3.5 text-[#cbc3d7]/70" /> SYSTEM</span>
          <span className="text-white/60">{data.system}</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="flex items-center gap-1.5"><Database className="w-3.5 h-3.5 text-[#cbc3d7]/70" /> DATASOURCE</span>
          <span className="text-white/60">{data.datasource}</span>
        </div>
        <div className="flex justify-between items-center">
          <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5 text-[#cbc3d7]/70" /> LATENCY</span>
          <span className="text-[#cbc3d7]">{data.latency}</span>
        </div>
      </div>
    </div>
  );
}
