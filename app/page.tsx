"use client";

import React, { useState, useRef, useEffect } from "react";
import {
  Mic,
  FileText,
  ArrowRight,
  ArrowLeft,
  Send,
  Sparkles,
  Clock,
  Database,
  Cpu,
  Plane,
  Globe,
  Network,
  Sliders,
  Eye,
  Gamepad2,
  Activity,
  GraduationCap,
  Award,
  Languages,
  Mail,
  MapPin,
  ChevronLeft,
  ChevronRight
} from "lucide-react";

const Github = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    width="24"
    height="24"
    stroke="currentColor"
    strokeWidth="2"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

const Linkedin = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    viewBox="0 0 24 24"
    width="24"
    height="24"
    stroke="currentColor"
    strokeWidth="2"
    fill="none"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect width="4" height="12" x="2" y="9" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

interface Message {
  sender: "user" | "clone";
  text: string;
  timestamp: string;
}

const SUGGESTIONS = [
  "Leadership style?",
  "Experience with React?",
  "Complex problem solved?",
];

const BOT_RESPONSES: Record<string, string> = {
  "leadership style":
    "I practice empathetic, clear, and enablement-focused leadership. I prioritize mentoring developers, establishing solid engineering practices (like TDD, CI/CD, and robust code reviews), and aligning the engineering team's focus with overall product and business objectives.",
  "experience with react":
    "I have over 8 years of experience building high-performance web applications with React. I've designed scalable state management architectures, optimized complex component renders, and authored reusable component libraries used by multi-disciplinary teams.",
  "complex problem solved":
    "At Emirates, I led the redesign of a high-throughput booking engine flow. By introducing distributed caching, optimizing Next.js server-side data fetching, and restructuring the rendering path, we reduced the time-to-interactive by 40% and handled peak booking loads seamlessly.",
};

const DEFAULT_RESPONSE =
  "I am Animesh's digital clone. Ask me about my leadership style, experience with React, or a complex problem I solved!";

const PROJECTS = [
  {
    title: "Emirates Digital",
    category: "FLIGHT INTERFACE",
    icon: Plane,
    secondaryIcon: Globe,
    roleTitle: "Lead Frontend Engineer",
    sectionHeader: "PROFESSIONAL HISTORY",
    description: "Architected and scaled the passenger booking flow and check-in portals for Emirates Digital. Leading a team of 8 engineers, we modernized a legacy codebase into a high-performance, modular system. Our primary goal was to ensure absolute reliability under extreme traffic spikes while drastically improving visual loading metrics globally.",
    responsibilities: [
      "Led a team of 8 frontend developers in building highly modular React components integrated with Adobe Experience Manager (AEM).",
      "Spearheaded the migration of monolithic landing pages to a micro-frontend architecture, decoupling critical checkout paths.",
      "Introduced automated performance gating in the CI/CD pipeline, preventing regression in Largest Contentful Paint (LCP)."
    ],
    challenges: [
      "Legacy Integration: Connecting brand-new React micro-frontends with legacy booking systems required crafting a robust state-synchronization bridge.",
      "Global Accessibility & SEO: Supporting 30+ locales and strict WCAG AA compliance was achieved by building custom accessible UI design tokens."
    ],
    tech: ["REACT.JS", "TYPESCRIPT", "MICRO-FRONTENDS", "AEM", "REDUX"]
  },
  {
    title: "Skill Constellation",
    category: "DATA VISUALIZATION",
    icon: Network,
    secondaryIcon: Sparkles,
    roleTitle: "Interactive Constellation Developer",
    sectionHeader: "GRAPHICS & VISION",
    description: "A dynamic, WebGL-based skill graph visualization mapped to represent semantic relations between frontend, backend, and cloud skills. Rather than a standard list, this tool allows potential clients and recruiters to explore my technical stack interactively, displaying node proximity based on real project experience.",
    responsibilities: [
      "Authored custom vertex and fragment shaders in GLSL to animate thousands of nodes and linkages at 60fps.",
      "Created a state-driven layout engine utilizing React Three Fiber and Zustand to handle real-time search queries and node expansions.",
      "Engineered physics-based simulation algorithms to calculate node placement and drag responses dynamically."
    ],
    challenges: [
      "Performance Bottlenecks: Rendering 500+ interconnected nodes with text labels in 3D caused frame drops. Solved by implementing GPU-accelerated instanced mesh rendering and canvas-overlay text rendering.",
      "Responsive Scale: Ensuring the 3D space scaled correctly on mobile viewports was solved with dynamic orthographic camera adjustment based on screen aspect ratios."
    ],
    tech: ["THREE.JS", "WEBGL", "GLSL SHADERS", "REACT THREE FIBER", "ZUSTAND"]
  },
  {
    title: "Kraken Color Corrector",
    category: "CREATIVE IMAGING",
    icon: Sliders,
    secondaryIcon: Eye,
    roleTitle: "GPU Shader Developer",
    sectionHeader: "CREATIVE PIPELINE",
    description: "A high-performance GPU-accelerated web color correction utility designed for designers and content creators. Designed to assist content creators with rapid preview editing, it allows users to import 4K image assets, apply custom LUTs (Look-Up Tables), and adjust fine grading parameters without any server-side processing.",
    responsibilities: [
      "Designed and implemented fragment shaders for instant, GPU-driven calculations of contrast, saturation, exposure, and tone mapping.",
      "Built a custom binary LUT parser in JavaScript that decodes .cube files directly inside Web Workers, keeping the UI completely thread-safe.",
      "Created a canvas drawing pipeline that manages active textures and offscreen buffers for low-latency rendering."
    ],
    challenges: [
      "Main-Thread Freezing: Parsing large 3D LUT tables (up to 33x33x33 arrays) froze the user interface. Solved by offloading the entire parser to Web Workers and using Transferable Objects for zero-copy memory performance.",
      "Color Accuracy: Browser-specific color rendering profiles caused variations in final output image exports. Resolved by applying canvas color-space management parameters."
    ],
    tech: ["WEBGL", "GLSL", "WEB WORKERS", "HTML5 CANVAS", "REACT"]
  },
  {
    title: "Ball Balance Game",
    category: "PHYSICS ENGINE",
    icon: Gamepad2,
    secondaryIcon: Activity,
    roleTitle: "Lead Game Engineer",
    sectionHeader: "GAME DEVELOPMENT",
    description: "A custom 2D physics engine sandbox and game built from scratch using HTML5 Canvas. Designed to demonstrate rigid-body collision dynamics, gravity vector manipulation, and responsive mobile sensory integration in pure JavaScript.",
    responsibilities: [
      "Programmed a custom mathematical vector library and impulse-based collision response solver for elastic and inelastic body dynamics.",
      "Implemented mobile device sensor tracking utilizing the DeviceOrientation API to dynamically adjust gravity vectors based on real-world device tilt.",
      "Designed interactive game loops, audio nodes using Web Audio API, and progressive level-design frameworks."
    ],
    challenges: [
      "Tunneling Effect: High-velocity particles passed straight through boundaries due to discrete collision detection. Solved by implementing continuous collision detection (Swept AABB) algorithms.",
      "Frame Rate Stability: Varied device display refresh rates (60Hz to 120Hz) caused inconsistent game speeds. Resolved by implementing delta-time delta scaling across all physics updates."
    ],
    tech: ["HTML5 CANVAS", "JAVASCRIPT", "PHYSICS ENGINE", "WEB AUDIO API"]
  }
];

