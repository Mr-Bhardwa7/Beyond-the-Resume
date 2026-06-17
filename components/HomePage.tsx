
"use client";

import React, { useState, useRef, useEffect } from "react";
import {
  Mic, FileText, ArrowRight, ArrowLeft, Send, Sparkles, Clock, Database, Cpu
} from "lucide-react";

export interface Message {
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

interface HomePageProps {
  onNavigateToResume: () => void;
  messages: Message[];
  setMessages: React.Dispatch<React.SetStateAction<Message[]>>;
  inputValue: string;
  setInputValue: React.Dispatch<React.SetStateAction<string>>;
  isTyping: boolean;
  setIsTyping: React.Dispatch<React.SetStateAction<boolean>>;
  isChatActive: boolean;
  setIsChatActive: React.Dispatch<React.SetStateAction<boolean>>;
}

export default function HomePage({
  onNavigateToResume,
  messages,
  setMessages,
  inputValue,
  setInputValue,
  isTyping,
  setIsTyping,
  isChatActive,
  setIsChatActive
}: HomePageProps) {
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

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

  return (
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
                  onClick={() => onNavigateToResume()}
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
                        onClick={() => onNavigateToResume()}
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
  );
}
