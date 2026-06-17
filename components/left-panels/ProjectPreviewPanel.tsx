import React from "react";
import * as LucideIcons from "lucide-react";

export default function ProjectPreviewPanel({ project, data, activeProjectIdx }: { project: any, data: any, activeProjectIdx: number }) {
  const Icon = (LucideIcons as any)[project.icon] || LucideIcons.FileText;
  const SecondaryIcon = (LucideIcons as any)[project.secondaryIcon] || LucideIcons.FileText;
  
  return (
    <div className="w-full h-full flex flex-col justify-between z-10">
      {/* Top panel */}
      <div className="w-full flex justify-between items-center">
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-[#6b38d4]" />
          <span className="font-mono text-[9px] text-white/40 tracking-widest uppercase font-bold">
            Project Frame {activeProjectIdx + 1}
          </span>
        </div>
        <span className="text-[10px] text-[#8455ef] font-mono tracking-wider font-semibold">
          ACTIVE
        </span>
      </div>

      {/* Center Ring Graphic */}
      <div className="flex-1 flex flex-col items-center justify-center py-6">
        <div className="w-40 h-40 rounded-full border border-white/5 flex items-center justify-center relative">
          <div className="absolute w-32 h-32 rounded-full border border-dashed border-white/10 animate-[spin_50s_linear_infinite]" />
          <div className="absolute w-20 h-20 rounded-full bg-[#111012] border border-[#6b38d4]/30 flex items-center justify-center shadow-[0_0_25px_rgba(107,56,212,0.15)]">
            <Icon className="w-7 h-7 text-[#8455ef]/80" />
          </div>
        </div>

        <div className="mt-8 text-center space-y-1.5">
          <span className="inline-flex items-center px-3 py-1 text-[8px] font-extrabold uppercase tracking-wider text-white bg-[#6b38d4] rounded-full border border-[#8455ef]">
            {project.category}
          </span>
          <h2 className="text-2xl font-extrabold text-white mt-2 font-bricolage tracking-tight leading-none">
            {project.title}
          </h2>
          <div className="flex justify-center gap-2 mt-2 text-white/50">
            <Icon className="w-4 h-4" />
            <SecondaryIcon className="w-4 h-4" />
          </div>
        </div>
      </div>

      {/* Bottom Diagnostics panel */}
      <div className="w-full flex justify-between items-center text-white/20 font-mono text-[8px] border-t border-white/5 pt-4">
        <span>{data.systemLabel}</span>
        <span>{data.moduleLabel}</span>
      </div>
    </div>
  );
}