export default function Home() {
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: "clone",
      text: "Neural Clone V1.2 loaded. Ask me anything about Animesh's experience, background, or availability.",
      timestamp: "14:47",
    },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [isChatActive, setIsChatActive] = useState(false);
  const [activeTab, setActiveTab] = useState<"home" | "resume">("home");
  const [activeHeaderTab, setActiveHeaderTab] = useState<"home" | "experience" | "projects" | "contact">("home");
  const [activeProjectIdx, setActiveProjectIdx] = useState(0);

  const chatEndRef = useRef<HTMLDivElement>(null);

  // Resume Section Refs
  const resumeProfileRef = useRef<HTMLDivElement>(null);
  const resumeExperienceRef = useRef<HTMLDivElement>(null);
  const resumeProjectsRef = useRef<HTMLDivElement>(null);
  const resumeContactRef = useRef<HTMLDivElement>(null);

  const scrollToProjects = () => {
    const projectsTop = resumeProjectsRef.current?.offsetTop || 0;
    window.scrollTo({ top: projectsTop - 80, behavior: "smooth" });
  };

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  // Sync scroll position on Resume page with active nav tab indicator
  useEffect(() => {
    if (activeTab === "home") {
      Promise.resolve().then(() => {
        setActiveHeaderTab((prev) => (prev !== "home" ? "home" : prev));
      });
      return;
    }

    const handleScroll = () => {
      const scrollPos = window.scrollY + 220; // Offset threshold

      const experienceTop = resumeExperienceRef.current?.offsetTop || 0;
      const projectsTop = resumeProjectsRef.current?.offsetTop || 0;
      const contactTop = resumeContactRef.current?.offsetTop || 0;

      setActiveHeaderTab((prev) => {
        const isAtBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 100;
        let newTab: "home" | "experience" | "projects" | "contact" = "experience";

        if (isAtBottom) {
          newTab = "contact";
        } else if (scrollPos >= contactTop && contactTop > 0) {
          newTab = "contact";
        } else if (scrollPos >= projectsTop && projectsTop > 0) {
          newTab = "projects";
        } else if (scrollPos >= experienceTop && experienceTop > 0) {
          newTab = "experience";
        }

        return prev !== newTab ? newTab : prev;
      });
    };

    window.addEventListener("scroll", handleScroll);
    Promise.resolve().then(handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [activeTab]);

  const handleSendMessage = (text: string) => {
    if (!text.trim()) return;

    const newMessages: Message[] = [
      ...messages,
      {
        sender: "user",
        text,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      },
    ];
    setMessages(newMessages);
    setInputValue("");
    setIsTyping(true);
    setIsChatActive(true);

    // Simulate typing and responding
    setTimeout(() => {
      const normalizedQuery = text.toLowerCase().trim().replace(/[?.]$/g, "");
      let responseText = BOT_RESPONSES[normalizedQuery];

      if (!responseText) {
        const keys = Object.keys(BOT_RESPONSES);
        const matchedKey = keys.find((key) => normalizedQuery.includes(key) || key.includes(normalizedQuery));
        responseText = matchedKey ? BOT_RESPONSES[matchedKey] : DEFAULT_RESPONSE;
      }

      setMessages((prev) => [
        ...prev,
        {
          sender: "clone",
          text: responseText,
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        },
      ]);
      setIsTyping(false);
    }, 1000);
  };

  const handleTabClick = (tab: "home" | "resume" | "experience" | "projects" | "contact") => {
    if (tab === "home") {
      setActiveTab("home");
      setIsChatActive(false);
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      setActiveTab("resume");
      setTimeout(() => {
        if (tab === "resume") {
          window.scrollTo({ top: 0, behavior: "smooth" });
        } else if (tab === "experience") {
          resumeExperienceRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
        } else if (tab === "projects") {
          resumeProjectsRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
        } else if (tab === "contact") {
          resumeContactRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }, 80);
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#fff8f5] selection:bg-[#6b38d4]/20 selection:text-[#6b38d4]">

      {/* GLOBAL HEADER: Unified Navigation */}
      {activeTab === "resume" && (
        <header className="fixed top-0 left-0 right-0 h-20 z-50 flex items-center justify-between px-6 md:px-12 shrink-0 select-none border-b border-[#e7e5e4]/10 lg:border-b-0">
          {/* Split Background elements */}
          <div className="absolute inset-0 flex pointer-events-none -z-10">
            <div className="w-full lg:w-[40%] bg-[#fff8f5]/90 backdrop-blur-md lg:bg-[#09080a] lg:backdrop-blur-none border-b border-[#e7e5e4] lg:border-b-0 lg:border-r lg:border-white/5" />
            <div className="hidden lg:block lg:w-[60%] bg-[#fff8f5]/90 backdrop-blur-md border-b border-[#e7e5e4]" />
          </div>

          <div className="w-full flex items-center justify-between lg:grid lg:grid-cols-[40%_60%] h-full">
            <div className="flex items-center">
              <div
                onClick={() => handleTabClick("home")}
                className="font-bricolage font-extrabold text-xl text-[#1e1b19] lg:text-white tracking-tight cursor-pointer hover:opacity-80 transition-opacity"
              >
                Animesh Bhardwaj
              </div>
            </div>

            <div className="flex items-center justify-end lg:justify-between h-full lg:pl-12">
              {/* Desktop Navbar tabs */}
              <nav className="hidden md:flex items-center gap-8 font-sans text-xs font-semibold text-[#1e1b19]/60 uppercase tracking-widest">
                <button
                  onClick={() => handleTabClick("home")}
                  className={`relative py-2.5 transition-colors hover:text-[#1e1b19] cursor-pointer ${activeHeaderTab === "home" ? "text-[#1e1b19]" : ""
                    }`}
                >
                  Home
                  {activeHeaderTab === "home" && (
                    <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-[#6b38d4]" />
                  )}
                </button>
                <button
                  onClick={() => handleTabClick("experience")}
                  className={`relative py-2.5 transition-colors hover:text-[#1e1b19] cursor-pointer ${activeHeaderTab === "experience" ? "text-[#1e1b19]" : ""
                    }`}
                >
                  Experience
                  {activeHeaderTab === "experience" && (
                    <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-[#6b38d4]" />
                  )}
                </button>
                <button
                  onClick={() => handleTabClick("projects")}
                  className={`relative py-2.5 transition-colors hover:text-[#1e1b19] cursor-pointer ${activeHeaderTab === "projects" ? "text-[#1e1b19]" : ""
                    }`}
                >
                  Projects
                  {activeHeaderTab === "projects" && (
                    <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-[#6b38d4]" />
                  )}
                </button>
                <button
                  onClick={() => handleTabClick("contact")}
                  className={`relative py-2.5 transition-colors hover:text-[#1e1b19] cursor-pointer ${activeHeaderTab === "contact" ? "text-[#1e1b19]" : ""
                    }`}
                >
                  Contact
                  {activeHeaderTab === "contact" && (
                    <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-[#6b38d4]" />
                  )}
                </button>
              </nav>

              {/* ATS-friendly Download Badge */}
              <div className="flex items-center gap-4">
                <a
                  href="/animesh_bhardwaj.pdf"
                  download
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-bold text-white bg-[#6b38d4] hover:bg-[#5516be] rounded-lg transition-colors shadow-xs cursor-pointer"
                >
                  Download Resume
                  <span className="bg-white/20 text-[9px] uppercase tracking-wider px-2 py-0.5 rounded font-mono font-bold">
                    ATS-FRIENDLY
                  </span>
                </a>
              </div>
            </div>
          </div>
        </header>
      )}

      {/* VIEW CONDITIONAL RENDERING */}
      {activeTab === "home" ? (

        /* HOME PAGE VIEW (Split AI Clone Dashboard) */
        <div className="flex flex-col lg:flex-row min-h-screen">

          {/* LEFT PANEL: Solid Dark Column */}
          <section className="relative w-full lg:w-[40%] bg-[#09080a] flex flex-col justify-between items-center p-8 lg:p-12 min-h-[300px] lg:min-h-screen border-b lg:border-b-0 lg:border-r border-white/5 overflow-hidden">
            {/* Glow ambient effect */}
            <div className="absolute inset-0 flex items-center justify-center overflow-hidden pointer-events-none opacity-30">
              <div className="w-[300px] h-[300px] rounded-full bg-[#6b38d4]/10 blur-[80px] animate-pulse" />
              <div className="absolute w-[150px] h-[150px] rounded-full bg-[#8455ef]/5 blur-[40px]" />
            </div>

            {/* Top Header Section */}
            <div className="w-full flex justify-between items-center z-10">
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#6b38d4]" />
                <span className="font-mono text-[9px] text-white/40 tracking-widest uppercase font-bold">
                  Neural Engine Active
                </span>
              </div>
              <span className="text-[10px] text-white/20 font-mono tracking-wider font-semibold">
                V1.2.0
              </span>
            </div>

            {/* Glowing Neural Visualization */}
            <div className="relative w-full flex-1 flex flex-col items-center justify-center py-12 lg:py-6 select-none z-10">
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
                  Animesh.AI
                </h3>
                <p className="text-[9px] text-white/40 font-mono">
                  Status: <span className="text-[#10b981] font-semibold">Operational</span>
                </p>
              </div>
            </div>

            {/* Systems Diagnostics */}
            <div className="w-full max-w-xs space-y-2.5 border-t border-white/5 pt-6 font-mono text-[9px] text-white/30 z-10">
              <div className="flex justify-between items-center">
                <span className="flex items-center gap-1.5"><Cpu className="w-3.5 h-3.5 text-[#8455ef]/70" /> SYSTEM</span>
                <span className="text-white/60">CLONE_AGENT</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="flex items-center gap-1.5"><Database className="w-3.5 h-3.5 text-[#8455ef]/70" /> DATASOURCE</span>
                <span className="text-white/60">RESUME_V2</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5 text-[#8455ef]/70" /> LATENCY</span>
                <span className="text-[#10b981]">0.4s (STABLE)</span>
              </div>
            </div>
          </section>

          {/* RIGHT PANEL: Light/Tactile Editorial Profile & Chatbot */}
          <main className={`w-full lg:w-[60%] flex flex-col bg-[#fff8f5] transition-all duration-500 ease-in-out ${isChatActive
            ? "h-screen lg:h-screen overflow-hidden"
            : "min-h-screen"
            }`}>
            {/* STICKY CHAT HEADER (active inside chatbot mode) */}
            {isChatActive && (
              <header className="w-full flex items-center justify-between px-6 py-4 border-b border-[#e7e5e4] bg-[#fff8f5]/90 backdrop-blur-md sticky top-0 z-10 animate-fade-in shrink-0">
                <div className="flex items-center gap-3">
                  <button
                    onClick={() => {
                      setIsChatActive(false);
                      setInputValue("");
                      setMessages([
                        {
                          sender: "clone",
                          text: "Neural Clone V1.2 loaded. Ask me anything about Animesh's experience, background, or availability.",
                          timestamp: "14:47",
                        },
                      ]);
                    }}
                    className="p-1.5 rounded-full hover:bg-[#1e1b19]/5 text-[#1e1b19]/60 hover:text-[#1e1b19] transition-all duration-200 active:scale-95 cursor-pointer"
                    title="Back to Profile"
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                  <div className="flex items-center gap-2">
                    <span className="font-bricolage font-bold text-lg text-[#1e1b19] tracking-tight">
                      Animesh
                    </span>
                    <span className="flex h-2 w-2 relative">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#10b981] opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-[#10b981]"></span>
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => handleTabClick("resume")}
                  className="inline-flex items-center gap-1.5 px-4 py-1.5 text-xs font-bold text-[#6b38d4] bg-[#6b38d4]/5 border border-[#6b38d4]/10 rounded-full hover:bg-[#6b38d4]/10 transition-colors"
                >
                  <FileText className="w-3.5 h-3.5" />
                  Resume
                </button>
              </header>
            )}

            {/* CONTAINER FOR VIEWS */}
            <div className={`flex-1 flex flex-col min-h-0 ${isChatActive ? "overflow-hidden" : ""}`}>

              {/* PROFILE VIEW (collapses in Chat Active mode) */}
              <div className={`transition-all duration-500 ease-in-out origin-top ${isChatActive
                ? "h-0 opacity-0 overflow-hidden pointer-events-none p-0 m-0"
                : "opacity-100 p-6 md:p-16 lg:p-24 w-full"
                }`}>
                <div className="max-w-xl mx-auto w-full space-y-8">
                  {/* Hero Header */}
                  <div>
                    <h1 className="text-5xl md:text-[56px] font-extrabold tracking-tight text-[#1e1b19] leading-[1.05] font-bricolage tracking-tighter">
                      Animesh<br />Bhardwaj
                    </h1>
                    <div className="flex flex-wrap items-center gap-2.5 mt-4 text-xs font-semibold text-[#1e1b19]/60 font-mono tracking-wider">
                      <span>Senior Technical Lead</span>
                      <span className="text-[#1e1b19]/30">•</span>
                      <span className="inline-flex items-center px-3 py-1 text-[9px] font-bold uppercase tracking-wider text-[#6b38d4] bg-[#6b38d4]/5 rounded-full border border-[#6b38d4]/20">
                        Currently at Emirates Group
                      </span>
                    </div>
                    <p className="text-sm md:text-base text-[#1e1b19]/70 leading-relaxed font-sans mt-6">
                      Building scalable and user-friendly web and mobile applications while leading high-performance engineering teams. Expert in React, Next.js, and Three.js.
                    </p>
                  </div>

                  {/* Explore Section */}
                  <div className="space-y-4">
                    <h2 className="font-mono text-[10px] text-[#1e1b19]/40 uppercase tracking-widest font-bold">
                      Explore My Experience
                    </h2>
                    {/* Resume Card */}
                    <div className="border border-[#e7e5e4] bg-white rounded-2xl p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-xs">
                      <div className="flex items-center gap-4">
                        <div className="p-3 bg-[#6b38d4]/5 rounded-xl border border-[#6b38d4]/10">
                          <FileText className="w-5 h-5 text-[#6b38d4]" strokeWidth={1.5} />
                        </div>
                        <div>
                          <h3 className="font-bold text-sm text-[#1e1b19]">
                            Read My Resume
                          </h3>
                          <p className="text-xs text-[#1e1b19]/50 mt-0.5">
                            Core skills, work history, and major technical achievements.
                          </p>
                        </div>
                      </div>
                      <button
                        onClick={() => handleTabClick("resume")}
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-5 py-2 text-xs font-bold text-[#6b38d4] bg-[#6b38d4]/5 border border-[#6b38d4]/10 rounded-full hover:bg-[#6b38d4]/10 transition-colors cursor-pointer"
                      >
                        View Resume <ArrowRight className="w-3.5 h-3.5" strokeWidth={2} />
                      </button>
                    </div>
                  </div>

                  {/* OR Divider */}
                  <div className="flex justify-center my-4">
                    <span className="font-mono text-xs text-[#1e1b19]/30 uppercase tracking-widest font-semibold">or</span>
                  </div>
                </div>
              </div>

              {/* CHAT INTERFACE AREA (fills height in Chat Active mode) */}
              <div className={`flex-1 flex flex-col min-h-0 ${isChatActive
                ? "p-4 md:p-6 lg:p-8 max-w-2xl mx-auto w-full h-full"
                : "max-w-xl mx-auto w-full px-6 pb-12 mt-6"
                }`}>

                {/* Scrollable Message History */}
                {isChatActive && (
                  <div className="flex-1 overflow-y-auto custom-scrollbar space-y-6 pr-2 mb-4 animate-fade-in">
                    {messages.map((msg, index) => (
                      <div
                        key={index}
                        className={`flex flex-col max-w-[85%] animate-fade-in ${msg.sender === "user" ? "ml-auto items-end" : "items-start"
                          }`}
                      >
                        <div
                          className={`p-4 text-sm rounded-2xl leading-relaxed shadow-xs ${msg.sender === "user"
                            ? "bg-[#6b38d4] text-white border border-[#5516be]"
                            : "bg-white border border-[#e7e5e4] text-[#1e1b19]"
                            }`}
                        >
                          {msg.text}
                        </div>
                        <span className="text-[9px] text-[#1e1b19]/40 mt-1.5 px-1 font-mono">
                          {msg.timestamp}
                        </span>
                      </div>
                    ))}

                    {isTyping && (
                      <div className="flex items-center gap-1.5 bg-white border border-[#e7e5e4] p-4 rounded-2xl w-20 shadow-xs">
                        <span className="w-1.5 h-1.5 bg-[#6b38d4]/40 rounded-full animate-[bounce_1s_infinite_100ms]" />
                        <span className="w-1.5 h-1.5 bg-[#6b38d4]/60 rounded-full animate-[bounce_1s_infinite_200ms]" />
                        <span className="w-1.5 h-1.5 bg-[#6b38d4]/80 rounded-full animate-[bounce_1s_infinite_300ms]" />
                      </div>
                    )}
                    <div ref={chatEndRef} />
                  </div>
                )}

                {/* Suggestions Header & Chips always on top of the input form */}
                <div className="space-y-3 mb-4 w-full shrink-0">
                  <div className="flex justify-center">
                    <span className="font-mono text-[9px] uppercase tracking-widest text-[#1e1b19]/40 font-bold">
                      Ask AI Animesh Anything
                    </span>
                  </div>
                  <div className="flex flex-wrap justify-center gap-2.5">
                    {SUGGESTIONS.map((suggestion, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => {
                          setIsChatActive(true);
                          handleSendMessage(suggestion);
                        }}
                        className="inline-flex items-center px-4 py-2 text-xs font-medium text-[#1e1b19]/80 bg-white border border-dashed border-[#cbc3d7] rounded-full hover:bg-[#1e1b19]/5 active:scale-[0.97] transition-all cursor-pointer select-none"
                      >
                        {suggestion}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Interactive Form Input Box */}
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    setIsChatActive(true);
                    handleSendMessage(inputValue);
                  }}
                  onClick={() => setIsChatActive(true)}
                  className="bg-white border border-[#e7e5e4] rounded-2xl p-4 shadow-xs w-full shrink-0 animate-fade-in"
                >
                  {/* Top Window Control Row */}
                  <div className="flex items-center justify-between border-b border-[#e7e5e4]/45 pb-3 mb-3">
                    <div className="flex gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-[#1e1b19]/10" />
                      <span className="w-2 h-2 rounded-full bg-[#1e1b19]/10" />
                      <span className="w-2 h-2 rounded-full bg-[#1e1b19]/10" />
                    </div>
                    <span className="font-mono text-[9px] text-[#1e1b19]/40 uppercase tracking-widest font-bold">
                      Neural Interface V1.2
                    </span>
                  </div>

                  {/* Input Text Area */}
                  <div className="w-full mb-3">
                    <textarea
                      rows={isChatActive ? 2 : 1}
                      value={inputValue}
                      onChange={(e) => setInputValue(e.target.value)}
                      onFocus={() => setIsChatActive(true)}
                      placeholder="Message AI Animesh..."
                      className="w-full bg-transparent text-sm text-[#1e1b19] placeholder-[#1e1b19]/40 outline-none resize-none font-sans"
                      onKeyDown={(e) => {
                        if (e.key === "Enter" && !e.shiftKey) {
                          e.preventDefault();
                          setIsChatActive(true);
                          handleSendMessage(inputValue);
                        }
                      }}
                    />
                  </div>

                  {/* Bottom Control Row */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3 text-[#1e1b19]/35">
                      <button type="button" className="hover:text-[#6b38d4] transition-colors cursor-pointer">
                        <Mic className="w-4 h-4" strokeWidth={2} />
                      </button>
                      <button type="button" className="hover:text-[#6b38d4] transition-colors cursor-pointer">
                        <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4" />
                        </svg>
                      </button>
                    </div>
                    <button
                      type="submit"
                      disabled={!inputValue.trim()}
                      className="inline-flex items-center justify-center w-8 h-8 rounded-xl bg-[#6b38d4] hover:bg-[#8455ef] text-white disabled:opacity-40 disabled:cursor-not-allowed transition-all active:scale-95 cursor-pointer shadow-xs"
                    >
                      <Send className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </form>

                {/* Bottom trained indicator */}
                {!isChatActive && (
                  <div className="flex justify-center mt-4 animate-fade-in">
                    <span className="font-mono text-[9px] text-[#1e1b19]/40 uppercase tracking-widest font-bold">
                      * Trained on verified career data
                    </span>
                  </div>
                )}
              </div>
            </div>
          </main>
        </div>
      ) : (

        /* RESUME & PROJECTS TEMPLATE VIEW */
        <div className="flex flex-col lg:flex-row min-h-screen pt-20 bg-[#fff8f5]">

          {/* LEFT PANEL: Solid Dark Column (Fixed on desktop) */}
          <section className="relative w-full lg:w-[40%] lg:h-[calc(100vh-5rem)] lg:sticky lg:top-20 bg-[#09080a] flex flex-col justify-between items-center p-8 lg:p-12 min-h-[300px] lg:min-h-0 border-b lg:border-b-0 lg:border-r border-white/5 overflow-hidden shrink-0 select-none">
            {/* Glow ambient effect */}
            <div className="absolute inset-0 flex items-center justify-center overflow-hidden pointer-events-none opacity-30">
              <div className="w-[300px] h-[300px] rounded-full bg-[#6b38d4]/10 blur-[80px] animate-pulse" />
              <div className="absolute w-[150px] h-[150px] rounded-full bg-[#8455ef]/5 blur-[40px]" />
            </div>

            {activeHeaderTab === "projects" ? (
              // Display active project's interactive preview card in the left panel on desktop
              (() => {
                const project = PROJECTS[activeProjectIdx];
                const Icon = project.icon;
                const SecondaryIcon = project.secondaryIcon;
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
                      <span>SYSTEM: READY</span>
                      <span>MODULE: STITCH_V2</span>
                    </div>
                  </div>
                );
              })()
            ) : (
              // Display Neural Clone holographic graphic
              <>
                {/* Top Header Section */}
                <div className="w-full flex justify-between items-center z-10">
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#6b38d4]" />
                    <span className="font-mono text-[9px] text-white/40 tracking-widest uppercase font-bold">
                      Neural Engine Active
                    </span>
                  </div>
                  <span className="text-[10px] text-white/20 font-mono tracking-wider font-semibold">
                    V1.2.0
                  </span>
                </div>

                {/* Glowing Neural Visualization */}
                <div className="relative w-full flex-1 flex flex-col items-center justify-center py-6 select-none z-10">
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
                      Animesh.AI
                    </h3>
                    <p className="text-[9px] text-white/40 font-mono">
                      Status: <span className="text-[#10b981] font-semibold">Operational</span>
                    </p>
                  </div>
                </div>

                {/* Systems Diagnostics */}
                <div className="w-full max-w-xs space-y-2.5 border-t border-white/5 pt-6 font-mono text-[9px] text-white/30 z-10">
                  <div className="flex justify-between items-center">
                    <span className="flex items-center gap-1.5"><Cpu className="w-3.5 h-3.5 text-[#8455ef]/70" /> SYSTEM</span>
                    <span className="text-white/60">CLONE_AGENT</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="flex items-center gap-1.5"><Database className="w-3.5 h-3.5 text-[#8455ef]/70" /> DATASOURCE</span>
                    <span className="text-white/60">RESUME_V2</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="flex items-center gap-1.5"><Clock className="w-3.5 h-3.5 text-[#8455ef]/70" /> LATENCY</span>
                    <span className="text-[#10b981]">0.4s (STABLE)</span>
                  </div>
                </div>
              </>
            )}
          </section>

          {/* RIGHT PANEL: Scrollable Resume details */}
          <main className="w-full lg:w-[60%] bg-[#fff8f5] lg:pl-16 lg:pr-20 py-12 px-6 space-y-24">

            {/* Section 1: Profile Summary & Header */}
            <section ref={resumeProfileRef} className="space-y-12 animate-fade-in">
              <div className="border-b border-[#e7e5e4] pb-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div className="space-y-3">
                  <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-[#1e1b19] font-bricolage tracking-tighter">
                    Animesh Bhardwaj
                  </h1>
                  <p className="text-base md:text-lg font-semibold text-[#6b38d4] font-sans">
                    Software Engineer & Creative Technologist
                  </p>
                </div>


              </div>

              {/* Grid content */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-12 lg:gap-16">

                {/* Profile detail */}
                <div className="lg:col-span-2 space-y-6">
                  <h2 className="text-xl font-extrabold text-[#1e1b19] border-b border-[#e7e5e4] pb-2 font-bricolage uppercase tracking-wider">
                    Profile
                  </h2>
                  <p className="text-sm md:text-base text-[#1e1b19]/70 leading-relaxed font-sans">
                    A product-minded engineer bridging the gap between sophisticated design and robust architecture. Specializing in high-performance web systems and generative interfaces that prioritize the tactile experience. Driven by the philosophy of minimalism and the precision of editorial design.
                  </p>

                  {/* Honors & Awards */}
                  <div className="space-y-4 pt-4">
                    <h3 className="text-xs uppercase tracking-widest text-[#1e1b19]/40 font-mono font-bold">
                      Honors & Awards
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="bg-white border border-[#e7e5e4] rounded-xl p-4 space-y-2">
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#6b38d4]/5 text-[#6b38d4] border border-[#6b38d4]/10">
                          <Award className="w-3 h-3" /> Silver Najm Award
                        </span>
                        <p className="text-xs text-[#1e1b19]/70 leading-relaxed font-sans">
                          Recognized for outstanding technical contribution and performance optimization at Emirates Group.
                        </p>
                      </div>
                      <div className="bg-white border border-[#e7e5e4] rounded-xl p-4 space-y-2">
                        <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#6b38d4]/5 text-[#6b38d4] border border-[#6b38d4]/10">
                          <Award className="w-3 h-3" /> Product Innovator
                        </span>
                        <p className="text-xs text-[#1e1b19]/70 leading-relaxed font-sans">
                          Awarded for designing and launching high-performance interactive prototype frameworks.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Metadata details */}
                <div className="space-y-8">
                  {/* Skills */}
                  <div className="space-y-4">
                    <h2 className="text-sm font-extrabold text-[#1e1b19] border-b border-[#e7e5e4] pb-2 font-bricolage uppercase tracking-wider">
                      Areas of Expertise
                    </h2>
                    <div className="flex flex-wrap gap-2">
                      {["React.js", "Next.js", "WebGL", "TypeScript", "Vanilla CSS", "Node.js", "UI/UX Design", "Performance Optimization", "Micro-Frontends"].map((skill, idx) => (
                        <span key={idx} className="px-2.5 py-1 text-[11px] font-medium font-mono uppercase bg-white border border-[#e7e5e4] text-[#1e1b19]/80 rounded shadow-2xs">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Education */}
                  <div className="space-y-3">
                    <h2 className="text-sm font-extrabold text-[#1e1b19] border-b border-[#e7e5e4] pb-2 font-bricolage uppercase tracking-wider">
                      Education
                    </h2>
                    <div className="space-y-1">
                      <span className="flex items-center gap-1.5 text-xs font-bold text-[#1e1b19]/90">
                        <GraduationCap className="w-4 h-4 text-[#6b38d4]" /> B.S. Computer Science
                      </span>
                      <p className="text-xs text-[#1e1b19]/50 font-semibold pl-5">
                        University of Technology • Class of 2019
                      </p>
                    </div>
                  </div>

                  {/* Languages */}
                  <div className="space-y-3">
                    <h2 className="text-sm font-extrabold text-[#1e1b19] border-b border-[#e7e5e4] pb-2 font-bricolage uppercase tracking-wider">
                      Languages
                    </h2>
                    <div className="grid grid-cols-2 gap-2 text-xs pl-1">
                      <div className="flex items-center gap-1.5 text-[#1e1b19]/80">
                        <Languages className="w-3.5 h-3.5 text-[#6b38d4]" /> <span>English (Native)</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-[#1e1b19]/80">
                        <Languages className="w-3.5 h-3.5 text-[#6b38d4]" /> <span>Hindi (Fluent)</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Section 2: Experience timeline */}
            <section ref={resumeExperienceRef} className="space-y-8 pt-8">
              <div className="border-b border-[#e7e5e4] pb-4">
                <span className="font-mono text-[10px] text-[#1e1b19]/40 uppercase tracking-widest font-bold">
                  Curriculum Vitae
                </span>
                <h2 className="text-3xl md:text-4xl font-extrabold text-[#1e1b19] font-bricolage tracking-tight mt-1">
                  Professional Narrative.
                </h2>
                <p className="text-sm md:text-base text-[#1e1b19]/60 max-w-2xl mt-2 font-sans leading-relaxed">
                  A technical deep dive into a career built on robust architecture, team leadership, and a relentless pursuit of performance excellence in the digital landscape.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
                {/* Philosophy (Sticky left box) */}
                <div className="bg-[#6b38d4]/5 border border-[#6b38d4]/10 rounded-2xl p-6 lg:p-8 space-y-6 lg:sticky lg:top-28">
                  <span className="font-mono text-[9px] text-[#6b38d4] uppercase tracking-widest font-bold">
                    Philosophy
                  </span>
                  <p className="text-sm text-[#1e1b19] italic font-medium leading-relaxed font-sans">
                    &ldquo;Leadership isn&apos;t about control; it&apos;s about creating an environment where excellence becomes inevitable.&rdquo;
                  </p>

                  <div className="space-y-3 pt-2">
                    <div className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#6b38d4]" />
                      <span className="text-[11px] font-bold text-[#1e1b19]/80 uppercase tracking-wide">Performance Driven</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#6b38d4]" />
                      <span className="text-[11px] font-bold text-[#1e1b19]/80 uppercase tracking-wide">UI Collaboration</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#6b38d4]" />
                      <span className="text-[11px] font-bold text-[#1e1b19]/80 uppercase tracking-wide">Strategic Leadership</span>
                    </div>
                  </div>
                </div>

                {/* Timeline */}
                <div className="lg:col-span-2 space-y-12 pl-0 lg:pl-8 border-l-0 lg:border-l border-[#e7e5e4]">
                  {/* Experience 1 */}
                  <div className="space-y-4 relative">
                    <div className="hidden lg:block absolute -left-[41px] top-1.5 w-4.5 h-4.5 rounded-full bg-[#fff8f5] border-4 border-[#6b38d4]" />

                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div>
                        <span className="font-mono text-[10px] text-[#6b38d4] uppercase tracking-widest font-bold">
                          Executive
                        </span>
                        <h3 className="text-xl font-extrabold text-[#1e1b19] font-bricolage">
                          Sr. Technical Lead
                        </h3>
                        <p className="text-xs text-[#1e1b19]/60 font-semibold mt-0.5">
                          Coforge (Emirates Team)
                        </p>
                      </div>
                      <span className="inline-flex text-xs font-mono font-bold bg-[#1e1b19]/5 border border-[#e7e5e4] text-[#1e1b19]/80 px-2.5 py-1 rounded-full w-fit">
                        2021 — PRESENT
                      </span>
                    </div>

                    <div className="space-y-3 text-sm text-[#1e1b19]/70 leading-relaxed font-sans">
                      <p>
                        <strong>Team Management & Strategy:</strong> Leading a team of 8 developers on the Emirates digital ecosystem, specializing in high-performance React architectures and AEM integrations.
                      </p>
                      <p>
                        <strong>Performance Optimization:</strong> Achieved 40% improvement in FCP through strategic optimization of micro-frontend modules and asset orchestration.
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-2 pt-2">
                      {["REACT.JS", "TYPESCRIPT", "MICRO-FRONTENDS", "AEM", "REDUX"].map((tag, idx) => (
                        <span key={idx} className="px-2 py-0.5 text-[10px] font-bold font-mono uppercase bg-[#6b38d4]/5 text-[#6b38d4] rounded border border-[#6b38d4]/10">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Experience 2 */}
                  <div className="space-y-4 relative">
                    <div className="hidden lg:block absolute -left-[41px] top-1.5 w-4.5 h-4.5 rounded-full bg-[#fff8f5] border-4 border-[#cbc3d7]" />

                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div>
                        <span className="font-mono text-[10px] text-[#1e1b19]/40 uppercase tracking-widest font-bold">
                          Engineering
                        </span>
                        <h3 className="text-xl font-extrabold text-[#1e1b19] font-bricolage">
                          Assistant Team Lead
                        </h3>
                        <p className="text-xs text-[#1e1b19]/60 font-semibold mt-0.5">
                          Hexabit
                        </p>
                      </div>
                      <span className="inline-flex text-xs font-mono font-bold bg-[#1e1b19]/5 border border-[#e7e5e4] text-[#1e1b19]/80 px-2.5 py-1 rounded-full w-fit">
                        2019 — 2021
                      </span>
                    </div>

                    <div className="space-y-3 text-sm text-[#1e1b19]/70 leading-relaxed font-sans">
                      <p>
                        <strong>Scalable Architecture:</strong> Led the architectural redesign of multiple high-traffic SaaS products, securing 99.9% uptime and streamlining front-to-back integration paths.
                      </p>
                      <p>
                        <strong>Mentorship & Security:</strong> Directly mentored junior and mid-level engineers, instilling strict secure coding guidelines, automated linting, and unit testing requirements.
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-2 pt-2">
                      {["NODE.JS", "ANGULAR", "AWS", "DOCKER", "REST APIS"].map((tag, idx) => (
                        <span key={idx} className="px-2 py-0.5 text-[10px] font-bold font-mono uppercase bg-[#1e1b19]/5 text-[#1e1b19]/60 rounded border border-[#e7e5e4]">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* Section 3: Projects (Sticky Scroll Section) */}
            <section ref={resumeProjectsRef} className="space-y-8 pt-8 relative">
              <div className="sticky top-20 bg-[#fff8f5] z-20 pt-4 pb-4 border-b border-[#e7e5e4] flex justify-between items-end transition-all">
                <div>
                  <span className="font-mono text-[10px] text-[#1e1b19]/40 uppercase tracking-widest font-bold">
                    Portfolio Prototypes
                  </span>
                  <h2 className="text-3xl md:text-4xl font-extrabold text-[#1e1b19] font-bricolage tracking-tight mt-1">
                    Projects Showcase.
                  </h2>
                </div>

                {/* Arrow navigation buttons */}
                <div className="flex gap-2 mb-1">
                  <button
                    onClick={() => {
                      setActiveProjectIdx(prev => (prev > 0 ? prev - 1 : PROJECTS.length - 1));
                      scrollToProjects();
                    }}
                    className="p-2.5 rounded-full border border-[#e7e5e4] hover:bg-[#1e1b19]/5 transition-colors cursor-pointer text-[#1e1b19]/75 flex items-center justify-center"
                    aria-label="Previous Project"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => {
                      setActiveProjectIdx(prev => (prev < PROJECTS.length - 1 ? prev + 1 : 0));
                      scrollToProjects();
                    }}
                    className="p-2.5 rounded-full border border-[#e7e5e4] hover:bg-[#1e1b19]/5 transition-colors cursor-pointer text-[#1e1b19]/75 flex items-center justify-center"
                    aria-label="Next Project"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Horizontal Slider container */}
              <div className="relative mt-8 overflow-hidden w-full">
                <div
                  className="flex transition-transform duration-500 ease-in-out"
                  style={{ transform: `translateX(-${activeProjectIdx * 100}%)` }}
                >
                  {PROJECTS.map((project, idx) => {
                    const Icon = project.icon;
                    return (
                      <div
                        key={idx}
                        className="w-full shrink-0 flex flex-col gap-8 pr-4"
                      >
                        {/* Inline card for Mobile only (hidden on desktop) */}
                        <div className="w-full lg:hidden h-[300px] bg-[#1c1a1e] rounded-3xl flex flex-col justify-between p-6 relative overflow-hidden shadow-md">
                          <div className="absolute inset-0 bg-gradient-to-tr from-[#6b38d4]/15 via-transparent to-transparent pointer-events-none" />
                          <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:24px_24px]" />

                          <div className="w-full flex justify-between items-center z-10">
                            <span className="font-mono text-[9px] text-white/30 tracking-widest uppercase font-bold">
                              Interactive Frame {idx + 1}
                            </span>
                            <span className="text-[10px] text-[#8455ef] font-mono tracking-wider font-semibold">
                              ACTIVE
                            </span>
                          </div>

                          <div className="flex-1 flex items-center justify-center z-10 relative">
                            <div className="w-32 h-32 rounded-full border border-white/5 flex items-center justify-center relative">
                              <div className="absolute w-26 h-26 rounded-full border border-dashed border-white/10 animate-[spin_50s_linear_infinite]" />
                              <div className="absolute w-16 h-16 rounded-full bg-[#111012] border border-[#6b38d4]/30 flex items-center justify-center shadow-[0_0_25px_rgba(107,56,212,0.15)]">
                                <Icon className="w-6 h-6 text-[#8455ef]/80" />
                              </div>
                            </div>
                          </div>

                          <div className="absolute right-6 top-1/2 -translate-y-1/2 flex flex-col items-end text-right z-20 pointer-events-none max-w-[160px]">
                            <span className="inline-flex items-center px-2 py-0.5 text-[8px] font-extrabold uppercase tracking-wider text-white bg-[#6b38d4] rounded-full border border-[#8455ef]">
                              {project.category}
                            </span>
                            <h2 className="text-xl font-extrabold text-white mt-1.5 font-bricolage tracking-tight leading-none drop-shadow-sm">
                              {project.title}
                            </h2>
                          </div>

                          <div className="w-full flex justify-between items-center z-10 text-white/20 font-mono text-[8px] border-t border-white/5 pt-3">
                            <span>SYSTEM: READY</span>
                            <span>MODULE: STITCH_V2</span>
                          </div>
                        </div>

                        {/* Project Details */}
                        <div className="space-y-6">
                          <div className="space-y-3">
                            <span className="font-mono text-[9px] text-[#6b38d4] uppercase tracking-widest font-bold">
                              {project.sectionHeader}
                            </span>
                            <h3 className="text-3xl lg:text-[40px] font-extrabold text-[#1e1b19] font-bricolage tracking-tight leading-none">
                              {project.roleTitle}
                            </h3>
                            <p className="text-sm text-[#1e1b19]/60 leading-relaxed font-sans font-medium">
                              {project.description}
                            </p>
                          </div>

                          {/* Role & Responsibilities */}
                          {project.responsibilities && (
                            <div className="space-y-3 pt-4">
                              <h4 className="font-mono text-xs uppercase text-[#6b38d4] tracking-widest font-extrabold flex items-center gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-[#6b38d4]" />
                                Role & Responsibilities
                              </h4>
                              <div className="space-y-4 border-l border-[#e7e5e4] pl-6 py-1">
                                {project.responsibilities.map((resp, rIdx) => (
                                  <div key={rIdx} className="relative space-y-1">
                                    <div className="absolute -left-[30px] top-1.5 w-2 h-2 rounded-full bg-[#6b38d4] border-2 border-[#fff8f5]" />
                                    <p className="text-xs md:text-sm text-[#1e1b19]/80 leading-relaxed font-medium">
                                      {resp}
                                    </p>
                                  </div>
                                ))}
                              </div>
                            </div>
                          )}

                          {/* Key Challenges & Solutions */}
                          {project.challenges && (
                            <div className="space-y-4 pt-4">
                              <h4 className="font-mono text-xs uppercase text-[#6b38d4] tracking-widest font-extrabold flex items-center gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-[#6b38d4]" />
                                Key Challenges & Solutions
                              </h4>
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {project.challenges.map((challenge, cIdx) => {
                                  const [title, desc] = challenge.split(": ");
                                  return (
                                    <div key={cIdx} className="bg-[#6b38d4]/5 border border-[#6b38d4]/10 rounded-2xl p-5 space-y-2">
                                      <span className="font-bold text-xs text-[#1e1b19] font-sans flex items-center gap-2">
                                        <span className="w-1.5 h-1.5 rounded-full bg-[#8455ef]" />
                                        {title}
                                      </span>
                                      <p className="text-xs text-[#1e1b19]/70 leading-relaxed font-medium">
                                        {desc}
                                      </p>
                                    </div>
                                  );
                                })}
                              </div>
                            </div>
                          )}

                          {/* Tech tags */}
                          <div className="flex flex-wrap gap-2 pt-2">
                            {project.tech.map((t, tIdx) => (
                              <span
                                key={tIdx}
                                className="px-2.5 py-1 text-[9px] font-bold font-mono uppercase tracking-wider bg-[#1e1b19]/5 text-[#1e1b19]/70 rounded border border-[#e7e5e4] shadow-2xs"
                              >
                                {t}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </section>

            {/* Section 4: Contact / Footer */}
            <section ref={resumeContactRef} className="border-t border-[#e7e5e4] pt-20 pb-8 text-center space-y-6">
              <h2 className="text-3xl font-extrabold text-[#1e1b19] font-bricolage tracking-tight">
                Let&apos;s Collaborate.
              </h2>
              <p className="text-sm text-[#1e1b19]/60 max-w-md mx-auto leading-relaxed">
                Whether you have a project idea, want to talk performance optimization, or just want to connect, feel free to reach out.
              </p>
              <div className="pt-2">
                <button
                  onClick={() => handleTabClick("home")}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-bold text-white bg-[#6b38d4] hover:bg-[#5516be] rounded-full transition-colors shadow-md cursor-pointer select-none"
                >
                  Chat with my AI Clone <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              <div className="flex justify-center gap-4 text-xs font-mono text-[#1e1b19]/50 pt-12">
                <a href="https://linkedin.com" className="hover:text-[#6b38d4] transition-colors">LinkedIn</a>
                <span>•</span>
                <a href="https://github.com" className="hover:text-[#6b38d4] transition-colors">GitHub</a>
                <span>•</span>
                <a href="https://twitter.com" className="hover:text-[#6b38d4] transition-colors">Twitter</a>
                <span>•</span>
                <a href="mailto:contact@animesh.me" className="hover:text-[#6b38d4] transition-colors">Email</a>
              </div>

              <div className="text-[10px] text-[#1e1b19]/40 font-mono pt-4">
                © {new Date().getFullYear()} Animesh Bhardwaj. Built with Tactile Minimalism.
              </div>
            </section>

          </main>
        </div>
      )}

    </div>
  );
}
