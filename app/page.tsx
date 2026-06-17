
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
