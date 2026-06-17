const fs = require('fs');

const content = fs.readFileSync('app/page.tsx', 'utf-8');
const lines = content.split('\n');

const imports = lines.slice(0, 28).join('\n');
const icons = lines.slice(29, 63).join('\n');
const homeData = lines.slice(64, 87).join('\n');
const projectsData = lines.slice(88, 166).join('\n');

const homePageCode = `
"use client";

import React, { useState, useRef, useEffect } from "react";
import {
  Mic, FileText, ArrowRight, ArrowLeft, Send, Sparkles, Clock, Database, Cpu
} from "lucide-react";

${homeData}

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

${lines.slice(195, 198).join('\n')}

${lines.slice(238, 276).join('\n')}

  return (
${lines.slice(387, 698).join('\n').replace(/handleTabClick\("resume"\)/g, 'onNavigateToResume()')}
  );
}
`;

const resumePageCode = `
"use client";

import React, { useState, useRef, useEffect } from "react";
import {
  FileText, Sparkles, Clock, Database, Cpu, Plane, Globe, Network, Sliders, Eye, Gamepad2, Activity,
  GraduationCap, Award, Languages, Mail, MapPin, ChevronLeft, ChevronRight, ArrowRight
} from "lucide-react";

${projectsData}

interface ResumePageProps {
  onNavigateToHome: () => void;
}

export default function ResumePage({ onNavigateToHome }: ResumePageProps) {
  const [activeHeaderTab, setActiveHeaderTab] = useState<"home" | "experience" | "projects" | "contact">("home");
  const [activeProjectIdx, setActiveProjectIdx] = useState(0);

${lines.slice(184, 189).join('\n')}

${lines.slice(190, 194).join('\n')}

${lines.slice(200, 237).join('\n').replace(/if \(activeTab === "home"\) {[\s\S]*?return;\n    }/, '')}

  const handleTabClick = (tab: "home" | "resume" | "experience" | "projects" | "contact") => {
    if (tab === "home") {
      onNavigateToHome();
    } else {
      setTimeout(() => {
        if (tab === "experience") {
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
    <>
${lines.slice(303, 381).join('\n')}
${lines.slice(701, 1251).join('\n')}
    </>
  );
}
`;

const pageCode = `
"use client";

import React, { useState } from "react";
import HomePage, { Message } from "../components/HomePage";
import ResumePage from "../components/ResumePage";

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

  const handleNavigateToResume = () => {
    setActiveTab("resume");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleNavigateToHome = () => {
    setActiveTab("home");
    setIsChatActive(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="flex flex-col min-h-screen bg-[#fff8f5] selection:bg-[#6b38d4]/20 selection:text-[#6b38d4]">
      {activeTab === "home" ? (
        <HomePage
          onNavigateToResume={handleNavigateToResume}
          messages={messages}
          setMessages={setMessages}
          inputValue={inputValue}
          setInputValue={setInputValue}
          isTyping={isTyping}
          setIsTyping={setIsTyping}
          isChatActive={isChatActive}
          setIsChatActive={setIsChatActive}
        />
      ) : (
        <ResumePage onNavigateToHome={handleNavigateToHome} />
      )}
    </div>
  );
}
`;

fs.writeFileSync('components/HomePage.tsx', homePageCode);
fs.writeFileSync('components/ResumePage.tsx', resumePageCode);
fs.writeFileSync('app/page.tsx', pageCode);

console.log("Done splitting");
