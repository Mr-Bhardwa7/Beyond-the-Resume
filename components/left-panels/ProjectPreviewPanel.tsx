import React from "react";
import * as LucideIcons from "lucide-react";

export default function ProjectPreviewPanel({ project, data, activeProjectIdx }: { project: any, data: any, activeProjectIdx: number }) {
  const [isVideoPlaying, setIsVideoPlaying] = React.useState(false);
  const playerContainerRef = React.useRef<HTMLDivElement>(null);
  const ytPlayerRef = React.useRef<any>(null);

  React.useEffect(() => {
    if (!project.videoUrl) return;

    const extractVideoId = (url: string) => {
      const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=|\/shorts\/)([^#&?]*).*/;
      const match = url.match(regExp);
      return (match && match[2].length === 11) ? match[2] : null;
    };

    const videoId = extractVideoId(project.videoUrl) || project.videoUrl.split('/').pop();
    if (!videoId) return;

    const onPlayerStateChange = (event: any) => {
      // YT.PlayerState.PLAYING is 1
      if (event.data === 1) {
        setIsVideoPlaying(true);
      } else if (event.data === 0) {
        // YT.PlayerState.ENDED is 0
        // Restart the video to loop it
        event.target.playVideo();
      }
    };

    const initPlayer = () => {
      if (!playerContainerRef.current) return;

      ytPlayerRef.current = new (window as any).YT.Player(playerContainerRef.current, {
        videoId,
        playerVars: {
          autoplay: 1,
          controls: 0,
          mute: 1,
          playsinline: 1,
          rel: 0,
          modestbranding: 1,
          disablekb: 1,
          fs: 0,
          showinfo: 0
        },
        events: {
          onReady: (event: any) => {
            event.target.mute(); // Explicitly mute to prevent any audio glitches
            event.target.playVideo();
          },
          onStateChange: onPlayerStateChange
        }
      });
    };

    if (!(window as any).YT) {
      if (!(window as any).onYouTubeIframeAPIReadyCallbacks) {
        (window as any).onYouTubeIframeAPIReadyCallbacks = [];
      }
      (window as any).onYouTubeIframeAPIReadyCallbacks.push(initPlayer);

      if (!document.getElementById('yt-api-script')) {
        const tag = document.createElement('script');
        tag.id = 'yt-api-script';
        tag.src = "https://www.youtube.com/iframe_api";
        const firstScriptTag = document.getElementsByTagName('script')[0];
        firstScriptTag?.parentNode?.insertBefore(tag, firstScriptTag);

        (window as any).onYouTubeIframeAPIReady = () => {
          (window as any).onYouTubeIframeAPIReadyCallbacks.forEach((cb: any) => cb());
        };
      }
    } else if ((window as any).YT && (window as any).YT.Player) {
      initPlayer();
    }

    return () => {
      if (ytPlayerRef.current && typeof ytPlayerRef.current.destroy === 'function') {
        ytPlayerRef.current.destroy();
        ytPlayerRef.current = null;
      }
      setIsVideoPlaying(false);
    };
  }, [project.videoUrl]);

  if (project.videoUrl) {
    const isShort = project.videoUrl.includes('/shorts/');
    const aspectClasses = isShort
      ? "w-[max(100cqw,56.25cqh)] h-[max(177.77cqw,100cqh)]"
      : "w-[max(100cqw,177.77cqh)] h-[max(56.25cqw,100cqh)]";

    return (
      <div key={project.videoUrl} className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none z-10 bg-black [container-type:size]">
        <div
          className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 border-0 ${aspectClasses} pointer-events-none transition-opacity duration-1000 ${isVideoPlaying ? 'opacity-100' : 'opacity-0'}`}
        >
          <div ref={playerContainerRef} className="w-full h-full pointer-events-none" />
        </div>
      </div>
    );
  }

  const Icon = (LucideIcons as any)[project.icon] || LucideIcons.FileText;
  const SecondaryIcon = (LucideIcons as any)[project.secondaryIcon] || LucideIcons.FileText;

  return (
    <div className="w-full h-full flex flex-col justify-between z-10 relative overflow-hidden rounded-2xl">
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
      <div className="flex-1 flex flex-col items-center justify-center py-6 w-full relative">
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
