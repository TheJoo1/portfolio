"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { motion, AnimatePresence, useInView } from "framer-motion";
import {
  Menu, X, Sun, Moon, ArrowDown, ExternalLink,
  Mail, Phone, MapPin, Briefcase, GraduationCap, Code2,
  ChevronRight, Calendar, CheckCircle2, FileDown, Terminal,
  Cpu, Layers, Database, Cloud, Wrench, Zap, FlaskConical,
  Star, ArrowUpRight, BookOpen, Lightbulb
} from "lucide-react";
import { FaGithub, FaLinkedin, FaAndroid } from "react-icons/fa";
import { SiKotlin } from "react-icons/si";
import { useTheme } from "./ThemeProvider";
import ContactForm from "./ContactForm";
import IconRenderer from "./IconRenderer";
import { Project, Experience, Skill, Education } from "@/lib/mockData";
import { SettingsData } from "@/lib/db";

interface PortfolioContainerProps {
  initialProjects: Project[];
  initialExperience: Experience[];
  initialSkills: Skill[];
  initialEducation: Education[];
  settings: SettingsData;
}

// Reusable fade-in section wrapper
function FadeInSection({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 28 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

// Section heading component
function SectionHeading({ label, title }: { label: string; title: string }) {
  return (
    <div className="text-center max-w-3xl mx-auto mb-14">
      <span className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-accent font-black mb-4">
        <span className="w-4 h-px bg-accent" />
        {label}
        <span className="w-4 h-px bg-accent" />
      </span>
      <h2 className="text-3xl md:text-4xl font-black font-display tracking-tight text-foreground leading-tight">
        {title}
      </h2>
    </div>
  );
}

const categoryConfig: Record<string, { icon: React.ReactNode; color: string }> = {
  "Android & UI":         { icon: <FaAndroid className="w-4 h-4" />,       color: "text-green-400" },
  "Architecture & Patterns": { icon: <Layers className="w-4 h-4" />,       color: "text-blue-400" },
  "Database & Networking":{ icon: <Database className="w-4 h-4" />,        color: "text-purple-400" },
  "Backend & Cloud":      { icon: <Cloud className="w-4 h-4" />,           color: "text-orange-400" },
  "Async & Reactive":     { icon: <Zap className="w-4 h-4" />,             color: "text-yellow-400" },
  "DI":                   { icon: <Cpu className="w-4 h-4" />,             color: "text-pink-400" },
  "Build Tools":          { icon: <Wrench className="w-4 h-4" />,          color: "text-cyan-400" },
  "Tools":                { icon: <Terminal className="w-4 h-4" />,         color: "text-slate-400" },
};

const categoriesOrder = [
  "Android & UI",
  "Architecture & Patterns",
  "Database & Networking",
  "Backend & Cloud",
  "Async & Reactive",
  "DI",
  "Build Tools",
  "Tools",
];

const NAV_SECTIONS = ["hero", "about", "skills", "experience", "projects", "education", "contact"] as const;
type Section = typeof NAV_SECTIONS[number];

export default function PortfolioContainer({
  initialProjects,
  initialExperience,
  initialSkills,
  initialEducation,
  settings,
}: PortfolioContainerProps) {
  const { theme, toggleTheme } = useTheme();
  const [activeSection, setActiveSection] = useState<Section>("hero");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [scrolled, setScrolled] = useState(false);

  const sectionRefs = {
    hero:       useRef<HTMLElement>(null),
    about:      useRef<HTMLElement>(null),
    skills:     useRef<HTMLElement>(null),
    experience: useRef<HTMLElement>(null),
    projects:   useRef<HTMLElement>(null),
    education:  useRef<HTMLElement>(null),
    contact:    useRef<HTMLElement>(null),
  };

  // ScrollSpy + shrink-on-scroll
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
      const scrollPosition = window.scrollY + 220;
      for (const section of NAV_SECTIONS) {
        const el = sectionRefs[section].current;
        if (el) {
          const top = el.offsetTop;
          const h = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + h) {
            setActiveSection(section);
            break;
          }
        }
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: Section) => {
    setMobileMenuOpen(false);
    const el = sectionRefs[id].current;
    if (!el) return;
    const offset = 72;
    window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - offset, behavior: "smooth" });
  };

  // Group skills by category
  const skillsByCategory = initialSkills.reduce((acc, skill) => {
    if (!acc[skill.category]) acc[skill.category] = [];
    acc[skill.category].push(skill);
    return acc;
  }, {} as Record<string, Skill[]>);

  const proficiencyColors: Record<string, string> = {
    Expert:       "bg-green-500/15 text-green-400 border-green-500/25",
    Advanced:     "bg-blue-500/15 text-blue-400 border-blue-500/25",
    Intermediate: "bg-slate-500/15 text-slate-400 border-slate-500/25",
  };

  return (
    <div className="relative min-h-screen text-foreground bg-dots selection:bg-accent/20 selection:text-foreground">
      {/* Ambient glow blobs */}
      <div className="fixed inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute -top-32 -left-32 w-[500px] h-[500px] rounded-full bg-[#3ddc84]/5 blur-[120px]" />
        <div className="absolute top-[40%] right-[-10%] w-[400px] h-[400px] rounded-full bg-[#00b4ff]/5 blur-[100px]" />
        <div className="absolute bottom-0 left-[30%] w-[350px] h-[350px] rounded-full bg-[#3ddc84]/4 blur-[90px]" />
      </div>

      {/* ═══════════════════════════════════════════
          NAVBAR
      ═══════════════════════════════════════════ */}
      <header className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        scrolled
          ? "border-b border-border/30 bg-background/80 backdrop-blur-xl shadow-sm"
          : "bg-transparent"
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          {/* Logo */}
          <button onClick={() => scrollToSection("hero")} className="flex items-center gap-2.5 cursor-pointer group">
            <div className="w-9 h-9 rounded-xl bg-gradient-accent flex items-center justify-center shadow-md shadow-[#3ddc84]/20 group-hover:scale-105 transition">
              <FaAndroid className="w-5 h-5 text-background" />
            </div>
            <span className="font-display font-black text-lg tracking-tight">
              Youssef<span className="text-gradient">.dev</span>
            </span>
          </button>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center gap-0.5">
            {NAV_SECTIONS.map((s) => (
              <button
                key={s}
                onClick={() => scrollToSection(s)}
                className={`px-3.5 py-2 rounded-lg text-[13px] font-semibold capitalize transition ${
                  activeSection === s
                    ? "text-accent bg-accent/10"
                    : "text-foreground/55 hover:text-foreground hover:bg-border/20"
                }`}
              >
                {s}
              </button>
            ))}
          </nav>

          {/* Right side */}
          <div className="hidden md:flex items-center gap-3">
            <button onClick={toggleTheme} className="p-2 rounded-lg border border-border/50 hover:bg-border/20 transition" aria-label="Toggle theme">
              {theme === "dark"
                ? <Sun className="w-4 h-4 text-amber-400" />
                : <Moon className="w-4 h-4 text-indigo-500" />}
            </button>
            {settings.is_available_for_hire && (
              <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] font-bold bg-green-500/10 text-green-400 border border-green-500/20">
                <span className="relative flex w-2 h-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
                </span>
                Open to Opportunities
              </span>
            )}
          </div>

          {/* Mobile */}
          <div className="flex items-center gap-2 md:hidden">
            <button onClick={toggleTheme} className="p-2 rounded-lg border border-border/50 transition" aria-label="Toggle theme">
              {theme === "dark" ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-indigo-500" />}
            </button>
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="p-2 rounded-lg border border-border/50">
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden border-b border-border/20 bg-background/95 backdrop-blur-md overflow-hidden"
            >
              <div className="px-4 py-3 space-y-1">
                {NAV_SECTIONS.map((s) => (
                  <button
                    key={s}
                    onClick={() => scrollToSection(s)}
                    className={`block w-full text-left px-4 py-3 rounded-lg font-semibold capitalize text-[15px] ${
                      activeSection === s ? "text-accent bg-accent/10" : "text-foreground/70"
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* ═══════════════════════════════════════════
          1. HERO
      ═══════════════════════════════════════════ */}
      <section
        id="hero"
        ref={sectionRefs.hero}
        className="relative min-h-[calc(100vh-64px)] flex items-center py-16 md:py-24 overflow-hidden"
      >
        {/* Hero radial background */}
        <div className="absolute inset-0 bg-gradient-hero -z-10" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Copy */}
          <div className="lg:col-span-7 space-y-7 text-center lg:text-left">
            {settings.is_available_for_hire && (
              <motion.div
                initial={{ opacity: 0, y: -12 }}
                animate={{ opacity: 1, y: 0 }}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[11px] font-bold bg-green-500/10 text-green-400 border border-green-500/20"
              >
                <span className="relative flex w-2 h-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500" />
                </span>
                Available for Junior Android / Software Engineer Roles
              </motion.div>
            )}

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08 }}
              className="text-5xl sm:text-6xl lg:text-7xl font-black font-display tracking-tight leading-[1.05]"
            >
              I Build Android<br />
              Apps That{" "}
              <span className="text-gradient">Actually Scale.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.16 }}
              className="text-lg sm:text-xl text-foreground/65 max-w-xl mx-auto lg:mx-0 leading-relaxed"
            >
              Hi, I'm{" "}
              <strong className="text-foreground font-bold">Youssef Hany Elboraey</strong>{" "}
              — a Kotlin &amp; Jetpack Compose developer obsessed with clean code, testable architectures, and building mobile experiences that stand up in production.{" "}
              <span className="text-foreground/80 font-medium">Faculty of Computers &amp; Information, Mansoura University · Class of 2028.</span>
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.24 }}
              className="flex flex-wrap items-center justify-center lg:justify-start gap-3"
            >
              <button
                onClick={() => scrollToSection("projects")}
                className="px-7 py-3.5 rounded-xl font-bold bg-gradient-accent text-background hover:shadow-xl hover:shadow-[#3ddc84]/25 hover:scale-[1.03] active:scale-[0.98] transition cursor-pointer text-[15px]"
              >
                View Projects
              </button>
              <a
                href={settings.cv_url || "/cv.pdf"}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl font-bold border border-border/80 hover:bg-border/20 hover:border-accent/40 transition text-[15px]"
              >
                <FileDown className="w-4 h-4 text-accent" />
                Download Resume
              </a>
            </motion.div>

            {/* Social row */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.32 }}
              className="flex items-center justify-center lg:justify-start gap-4 pt-2"
            >
              <a href="https://github.com/TheJoo1" target="_blank" rel="noopener noreferrer" className="text-foreground/40 hover:text-accent transition">
                <FaGithub className="w-5 h-5" />
              </a>
              <a href="https://www.linkedin.com/in/youssef-elboraey-8ba687351/" target="_blank" rel="noopener noreferrer" className="text-foreground/40 hover:text-accent transition">
                <FaLinkedin className="w-5 h-5" />
              </a>
              <a href="mailto:youssefhany200610@gmail.com" className="text-foreground/40 hover:text-accent transition">
                <Mail className="w-5 h-5" />
              </a>
              <span className="text-border/60">|</span>
              <span className="text-[12px] font-semibold text-foreground/40">youssefhany200610@gmail.com</span>
            </motion.div>
          </div>

          {/* Android Phone Mockup */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <motion.div
              initial={{ opacity: 0, scale: 0.85, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ delay: 0.2, type: "spring", stiffness: 100, damping: 20 }}
              className="relative"
            >
              {/* Floating badges */}
              <div className="absolute -left-10 top-16 float-badge">
                <div className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-card border border-border/60 shadow-xl backdrop-blur-sm">
                  <SiKotlin className="w-4 h-4 text-[#7F52FF]" />
                  <span className="text-[11px] font-bold text-foreground">Kotlin Expert</span>
                </div>
              </div>
              <div className="absolute -right-8 bottom-24 float-badge-delay">
                <div className="flex items-center gap-2 px-3.5 py-2.5 rounded-xl bg-card border border-border/60 shadow-xl backdrop-blur-sm">
                  <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                  <span className="text-[11px] font-bold text-green-400">Clean Arch</span>
                </div>
              </div>
              <div className="absolute -right-6 top-10 float-badge">
                <div className="px-3 py-2 rounded-xl bg-card border border-border/60 shadow-xl backdrop-blur-sm text-[10px] font-black text-accent">
                  MVVM + Room
                </div>
              </div>

              {/* Phone frame */}
              <div className="relative w-[260px] sm:w-[290px] aspect-[9/19.5] rounded-[44px] bg-[#050b14] border-[10px] border-[#0a1628] shadow-[0_0_80px_rgba(61,220,132,0.15),0_40px_80px_rgba(0,0,0,0.5)] phone-shimmer overflow-hidden">
                {/* Dynamic island */}
                <div className="absolute top-2 left-1/2 -translate-x-1/2 w-20 h-5 rounded-full bg-black z-20" />

                {/* Screen Content */}
                <div className="w-full h-full flex flex-col pt-10 px-4 pb-4 gap-3 overflow-hidden relative">
                  {/* Header */}
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-[8px] text-white/40 font-semibold uppercase tracking-wider">MovieApp</p>
                      <p className="text-[11px] font-black text-white">Trending Now</p>
                    </div>
                    <div className="w-6 h-6 rounded-full bg-gradient-accent flex items-center justify-center">
                      <FaAndroid className="w-3.5 h-3.5 text-background" />
                    </div>
                  </div>

                  {/* Movie cards mini */}
                  <div className="grid grid-cols-2 gap-2">
                    <div className="rounded-xl bg-[#0a1628] border border-[#1a2f4a] overflow-hidden">
                      <div className="h-16 bg-gradient-to-b from-[#1a2f4a] to-[#0a1628] flex items-center justify-center">
                        <span className="text-[18px]">🎬</span>
                      </div>
                      <div className="p-1.5">
                        <p className="text-[8px] font-bold text-white truncate">Interstellar</p>
                        <p className="text-[7px] text-[#3ddc84]">⭐ 9.0 · Sci-Fi</p>
                      </div>
                    </div>
                    <div className="rounded-xl bg-[#0a1628] border border-[#1a2f4a] overflow-hidden">
                      <div className="h-16 bg-gradient-to-b from-[#1a2f4a] to-[#0a1628] flex items-center justify-center">
                        <span className="text-[18px]">🚀</span>
                      </div>
                      <div className="p-1.5">
                        <p className="text-[8px] font-bold text-white truncate">The Martian</p>
                        <p className="text-[7px] text-[#3ddc84]">⭐ 8.0 · Drama</p>
                      </div>
                    </div>
                  </div>

                  {/* Architecture tag */}
                  <div className="p-2.5 rounded-xl bg-[#3ddc84]/10 border border-[#3ddc84]/20">
                    <p className="text-[8px] font-black text-[#3ddc84] uppercase tracking-wider mb-1">Architecture</p>
                    <div className="flex gap-1 flex-wrap">
                      {["Clean Arch", "MVVM", "Room", "Retrofit", "Hilt"].map(t => (
                        <span key={t} className="px-1.5 py-0.5 rounded text-[7px] font-bold bg-[#3ddc84]/10 text-[#3ddc84]">{t}</span>
                      ))}
                    </div>
                  </div>

                  {/* Mini bar chart — offline cache indicator */}
                  <div className="p-2.5 rounded-xl bg-[#0a1628] border border-[#1a2f4a]">
                    <div className="flex justify-between items-center mb-1.5">
                      <span className="text-[7px] text-white/40 font-bold uppercase">Room Cache</span>
                      <span className="text-[7px] text-[#3ddc84] font-bold">OFFLINE-FIRST</span>
                    </div>
                    <div className="flex items-end gap-1 h-8">
                      {[70, 45, 90, 60, 100, 75, 55].map((h, i) => (
                        <div key={i} className="flex-1 rounded-sm" style={{ height: `${h}%`, background: i === 4 ? "#3ddc84" : `rgba(61,220,132,${0.2 + i * 0.06})` }} />
                      ))}
                    </div>
                  </div>

                  {/* Bottom nav bar */}
                  <div className="mt-auto flex items-center justify-around p-2 rounded-2xl bg-[#0a1628] border border-[#1a2f4a]">
                    {["🏠", "🔍", "❤️", "👤"].map((icon, i) => (
                      <div key={i} className={`flex flex-col items-center ${i === 0 ? "opacity-100" : "opacity-40"}`}>
                        <span className="text-[12px]">{icon}</span>
                        {i === 0 && <span className="w-1 h-1 rounded-full bg-[#3ddc84] mt-0.5" />}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1.5 cursor-pointer opacity-60 hover:opacity-100 transition"
          onClick={() => scrollToSection("about")}
        >
          <span className="text-[11px] font-bold uppercase tracking-[0.15em] text-foreground/50">Scroll</span>
          <motion.div animate={{ y: [0, 6, 0] }} transition={{ repeat: Infinity, duration: 1.6 }}>
            <ArrowDown className="w-4 h-4 text-accent" />
          </motion.div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          2. ABOUT
      ═══════════════════════════════════════════ */}
      <section
        id="about"
        ref={sectionRefs.about}
        className="py-24 md:py-32 border-t border-border/10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeInSection>
            <SectionHeading label="About Me" title="Engineer. Leader. Builder." />
          </FadeInSection>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            {/* Avatar & stats */}
            <FadeInSection className="lg:col-span-4 flex flex-col items-center gap-6">
              <div className="relative w-56 h-56 rounded-3xl overflow-hidden border-2 border-accent/20 shadow-2xl shadow-[#3ddc84]/10">
                <Image
                  src={settings.profile_image_url || "/images/avatar.png"}
                  alt="Youssef Hany Elboraey"
                  fill
                  className="object-cover"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent" />
              </div>

              <div className="grid grid-cols-3 gap-3 w-full">
                {[
                  { value: "6M+", label: "Professional XP" },
                  { value: "3+", label: "Android Apps" },
                  { value: "1", label: "Tech Lead Role" },
                ].map(({ value, label }) => (
                  <div key={label} className="p-3.5 rounded-xl bg-card border border-border/40 text-center">
                    <span className="block text-xl font-black text-gradient">{value}</span>
                    <span className="text-[10px] text-foreground/55 font-semibold leading-tight block mt-0.5">{label}</span>
                  </div>
                ))}
              </div>

              {/* Interests */}
              <div className="w-full p-4 rounded-xl bg-card border border-border/40 space-y-3">
                <p className="text-[10px] uppercase tracking-widest text-foreground/40 font-black">Also Exploring</p>
                <div className="flex flex-wrap gap-2">
                  {["Python Scripting", "Blender 3D", "Algorithms", "Data Structures"].map(t => (
                    <span key={t} className="flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold bg-border/50 text-foreground/70 border border-border/30">
                      <FlaskConical className="w-3 h-3 text-accent" />
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </FadeInSection>

            {/* Narrative */}
            <FadeInSection className="lg:col-span-8 space-y-5">
              <div className="prose prose-lg max-w-none">
                {settings.about_summary.split('\n\n').map((para, i) => (
                  <p key={i} className="text-foreground/75 leading-relaxed mb-4 text-[16px]">
                    {para}
                  </p>
                ))}
              </div>

              {/* Highlight cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="p-5 rounded-xl border border-accent/20 bg-accent/5 flex items-start gap-4">
                  <div className="p-2.5 rounded-lg bg-accent/10 text-accent shrink-0">
                    <Star className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-foreground text-[14px]">DEPI Team Lead</h4>
                    <p className="text-[12px] text-foreground/65 mt-0.5 leading-relaxed">Selected by Egypt's MCIT for the Digital Egypt Pioneers Initiative — led a team to deliver a production Android app end-to-end.</p>
                  </div>
                </div>

                <div className="p-5 rounded-xl border border-blue-500/20 bg-blue-500/5 flex items-start gap-4">
                  <div className="p-2.5 rounded-lg bg-blue-500/10 text-blue-400 shrink-0">
                    <Lightbulb className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-foreground text-[14px]">Entrepreneurial Mindset</h4>
                    <p className="text-[12px] text-foreground/65 mt-0.5 leading-relaxed">Co-founded &amp; ran an e-commerce brand — giving me first-hand insight into how code quality translates directly into business outcomes.</p>
                  </div>
                </div>

                <div className="p-5 rounded-xl border border-purple-500/20 bg-purple-500/5 flex items-start gap-4">
                  <div className="p-2.5 rounded-lg bg-purple-500/10 text-purple-400 shrink-0">
                    <BookOpen className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-foreground text-[14px]">CS Fundamentals</h4>
                    <p className="text-[12px] text-foreground/65 mt-0.5 leading-relaxed">B.Sc. at Mansoura University (Class of 2028) — deeply invested in Algorithms, Data Structures, and Numerical Methods.</p>
                  </div>
                </div>

                <div className="p-5 rounded-xl border border-orange-500/20 bg-orange-500/5 flex items-start gap-4">
                  <div className="p-2.5 rounded-lg bg-orange-500/10 text-orange-400 shrink-0">
                    <Code2 className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-bold text-foreground text-[14px]">Clean Code Advocate</h4>
                    <p className="text-[12px] text-foreground/65 mt-0.5 leading-relaxed">Every line I write considers testability, scalability, and the developer who maintains it next — SOLID is a philosophy, not a checklist.</p>
                  </div>
                </div>
              </div>
            </FadeInSection>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          3. SKILLS
      ═══════════════════════════════════════════ */}
      <section
        id="skills"
        ref={sectionRefs.skills}
        className="py-24 md:py-32 border-t border-border/10 bg-card/30"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeInSection>
            <SectionHeading label="Tech Stack" title="Skills & Technical Arsenal" />
          </FadeInSection>

          <div className="space-y-10">
            {categoriesOrder.map((category) => {
              const catSkills = skillsByCategory[category];
              if (!catSkills || catSkills.length === 0) return null;
              const cfg = categoryConfig[category] || { icon: <Code2 className="w-4 h-4" />, color: "text-foreground/50" };

              return (
                <FadeInSection key={category}>
                  <div className="space-y-3">
                    <h3 className={`flex items-center gap-2 text-[13px] font-black uppercase tracking-widest ${cfg.color} pb-2 border-b border-border/20`}>
                      {cfg.icon}
                      {category}
                    </h3>

                    <div className="flex flex-wrap gap-2.5">
                      {catSkills.map((skill) => (
                        <motion.div
                          key={skill.name}
                          whileHover={{ y: -2, scale: 1.03 }}
                          className="skill-chip flex items-center gap-2 px-3.5 py-2 rounded-lg bg-card border border-border/50 text-card-foreground hover:border-accent/40 cursor-default"
                        >
                          <div className={`flex-shrink-0 ${cfg.color}`}>
                            <IconRenderer name={skill.icon_name} className="w-3.5 h-3.5" />
                          </div>
                          <span className="text-[12px] font-bold text-foreground">{skill.name}</span>
                          {skill.proficiency && (
                            <span className={`text-[9px] font-black px-1.5 py-0.5 rounded-full border ${proficiencyColors[skill.proficiency] || proficiencyColors.Intermediate}`}>
                              {skill.proficiency}
                            </span>
                          )}
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </FadeInSection>
              );
            })}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          4. EXPERIENCE
      ═══════════════════════════════════════════ */}
      <section
        id="experience"
        ref={sectionRefs.experience}
        className="py-24 md:py-32 border-t border-border/10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeInSection>
            <SectionHeading label="Experience" title="Professional History" />
          </FadeInSection>

          <div className="relative max-w-4xl mx-auto pl-6 sm:pl-10 border-l-2 border-border/50">
            {initialExperience.map((exp, idx) => (
              <FadeInSection key={idx} className="relative mb-12 last:mb-0">
                {/* Dot */}
                <div className="absolute -left-[29px] sm:-left-[37px] top-2 w-4 h-4 rounded-full bg-gradient-accent shadow-md shadow-[#3ddc84]/30 border-4 border-background" />

                <div className="p-6 sm:p-8 rounded-2xl bg-card border border-border/40 shadow-sm hover:border-accent/25 transition space-y-5">
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-2">
                      <span className="flex items-center gap-1 text-[11px] font-black text-accent uppercase tracking-wider">
                        <Calendar className="w-3.5 h-3.5" />
                        {exp.start_date} – {exp.end_date}
                      </span>
                      {exp.is_present && (
                        <span className="px-2 py-0.5 rounded-full text-[9px] font-black bg-green-500/10 text-green-400 border border-green-500/20">
                          PRESENT
                        </span>
                      )}
                    </div>
                    <h3 className="text-xl font-black font-display text-foreground">{exp.role}</h3>
                    <p className="text-sm font-semibold text-foreground/60 mt-0.5">
                      {exp.company} · {exp.location}
                    </p>
                  </div>

                  <ul className="space-y-3">
                    {exp.bullet_points.map((b, bi) => (
                      <li key={bi} className="flex items-start gap-3 text-sm text-foreground/70 leading-relaxed">
                        <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0 text-accent" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </FadeInSection>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          5. PROJECTS
      ═══════════════════════════════════════════ */}
      <section
        id="projects"
        ref={sectionRefs.projects}
        className="py-24 md:py-32 border-t border-border/10 bg-card/30"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeInSection>
            <SectionHeading label="Projects" title="Case Studies & Engineering Work" />
          </FadeInSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {initialProjects.map((project, idx) => (
              <FadeInSection key={idx}>
                <div
                  className="group flex flex-col h-full rounded-2xl bg-card border border-border/40 overflow-hidden card-glow cursor-pointer"
                  onClick={() => setSelectedProject(project)}
                >
                  {/* Cover */}
                  <div className="relative aspect-video bg-gradient-to-br from-[#050b14] to-[#0a1628] flex items-center justify-center p-6 overflow-hidden border-b border-border/20">
                    <div className="absolute inset-0 bg-dots opacity-30" />
                    <div className="relative w-full aspect-[16/9] rounded-xl overflow-hidden border border-[#1a2f4a] shadow-2xl">
                      <Image src={project.cover_image} alt={project.title} fill className="object-cover opacity-85 group-hover:scale-105 transition duration-500" />
                    </div>
                    {/* Project index badge */}
                    <div className="absolute top-4 right-4 w-7 h-7 rounded-full bg-accent/20 border border-accent/30 flex items-center justify-center text-[11px] font-black text-accent">
                      {idx + 1}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1 flex flex-col p-6 space-y-4">
                    <div>
                      <h3 className="text-[16px] font-black font-display text-foreground group-hover:text-accent transition leading-tight">
                        {project.title}
                      </h3>
                      <p className="text-[13px] text-foreground/60 mt-2 line-clamp-3 leading-relaxed">
                        {project.description}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {project.tech_stack.slice(0, 5).map((t) => (
                        <span key={t} className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-border/60 text-foreground/75 border border-border/30">
                          {t}
                        </span>
                      ))}
                      {project.tech_stack.length > 5 && (
                        <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-accent/10 text-accent border border-accent/20">
                          +{project.tech_stack.length - 5}
                        </span>
                      )}
                    </div>

                    <button
                      className="mt-auto w-full py-2.5 px-4 rounded-lg border border-border/60 hover:border-accent/50 hover:bg-accent/5 font-bold text-[12px] flex items-center justify-center gap-1.5 transition cursor-pointer group-hover:text-accent"
                      onClick={(e) => { e.stopPropagation(); setSelectedProject(project); }}
                    >
                      Read Case Study
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </FadeInSection>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          6. EDUCATION
      ═══════════════════════════════════════════ */}
      <section
        id="education"
        ref={sectionRefs.education}
        className="py-24 md:py-32 border-t border-border/10"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeInSection>
            <SectionHeading label="Education" title="Academic Foundation" />
          </FadeInSection>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-7 max-w-4xl mx-auto">
            {initialEducation.map((edu, idx) => (
              <FadeInSection key={idx}>
                <div className="h-full p-7 rounded-2xl bg-card border border-border/40 hover:border-accent/25 transition flex flex-col gap-5">
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-xl bg-accent/10 border border-accent/20 text-accent shrink-0">
                      <GraduationCap className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="text-[10px] font-black uppercase text-accent tracking-widest">{edu.duration}</span>
                      <h3 className="text-[17px] font-black font-display text-foreground mt-0.5 leading-tight">{edu.degree}</h3>
                      <p className="text-[13px] font-semibold text-foreground/60 mt-0.5">{edu.institution}</p>
                      {edu.major && (
                        <p className="text-[12px] font-semibold text-accent/80 mt-1">{edu.major}</p>
                      )}
                    </div>
                  </div>

                  {edu.description && (
                    <p className="text-[13px] text-foreground/65 leading-relaxed">{edu.description}</p>
                  )}

                  {edu.certified_by && (
                    <div className="mt-auto pt-3 border-t border-border/20 text-[11px] font-semibold text-foreground/50 uppercase tracking-wide">
                      Certified by: <span className="text-foreground/75">{edu.certified_by}</span>
                    </div>
                  )}
                </div>
              </FadeInSection>
            ))}
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          7. CONTACT
      ═══════════════════════════════════════════ */}
      <section
        id="contact"
        ref={sectionRefs.contact}
        className="py-24 md:py-32 border-t border-border/10 bg-card/30"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <FadeInSection>
            <SectionHeading label="Contact" title="Let's Build Something Together" />
            <p className="text-center text-foreground/60 text-[15px] max-w-xl mx-auto -mt-8 mb-14 leading-relaxed">
              Whether you're a recruiter with an opportunity, a founder with a product vision, or a developer who wants to collaborate — I'd love to hear from you.
            </p>
          </FadeInSection>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 max-w-6xl mx-auto">
            {/* Contact info */}
            <FadeInSection className="lg:col-span-5 space-y-5">
              <h3 className="text-xl font-black font-display text-foreground">Reach Me Directly</h3>

              {[
                { icon: <Mail className="w-5 h-5" />, label: "Email", value: "youssefhany200610@gmail.com", href: "mailto:youssefhany200610@gmail.com" },
                { icon: <Phone className="w-5 h-5" />, label: "Phone", value: "+20 155 217 4774", href: "tel:+201552174774" },
                { icon: <MapPin className="w-5 h-5" />, label: "Location", value: "Gharbia, Egypt · Remote-Ready" },
              ].map(({ icon, label, value, href }) => (
                <div key={label} className="flex items-center gap-4 p-4 rounded-xl bg-card border border-border/40 hover:border-accent/30 transition">
                  <div className="w-10 h-10 rounded-lg bg-accent/10 border border-accent/20 flex items-center justify-center text-accent shrink-0">
                    {icon}
                  </div>
                  <div>
                    <span className="block text-[10px] font-black uppercase tracking-wider text-foreground/40">{label}</span>
                    {href ? (
                      <a href={href} className="text-[13px] font-bold text-foreground hover:text-accent transition">{value}</a>
                    ) : (
                      <span className="text-[13px] font-bold text-foreground">{value}</span>
                    )}
                  </div>
                </div>
              ))}

              {/* Socials */}
              <div className="p-5 rounded-xl bg-card border border-border/40 space-y-4">
                <p className="text-[10px] font-black uppercase tracking-widest text-foreground/40">Social Profiles</p>
                <div className="flex gap-3">
                  <a
                    href="https://www.linkedin.com/in/youssef-elboraey-8ba687351/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-background border border-border/60 hover:border-accent/40 hover:text-accent font-bold text-[12px] transition"
                  >
                    <FaLinkedin className="w-4 h-4" />
                    LinkedIn
                  </a>
                  <a
                    href="https://github.com/TheJoo1"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-background border border-border/60 hover:border-accent/40 hover:text-accent font-bold text-[12px] transition"
                  >
                    <FaGithub className="w-4 h-4" />
                    GitHub
                  </a>
                </div>
              </div>
            </FadeInSection>

            {/* Contact form */}
            <FadeInSection className="lg:col-span-7">
              <ContactForm />
            </FadeInSection>
          </div>
        </div>
      </section>

      {/* ═══════════════════════════════════════════
          FOOTER
      ═══════════════════════════════════════════ */}
      <footer className="border-t border-border/20 bg-card py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-5">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-gradient-accent flex items-center justify-center shadow-sm">
              <FaAndroid className="w-4 h-4 text-background" />
            </div>
            <span className="font-display font-black text-foreground">
              Youssef<span className="text-gradient">.dev</span>
            </span>
          </div>

          <p className="text-[12px] text-foreground/40 font-medium text-center">
            © {new Date().getFullYear()} Youssef Hany Elboraey — Built with Next.js, Tailwind CSS & Supabase.
          </p>

          <div className="flex items-center gap-4 text-[12px] font-semibold text-foreground/50">
            <button onClick={() => scrollToSection("hero")} className="hover:text-accent transition cursor-pointer">
              Back to Top ↑
            </button>
            <span className="text-border/60">·</span>
            <a href="/admin" className="hover:text-accent transition">Admin ↗</a>
          </div>
        </div>
      </footer>

      {/* ═══════════════════════════════════════════
          PROJECT CASE STUDY MODAL
      ═══════════════════════════════════════════ */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex items-center justify-center p-4"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ scale: 0.92, y: 24 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.92, y: 24 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="w-full max-w-3xl max-h-[88vh] overflow-y-auto bg-card text-card-foreground rounded-2xl border border-border/60 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Header */}
              <div className="sticky top-0 z-10 flex items-start justify-between px-7 py-5 bg-card/95 backdrop-blur border-b border-border/20">
                <div>
                  <h3 className="text-xl font-black font-display text-foreground">{selectedProject.title}</h3>
                  <div className="flex flex-wrap gap-1.5 mt-2">
                    {selectedProject.tech_stack.map((t) => (
                      <span key={t} className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-border text-foreground/70">{t}</span>
                    ))}
                  </div>
                </div>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="p-2 rounded-lg hover:bg-border transition cursor-pointer shrink-0 ml-4"
                >
                  <X className="w-5 h-5 text-foreground/60" />
                </button>
              </div>

              {/* Body */}
              <div className="p-7 space-y-6">
                {/* Cover */}
                <div className="relative aspect-video rounded-xl overflow-hidden border border-border/30">
                  <Image src={selectedProject.cover_image} alt={selectedProject.title} fill className="object-cover" />
                </div>

                {/* Case study blocks */}
                <div className="space-y-4">
                  <div className="p-5 rounded-xl bg-background border border-border/30">
                    <h4 className="text-[11px] uppercase font-black tracking-widest text-accent mb-2">🎯 The Problem</h4>
                    <p className="text-[14px] text-foreground/80 leading-relaxed">{selectedProject.problem}</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="p-5 rounded-xl bg-background border border-border/30">
                      <h4 className="text-[11px] uppercase font-black tracking-widest text-green-400 mb-2">✅ The Solution</h4>
                      <p className="text-[14px] text-foreground/75 leading-relaxed">{selectedProject.solution}</p>
                    </div>
                    <div className="p-5 rounded-xl bg-background border border-border/30">
                      <h4 className="text-[11px] uppercase font-black tracking-widest text-blue-400 mb-2">🏗️ Architecture</h4>
                      <p className="text-[14px] text-foreground/75 leading-relaxed">{selectedProject.architecture}</p>
                    </div>
                  </div>

                  <div className="p-5 rounded-xl bg-accent/5 border border-accent/20">
                    <h4 className="text-[11px] uppercase font-black tracking-widest text-accent mb-2">📈 Results & Impact</h4>
                    <p className="text-[14px] text-foreground/85 font-semibold leading-relaxed">{selectedProject.result}</p>
                  </div>
                </div>

                {/* Action buttons */}
                <div className="flex items-center gap-3 pt-2 justify-end border-t border-border/20">
                  <a
                    href={selectedProject.github_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl border border-border/60 hover:border-accent/40 hover:bg-border/20 font-bold text-[13px] transition cursor-pointer"
                  >
                    <FaGithub className="w-4 h-4" />
                    View on GitHub
                  </a>
                  {selectedProject.demo_url && (
                    <a
                      href={selectedProject.demo_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-accent text-background font-bold text-[13px] transition hover:opacity-90 cursor-pointer"
                    >
                      <ExternalLink className="w-4 h-4" />
                      Live Demo
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
