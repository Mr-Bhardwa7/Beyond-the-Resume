
"use client";

import React, { useState, useRef, useEffect } from "react";
import {
  FileText, Sparkles, Clock, Database, Cpu, Plane, Globe, Network, Sliders, Eye, Gamepad2, Activity,
  GraduationCap, Award, Languages, Mail, MapPin, ChevronLeft, ChevronRight, ArrowRight
} from "lucide-react";
import * as LucideIcons from "lucide-react";
import Header from "./Header";
import resumeData from "../data/resume.json";
import { leftPanelMap } from "./left-panels";

interface ResumePageProps {
  onNavigateToHome: () => void;
}

export default function ResumePage({ onNavigateToHome }: ResumePageProps) {
  const [activeHeaderTab, setActiveHeaderTab] = useState<"home" | "experience" | "projects" | "contact">("home");
  const [activeProjectIdx, setActiveProjectIdx] = useState(0);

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
  }, []);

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
        <Header activeHeaderTab={activeHeaderTab} handleTabClick={handleTabClick} />
        <div className="flex flex-col lg:flex-row min-h-screen pt-20 bg-[#fff8f5]">

          {/* LEFT PANEL: Solid Dark Column (Fixed on desktop) */}
          <section className="relative w-full lg:w-[40%] lg:h-[calc(100vh-5rem)] lg:sticky lg:top-20 bg-[#09080a] flex flex-col justify-between items-center p-8 lg:p-12 min-h-[300px] lg:min-h-0 border-b lg:border-b-0 lg:border-r border-white/5 overflow-hidden shrink-0 select-none">
            {/* Glow ambient effect */}
            <div className="absolute inset-0 flex items-center justify-center overflow-hidden pointer-events-none opacity-30">
              <div className="w-[300px] h-[300px] rounded-full bg-[#6b38d4]/10 blur-[80px] animate-pulse" />
              <div className="absolute w-[150px] h-[150px] rounded-full bg-[#8455ef]/5 blur-[40px]" />
            </div>

            {(() => {
              const panelData = (resumeData.leftPanels as any)[activeHeaderTab] || resumeData.leftPanels.home;
              const PanelComponent = leftPanelMap[panelData.component] || leftPanelMap.NeuralClonePanel;
              return (
                <PanelComponent 
                  data={panelData}
                  project={activeHeaderTab === "projects" ? resumeData.projects[activeProjectIdx] : undefined}
                  activeProjectIdx={activeProjectIdx}
                />
              );
            })()}
          </section>

          {/* RIGHT PANEL: Scrollable Resume details */}
          <main className="w-full lg:w-[60%] bg-[#fff8f5] lg:pl-16 lg:pr-20 py-12 px-6 space-y-24">

            {/* Section 1: Profile Summary & Header */}
            <section ref={resumeProfileRef} className="space-y-12 animate-fade-in">
              <div className="border-b border-[#e7e5e4] pb-8 flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div className="space-y-3">
                  <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight text-[#1e1b19] font-bricolage tracking-tighter">
                    {resumeData.profile.name}
                  </h1>
                  <p className="text-base md:text-lg font-semibold text-[#6b38d4] font-sans">
                    {resumeData.profile.title}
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
                    {resumeData.profile.description}
                  </p>

                  {/* Honors & Awards */}
                  <div className="space-y-4 pt-4">
                    <h3 className="text-xs uppercase tracking-widest text-[#1e1b19]/40 font-mono font-bold">
                      Honors & Awards
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {resumeData.awards.map((award, idx) => {
                        const AwardIcon = (LucideIcons as any)[award.icon] || Award;
                        return (
                          <div key={idx} className="bg-white border border-[#e7e5e4] rounded-xl p-4 space-y-2">
                            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-[#6b38d4]/5 text-[#6b38d4] border border-[#6b38d4]/10">
                              <AwardIcon className="w-3 h-3" /> {award.title}
                            </span>
                            <p className="text-xs text-[#1e1b19]/70 leading-relaxed font-sans">
                              {award.description}
                            </p>
                          </div>
                        );
                      })}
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
                      {resumeData.expertise.map((skill, idx) => (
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
                        <GraduationCap className="w-4 h-4 text-[#6b38d4]" /> {resumeData.education.degree}
                      </span>
                      <p className="text-xs text-[#1e1b19]/50 font-semibold pl-5">
                        {resumeData.education.university} • Class of {resumeData.education.year}
                      </p>
                    </div>
                  </div>

                  {/* Languages */}
                  <div className="space-y-3">
                    <h2 className="text-sm font-extrabold text-[#1e1b19] border-b border-[#e7e5e4] pb-2 font-bricolage uppercase tracking-wider">
                      Languages
                    </h2>
                    <div className="grid grid-cols-2 gap-2 text-xs pl-1">
                      {resumeData.languages.map((lang, idx) => (
                        <div key={idx} className="flex items-center gap-1.5 text-[#1e1b19]/80">
                          <Languages className="w-3.5 h-3.5 text-[#6b38d4]" /> <span>{lang.name} ({lang.proficiency})</span>
                        </div>
                      ))}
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
                    &ldquo;{resumeData.philosophy.quote}&rdquo;
                  </p>

                  <div className="space-y-3 pt-2">
                    {resumeData.philosophy.points.map((point, idx) => (
                      <div key={idx} className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#6b38d4]" />
                        <span className="text-[11px] font-bold text-[#1e1b19]/80 uppercase tracking-wide">{point}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Timeline */}
                <div className="lg:col-span-2 space-y-12 pl-0 lg:pl-8 border-l-0 lg:border-l border-[#e7e5e4]">
                  {resumeData.experience.map((exp, idx) => {
                    const isPrimary = exp.color === "6b38d4";
                    return (
                      <div key={idx} className="space-y-4 relative">
                        <div className="hidden lg:block absolute -left-[41px] top-1.5 w-4.5 h-4.5 rounded-full bg-[#fff8f5] border-4" style={{ borderColor: `#${exp.color}` }} />

                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                          <div>
                            <span className={`font-mono text-[10px] uppercase tracking-widest font-bold ${isPrimary ? 'text-[#6b38d4]' : 'text-[#1e1b19]/40'}`}>
                              {exp.category}
                            </span>
                            <h3 className="text-xl font-extrabold text-[#1e1b19] font-bricolage">
                              {exp.role}
                            </h3>
                            <p className="text-xs text-[#1e1b19]/60 font-semibold mt-0.5">
                              {exp.company}
                            </p>
                          </div>
                          <span className="inline-flex text-xs font-mono font-bold bg-[#1e1b19]/5 border border-[#e7e5e4] text-[#1e1b19]/80 px-2.5 py-1 rounded-full w-fit">
                            {exp.period}
                          </span>
                        </div>

                        <div className="space-y-3 text-sm text-[#1e1b19]/70 leading-relaxed font-sans">
                          {exp.responsibilities.map((resp, rIdx) => {
                            const hasBold = resp.includes('**');
                            if (hasBold) {
                              const parts = resp.split('**');
                              return (
                                <p key={rIdx}>
                                  <strong>{parts[1]}</strong>{parts[2]}
                                </p>
                              );
                            }
                            return <p key={rIdx}>{resp}</p>;
                          })}
                        </div>

                        <div className="flex flex-wrap gap-2 pt-2">
                          {exp.tech.map((tag, tIdx) => (
                            <span key={tIdx} className={`px-2 py-0.5 text-[10px] font-bold font-mono uppercase rounded border ${isPrimary ? 'bg-[#6b38d4]/5 text-[#6b38d4] border-[#6b38d4]/10' : 'bg-[#1e1b19]/5 text-[#1e1b19]/60 border-[#e7e5e4]'}`}>
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    );
                  })}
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
                      setActiveProjectIdx(prev => (prev > 0 ? prev - 1 : resumeData.projects.length - 1));
                      scrollToProjects();
                    }}
                    className="p-2.5 rounded-full border border-[#e7e5e4] hover:bg-[#1e1b19]/5 transition-colors cursor-pointer text-[#1e1b19]/75 flex items-center justify-center"
                    aria-label="Previous Project"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => {
                      setActiveProjectIdx(prev => (prev < resumeData.projects.length - 1 ? prev + 1 : 0));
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
                  {resumeData.projects.map((project, idx) => {
                    const Icon = (LucideIcons as any)[project.icon] || LucideIcons.FileText;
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
                                {project.challenges.map((challenge, cIdx) => (
                                  <div key={cIdx} className="bg-[#6b38d4]/5 border border-[#6b38d4]/10 rounded-2xl p-5 space-y-2">
                                    <span className="font-bold text-xs text-[#1e1b19] font-sans flex items-center gap-2">
                                      <span className="w-1.5 h-1.5 rounded-full bg-[#8455ef]" />
                                      {challenge.title}
                                    </span>
                                    <p className="text-xs text-[#1e1b19]/70 leading-relaxed font-medium">
                                      {challenge.description}
                                    </p>
                                  </div>
                                ))}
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
                {resumeData.contact.title}
              </h2>
              <p className="text-sm text-[#1e1b19]/60 max-w-md mx-auto leading-relaxed">
                {resumeData.contact.description}
              </p>
              <div className="pt-2">
                <button
                  onClick={() => handleTabClick("home")}
                  className="inline-flex items-center gap-2 px-6 py-3 text-sm font-bold text-white bg-[#6b38d4] hover:bg-[#5516be] rounded-full transition-colors shadow-md cursor-pointer select-none"
                >
                  Chat with my AI Clone <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              <div className="flex justify-center flex-wrap gap-4 text-xs font-mono text-[#1e1b19]/50 pt-12">
                {resumeData.contact.social.map((link, idx) => (
                  <React.Fragment key={idx}>
                    <a href={link.url} className="hover:text-[#6b38d4] transition-colors">{link.name}</a>
                    {idx < resumeData.contact.social.length - 1 && <span>•</span>}
                  </React.Fragment>
                ))}
              </div>

              <div className="text-[10px] text-[#1e1b19]/40 font-mono pt-4">
                {resumeData.contact.footer}
              </div>
            </section>

          </main>
        </div>
    </>
  );
}
