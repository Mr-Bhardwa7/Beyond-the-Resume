import React from 'react';
import Link from 'next/link';

interface HeaderProps {
  activeHeaderTab: "home" | "experience" | "projects" | "contact";
  handleTabClick: (tab: "home" | "resume" | "experience" | "projects" | "contact") => void;
  transparentLeft?: boolean;
}

export default function Header({ activeHeaderTab, handleTabClick, transparentLeft }: HeaderProps) {
  return (
    <header className="fixed top-0 left-0 right-0 h-20 z-50 flex items-center justify-between px-6 md:px-12 shrink-0 select-none border-b border-[#e7e5e4]/10 lg:border-b-0">
      {/* Split Background elements */}
      <div className="absolute inset-0 flex pointer-events-none -z-10">
        <div className={`w-full lg:w-[40%] bg-[#fff8f5]/90 backdrop-blur-md lg:backdrop-blur-none border-b border-[#e7e5e4] lg:border-b-0 lg:border-r lg:border-white/5 ${transparentLeft ? 'lg:bg-transparent lg:border-r-0' : 'lg:bg-[#09080a]'}`} />
        <div className="hidden lg:block lg:w-[60%] bg-[#fff8f5]/90 backdrop-blur-md border-b border-[#e7e5e4]" />
      </div>

      <div className="w-full flex items-center justify-between lg:grid lg:grid-cols-[40%_60%] h-full">
        <div className="flex items-center">
          <div
            onClick={() => handleTabClick("home")}
            className={`font-bricolage font-extrabold text-xl text-[#1e1b19] lg:text-white tracking-tight cursor-pointer hover:opacity-80 transition-opacity ${transparentLeft ? 'lg:opacity-0 lg:pointer-events-none' : ''}`}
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
            <Link
              href="/animesh_bhardwaj.pdf"
              download
              className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-bold text-white bg-[#6b38d4] hover:bg-[#5516be] rounded-lg transition-colors shadow-xs cursor-pointer"
            >
              Download Resume
              <span className="bg-white/20 text-[9px] uppercase tracking-wider px-2 py-0.5 rounded font-mono font-bold">
                ATS-FRIENDLY
              </span>
            </Link>
          </div>
        </div>
      </div>
    </header>
  );
}
