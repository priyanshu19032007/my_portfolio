"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  Code2,
  Copy,
  Globe,
  Mail,
  MapPin,
  MousePointer2,
  Send,
  Sparkles,
  Terminal,
} from "lucide-react";

const PROJECTS = [
  {
    num: "01",
    title: "AIRNEST",
    subtitle: "3D Interactive Air-Quality & Weather App",
    agent: "Frontend",
    agentColor: "#3B82F6",
    points: [
      "Supports all 22 official Indian languages with multilingual TTS & voice NLP queries.",
      "Scroll-triggered 3D transitions, outdoor calendar clash detection & clean-air advisor.",
    ],
    stack: ["Next.js", "Three.js", "TypeScript", "Tailwind"],
    link: "https://github.com/priyanshu19032007",
  },
  {
    num: "02",
    title: "RTO TRAJECTORY ENGINE",
    subtitle: "Multi-State ANPR Surveillance & Tracking",
    agent: "AI Agent",
    agentColor: "#10B981",
    points: [
      "Real-time vehicle detection, multi-object tracking & Indian license plate OCR pipeline.",
      "Built & deployed prototype for Smart India Hackathon (SIH) 2026 internal round.",
    ],
    stack: ["Python", "YOLOv8", "ByteTrack", "PaddleOCR", "FastAPI"],
    link: "https://github.com/priyanshu19032007/Multi-State-ANPR-Surveillance-RTO-Trajectory-Engine-prototype",
  },
  {
    num: "03",
    title: "RAKSHAK AI",
    subtitle: "Smart City Surveillance & Incident Response",
    agent: "Design",
    agentColor: "#FF3B00",
    points: [
      "3rd Place Winner at GDG on Campus Code Rush Hackathon (KITS Ramtek).",
      "Automated anomaly detection and real-time alert dispatch powered by Computer Vision.",
    ],
    stack: ["Python", "OpenCV", "Firebase", "Gemini API"],
    link: "https://github.com/priyanshu19032007",
  },
  {
    num: "04",
    title: "GRAPH SOCIAL ENGINE",
    subtitle: "Raw C Socket Server & Friend Graph Engine",
    agent: "Systems",
    agentColor: "#A855F7",
    points: [
      "Custom multi-client HTTP web server written from scratch using raw C network sockets.",
      "Implements BFS/DFS graph traversal for mutual-friend ranking and recommendations.",
    ],
    stack: ["C", "Raw Sockets", "Graph Algorithms", "HTML/CSS"],
    link: "https://github.com/priyanshu19032007",
  },
  {
    num: "05",
    title: "SMARTVOTER",
    subtitle: "AI Political Campaign Poster Face Analyzer",
    agent: "AI Agent",
    agentColor: "#10B981",
    points: [
      "AI-powered political campaign poster face analyzer with duplicate face collapsing.",
      "SQLite ECI affidavit matching and multilingual regional poster text extraction.",
    ],
    stack: ["FastAPI", "InsightFace", "SQLite", "Gemini", "Groq"],
    link: "https://github.com/priyanshu19032007/SmartVoter",
  },
];

const STACK_ITEMS = [
  "PYTHON",
  "C / SOCKETS",
  "NEXT.JS",
  "TYPESCRIPT",
  "REACT",
  "FASTAPI",
  "OPENCV",
  "YOLOV8",
  "LINUX",
  "DOCKER",
  "GIT & GITHUB",
  "FRAMER MOTION",
];

const MILESTONES = [
  {
    year: "2026",
    role: "SIH 2026 Team Lead — ANPR Trajectory Engine",
    org: "Smart India Hackathon Internal Round • KITS Ramtek",
  },
  {
    year: "2026",
    role: "3rd Place Winner — Code Rush Hackathon",
    org: "Google Developer Groups (GDG) on Campus • Rakshak AI",
  },
  {
    year: "2026",
    role: "National Competition Presenter — Big Brand Theory",
    org: "IIT-BHU • Strategic Turnaround Deck for Ola Electric",
  },
  {
    year: "2025–2029",
    role: "B.Tech in Computer Science (AI & ML)",
    org: "Kavikulguru Institute of Technology & Science (KITS), Ramtek",
  },
];

function FigmaConstructFrame({
  children,
  label = "Frame",
  agentName = "Design",
  agentColor = "#FF3B00",
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  label?: string;
  agentName?: string;
  agentColor?: string;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: false, amount: 0.25 }}
      className={`group relative ${className}`}
    >
      <motion.div
        variants={{
          hidden: { scaleX: 0, scaleY: 0, opacity: 0 },
          visible: {
            scaleX: 1,
            scaleY: 1,
            opacity: 1,
            transition: { duration: 0.75, delay, ease: [0.22, 1, 0.36, 1] },
          },
        }}
        style={{ transformOrigin: "top left", borderColor: agentColor }}
        className="pointer-events-none absolute inset-0 z-20 border border-dashed opacity-80 group-hover:border-solid group-hover:opacity-100 transition-opacity"
      >
        <span
          style={{ borderColor: agentColor }}
          className="absolute -top-1 -left-1 h-2 w-2 border bg-[#0A0A0A]"
        />
        <span
          style={{ borderColor: agentColor }}
          className="absolute -top-1 -right-1 h-2 w-2 border bg-[#0A0A0A]"
        />
        <span
          style={{ borderColor: agentColor }}
          className="absolute -bottom-1 -left-1 h-2 w-2 border bg-[#0A0A0A]"
        />
        <span
          style={{ borderColor: agentColor }}
          className="absolute -bottom-1 -right-1 h-2 w-2 border bg-[#0A0A0A]"
        />

        <span
          style={{ backgroundColor: agentColor }}
          className="absolute -top-5 left-0 px-1.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-white"
        >
          {label}
        </span>
      </motion.div>

      <motion.div
        variants={{
          hidden: { left: "0%", top: "0%", opacity: 0, scale: 0.8 },
          visible: {
            left: ["0%", "100%", "93%"],
            top: ["0%", "100%", "90%"],
            opacity: [0, 1, 1],
            scale: 1,
            transition: {
              duration: 1.0,
              delay,
              ease: [0.22, 1, 0.36, 1],
            },
          },
        }}
        className="pointer-events-none absolute z-30 flex items-start gap-1"
      >
        <MousePointer2
          className="h-4 w-4 -rotate-12 drop-shadow-md"
          style={{ color: agentColor, fill: agentColor }}
        />
        <span
          style={{ backgroundColor: agentColor }}
          className="mt-3 whitespace-nowrap rounded-full px-2 py-0.5 text-[10px] font-bold text-white shadow-lg"
        >
          {agentName}
        </span>
      </motion.div>

      <motion.div
        variants={{
          hidden: { opacity: 0, y: 16, scale: 0.97 },
          visible: {
            opacity: 1,
            y: 0,
            scale: 1,
            transition: { duration: 0.5, delay: delay + 0.38, ease: "easeOut" },
          },
        }}
        className="relative z-10 h-full"
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

export default function PortfolioPage() {
  const [copied, setCopied] = useState<string | null>(null);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  const WEB3FORMS_ACCESS_KEY = "b5539e98-c1f3-4d4d-b528-d3f4877cdf45";

  const handleCopy = (text: string, key: string) => {
    navigator.clipboard.writeText(text);
    setCopied(key);
    setTimeout(() => setCopied(null), 2000);
  };

  const handleContactSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("sending");

    const form = e.currentTarget;
    const formData = new FormData(form);
    formData.append("access_key", WEB3FORMS_ACCESS_KEY);
    formData.append("subject", "New Message from Portfolio Website");
    formData.append("from_name", "Priyanshu Portfolio");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });
      const data = await response.json();

      if (data.success) {
        setStatus("sent");
        form.reset();
        setTimeout(() => setStatus("idle"), 4000);
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <div className="relative min-h-screen bg-[#0A0A0A] text-white selection:bg-[#FF3B00] selection:text-white">
      {/* Top Floating Pill Navbar */}
      <header className="fixed top-5 left-1/2 z-50 -translate-x-1/2">
        <nav className="flex items-center gap-5 rounded-full border border-[#262626] bg-[#111111]/85 px-5 py-2.5 backdrop-blur-md shadow-2xl">
          <a href="#home" className="flex items-center gap-2 font-mono text-xs font-bold tracking-widest">
            <span className="h-2.5 w-2.5 rounded-full bg-[#FF3B00] animate-pulse" />
            <span>PB.DEV</span>
          </a>
          <div className="hidden sm:flex items-center gap-5 text-xs font-medium text-[#A3A3A3]">
            <a href="#home" className="hover:text-white transition-colors">Home</a>
            <a href="#work" className="hover:text-white transition-colors">Work</a>
            <a href="#stack" className="hover:text-white transition-colors">Stack</a>
            <a href="#about" className="hover:text-white transition-colors">About</a>
            <a href="#contact" className="hover:text-white transition-colors">Contact</a>
          </div>
          <a
            href="#contact"
            className="rounded-full bg-[#FF3B00] px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-white hover:bg-[#e03500] transition-colors"
          >
            Hire Me
          </a>
        </nav>
      </header>

      {/* Bottom Live Status Bar */}
      <div className="fixed bottom-4 left-1/2 z-50 -translate-x-1/2">
        <div className="flex items-center gap-3 rounded-full border border-[#262626] bg-[#111111]/90 px-4 py-1.5 text-[11px] font-mono text-[#A3A3A3] backdrop-blur-md">
          <span className="flex items-center gap-1.5 text-emerald-400">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-ping" />
            CANVAS LIVE
          </span>
          <span className="text-[#333]">|</span>
          <span>SCROLL TO REVEAL</span>
          <span className="text-[#333]">|</span>
          <a href="#contact" className="text-[#FF3B00] font-bold hover:underline">
            OPEN TO WORK ↗
          </a>
        </div>
      </div>

      {/* 1. HERO SECTION */}
      <section id="home" className="relative mx-auto max-w-7xl px-6 pt-32 pb-20 md:pt-36 md:pb-28">
        <div className="pointer-events-none select-none overflow-hidden text-center">
          <motion.h2
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="text-[16vw] md:text-[13.5vw] font-black uppercase leading-[0.82] tracking-tighter text-[#FF3B00]"
          >
            PORTFOLIO
          </motion.h2>
        </div>

        <div className="relative z-10 -mt-8 md:-mt-16 grid grid-cols-1 items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <FigmaConstructFrame
              label="Hero_Copy"
              agentName="Design"
              agentColor="#FF3B00"
              delay={0.05}
              className="p-5 sm:p-6"
            >
              <div className="space-y-5">
                <div className="inline-flex items-center gap-2 border border-[#262626] bg-[#121212] px-3 py-1 text-xs font-mono text-[#A3A3A3]">
                  <Sparkles className="h-3.5 w-3.5 text-[#FF3B00]" />
                  <span>HELLO, I&apos;M</span>
                </div>

                <h1 className="text-5xl sm:text-6xl md:text-7xl font-black uppercase leading-[0.9] tracking-tight">
                  PRIYANSHU
                  <br />
                  <span className="text-white">BARAPATRE</span>
                </h1>

                <p className="font-mono text-sm md:text-base font-bold uppercase tracking-widest text-[#FF3B00]">
                  AI &amp; FULL-STACK BUILDER
                </p>

                <p className="max-w-lg text-sm md:text-base leading-relaxed text-[#999999]">
                  B.Tech CSE (AI &amp; ML) student at KITS Ramtek building real-world AI systems,
                  computer vision pipelines, raw systems software, and interactive web apps.
                </p>

                <div className="flex flex-wrap items-center gap-4 pt-1">
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-2 bg-[#FF3B00] px-6 py-3.5 text-xs font-bold uppercase tracking-widest text-white hover:bg-[#e03500] transition-all"
                  >
                    Work With Me <ArrowUpRight className="h-4 w-4" />
                  </a>
                  <a
                    href="#work"
                    className="inline-flex items-center gap-2 border border-[#2A2A2A] bg-[#111111] px-6 py-3.5 text-xs font-bold uppercase tracking-widest text-white hover:border-[#FF3B00] transition-all"
                  >
                    View Projects
                  </a>
                </div>

                <div className="pt-1 font-mono text-[11px] uppercase tracking-wider text-[#777777]">
                  BASED IN MAHARASHTRA, INDIA • OPEN TO INTERNSHIPS &amp; FREELANCE
                </div>
              </div>
            </FigmaConstructFrame>
          </div>

          <div className="lg:col-span-4 flex justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: false, amount: 0.25 }}
              transition={{ duration: 0.8, delay: 0.15 }}
              className="relative flex items-end justify-center"
            >
              <div className="pointer-events-none absolute inset-6 rounded-full bg-gradient-to-t from-[#FF3B00]/30 via-[#FF3B00]/10 to-transparent blur-3xl" />

              <div
                className="relative h-[400px] w-[320px] sm:h-[450px] sm:w-[360px]"
                style={{
                  WebkitMaskImage:
                    "radial-gradient(ellipse 75% 82% at 50% 42%, black 52%, transparent 96%)",
                  maskImage:
                    "radial-gradient(ellipse 75% 82% at 50% 42%, black 52%, transparent 96%)",
                }}
              >
                <img
                  src="/hero.png"
                  alt="Priyanshu Barapatre"
                  className="h-full w-full object-cover object-top mix-blend-lighten contrast-110"
                />
              </div>

              <motion.div
                animate={{ x: [0, 14, -8, 0], y: [0, -10, 6, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                className="pointer-events-none absolute top-14 right-4 z-30 flex items-start gap-1"
              >
                <MousePointer2 className="h-4 w-4 -rotate-12 text-[#3B82F6] fill-[#3B82F6]" />
                <span className="mt-3 rounded-full bg-[#3B82F6] px-2 py-0.5 text-[10px] font-bold text-white shadow-lg">
                  Frontend
                </span>
              </motion.div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.25 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="lg:col-span-2 flex lg:flex-col justify-between gap-6 border-t lg:border-t-0 lg:border-l border-[#1F1F1F] pt-6 lg:pt-0 lg:pl-6"
          >
            <div>
              <div className="text-3xl md:text-4xl font-black text-[#FF3B00]">10+</div>
              <div className="font-mono text-[11px] uppercase tracking-wider text-[#888888]">
                Projects Shipped
              </div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-black text-[#FF3B00]">04+</div>
              <div className="font-mono text-[11px] uppercase tracking-wider text-[#888888]">
                Hackathons
              </div>
            </div>
            <div>
              <div className="text-3xl md:text-4xl font-black text-[#FF3B00]">2029</div>
              <div className="font-mono text-[11px] uppercase tracking-wider text-[#888888]">
                B.Tech Grad
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. SELECTED WORK SECTION */}
      <section id="work" className="mx-auto max-w-7xl border-t border-[#1F1F1F] px-6 py-24">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="flex flex-col justify-between gap-8 md:flex-row md:items-end pb-14"
        >
          <div>
            <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#FF3B00]">
              // SELECTED WORK
            </p>
            <h2 className="mt-2 text-4xl sm:text-6xl font-black uppercase tracking-tight">
              WORK THAT <span className="text-[#FF3B00]">SHIPS.</span>
            </h2>
          </div>

          <div className="grid grid-cols-3 gap-3">
            {[
              { val: "04", label: "Featured" },
              { val: "02", label: "Podiums" },
              { val: "10+", label: "Built" },
            ].map((stat) => (
              <div key={stat.label} className="border border-[#1F1F1F] bg-[#101010] px-4 py-3 text-center">
                <div className="text-xl font-black text-[#FF3B00]">{stat.val}</div>
                <div className="font-mono text-[10px] uppercase text-[#888888]">{stat.label}</div>
              </div>
            ))}
          </div>
        </motion.div>

        <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
          {PROJECTS.map((project, idx) => (
            <FigmaConstructFrame
              key={project.num}
              label={`Card_${project.num}`}
              agentName={project.agent}
              agentColor={project.agentColor}
              delay={idx * 0.12}
              className="bg-[#0E0E0E]"
            >
              <div className="flex h-full flex-col justify-between p-7 md:p-9">
                <div>
                  <div className="flex items-start justify-between">
                    <span className="text-4xl md:text-5xl font-black text-[#FF3B00]">
                      {project.num}
                    </span>
                    <a
                      href={project.link}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 border border-[#262626] px-3 py-1.5 font-mono text-xs font-bold uppercase text-white hover:border-[#FF3B00] hover:bg-[#FF3B00] transition-colors"
                    >
                      LIVE <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>

                  <h3 className="mt-6 text-2xl md:text-3xl font-black uppercase tracking-tight">
                    {project.title}
                  </h3>
                  <p className="mt-1 font-mono text-xs text-[#FF3B00]">{project.subtitle}</p>

                  <ul className="mt-5 space-y-2.5 text-sm text-[#999999]">
                    {project.points.map((pt, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <span className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#FF3B00]" />
                        <span>{pt}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 flex flex-wrap gap-2 border-t border-[#1F1F1F] pt-5">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="border border-[#242424] bg-[#141414] px-2.5 py-1 font-mono text-[11px] text-[#CCCCCC]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </FigmaConstructFrame>
          ))}
        </div>
      </section>

      {/* 3. TECH STACK MARQUEE & MILESTONES */}
      <section id="stack" className="border-t border-[#1F1F1F] py-24">
        <div className="overflow-hidden border-y border-[#1F1F1F] bg-[#0E0E0E] py-5">
          <div className="animate-marquee flex items-center gap-10">
            {[...STACK_ITEMS, ...STACK_ITEMS].map((item, i) => (
              <div key={i} className="flex items-center gap-3 font-mono text-sm font-bold tracking-widest text-white">
                <Terminal className="h-4 w-4 text-[#FF3B00]" />
                <span>{item}</span>
                <span className="text-[#333333]">///</span>
              </div>
            ))}
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: false, amount: 0.25 }}
          transition={{ duration: 0.6 }}
          className="mx-auto mt-20 max-w-7xl px-6"
        >
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#FF3B00]">
                // TRACK RECORD
              </p>
              <h2 className="mt-3 text-4xl sm:text-6xl font-black uppercase leading-[0.95]">
                BUILT FAST.
                <br />
                SHIPPED REAL.
                <br />
                <span className="text-[#FF3B00]">10+.</span>
              </h2>
            </div>

            <div className="lg:col-span-7 divide-y divide-[#1F1F1F] border-y border-[#1F1F1F]">
              {MILESTONES.map((m, idx) => (
                <div
                  key={idx}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 py-6 hover:bg-[#111111] px-4 transition-colors"
                >
                  <div>
                    <h3 className="text-lg font-bold text-white">{m.role}</h3>
                    <p className="mt-1 text-xs font-mono text-[#888888]">{m.org}</p>
                  </div>
                  <span className="w-fit shrink-0 bg-[#FF3B00] px-3 py-1 font-mono text-xs font-bold text-white">
                    {m.year}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </section>

      {/* 4. ABOUT & PRINCIPLES */}
      <section id="about" className="mx-auto max-w-7xl border-t border-[#1F1F1F] px-6 py-24">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.25 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 space-y-6"
          >
            <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#FF3B00]">
              // ABOUT &amp; PRINCIPLES
            </p>
            <h2 className="text-4xl sm:text-5xl font-black uppercase leading-[0.95]">
              NOT JUST CODE.
              <br />
              <span className="text-[#FF3B00]">CODE THAT SHIPS.</span>
            </h2>
            <p className="text-sm md:text-base leading-relaxed text-[#999999]">
              I&apos;m Priyanshu Barapatre, a second-year B.Tech CSE (AI &amp; ML) student at KITS
              Ramtek. From low-level C HTTP socket servers and 8085 assembly to real-time YOLOv8
              computer vision pipelines and 3D Next.js web experiences, I love turning ideas into
              working products fast.
            </p>

            <div className="bg-[#FF3B00] p-7 text-white">
              <p className="font-mono text-xs uppercase tracking-widest opacity-80">CORE MANTRA</p>
              <p className="mt-2 text-2xl font-black uppercase tracking-tight">
                &ldquo;BUILD FAST, TEST REAL, SHIP WITH PURPOSE.&rdquo;
              </p>
            </div>
          </motion.div>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {[
              {
                title: "01 / FIRST PRINCIPLES",
                desc: "Understand how systems work under the hood—from raw sockets to neural nets.",
                agent: "AI Agent",
                color: "#10B981",
              },
              {
                title: "02 / RAPID PROTOTYPING",
                desc: "Move from rough sketch to deployed live MVP in hours, not weeks.",
                agent: "Frontend",
                color: "#3B82F6",
              },
              {
                title: "03 / AI-NATIVE WORKFLOW",
                desc: "Combine Python, OpenCV, and modern LLMs to automate complex tasks.",
                agent: "Design",
                color: "#FF3B00",
              },
              {
                title: "04 / BRUTALIST CLARITY",
                desc: "Clean interfaces, fast load times, and zero unnecessary bloat.",
                agent: "Recruiter",
                color: "#A855F7",
              },
            ].map((p, idx) => (
              <FigmaConstructFrame
                key={p.title}
                label="Principle"
                agentName={p.agent}
                agentColor={p.color}
                delay={idx * 0.1}
                className="bg-[#0E0E0E]"
              >
                <div className="p-6">
                  <h3 className="font-mono text-xs font-bold text-[#FF3B00]">{p.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#AAAAAA]">{p.desc}</p>
                </div>
              </FigmaConstructFrame>
            ))}
          </div>
        </div>
      </section>

      {/* 5. CONTACT SECTION */}
      <section id="contact" className="mx-auto max-w-7xl border-t border-[#1F1F1F] px-6 pt-24 pb-32">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 items-start">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.25 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 space-y-4"
          >
            <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#FF3B00]">
              // GET IN TOUCH
            </p>
            <h2 className="text-4xl sm:text-6xl font-black uppercase leading-[0.92]">
              LET&apos;S WORK
              <br />
              <span className="text-[#FF3B00]">TOGETHER.</span>
            </h2>
            <p className="text-sm text-[#888888]">
              Looking for an AI/ML or Full-Stack intern, hackathon teammate, or freelance builder?
              Reach out directly.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: false, amount: 0.25 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-3 space-y-3"
          >
            {[
              {
                key: "github",
                label: "GITHUB",
                val: "github.com/priyanshu19032007",
                icon: Code2,
              },
              {
                key: "email",
                label: "EMAIL",
                val: "priyanshubarapatre7@gmail.com",
                icon: Mail,
              },
              {
                key: "linkedin",
                label: "LINKEDIN",
                val: "linkedin.com/in/priyanshu-barapatre",
                icon: Globe,
              },
              {
                key: "loc",
                label: "LOCATION",
                val: "Maharashtra, India",
                icon: MapPin,
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.key}
                  onClick={() => handleCopy(item.val, item.key)}
                  className="flex w-full items-center justify-between border border-[#1F1F1F] bg-[#0F0F0F] p-3.5 text-left hover:border-[#FF3B00] transition-colors"
                >
                  <div className="flex items-center gap-3 overflow-hidden">
                    <Icon className="h-4 w-4 shrink-0 text-[#FF3B00]" />
                    <div className="truncate">
                      <div className="font-mono text-[10px] text-[#777777]">{item.label}</div>
                      <div className="truncate text-xs font-medium text-white">{item.val}</div>
                    </div>
                  </div>
                  {copied === item.key ? (
                    <Check className="h-4 w-4 shrink-0 text-emerald-400" />
                  ) : (
                    <Copy className="h-4 w-4 shrink-0 text-[#666666]" />
                  )}
                </button>
              );
            })}
          </motion.div>

          <div className="lg:col-span-4">
            <FigmaConstructFrame
              label="Contact_Form"
              agentName="Recruiter"
              agentColor="#FF3B00"
              className="bg-[#101010]"
            >
              <div className="p-7">
                <h3 className="text-2xl font-black uppercase">
                  SHIP IT <span className="text-[#FF3B00]">FOR REAL.</span>
                </h3>
                <form onSubmit={handleContactSubmit} className="mt-5 space-y-4">
                  <input
                    type="text"
                    name="name"
                    required
                    placeholder="Your Name"
                    className="w-full border border-[#262626] bg-[#0A0A0A] px-3.5 py-2.5 text-sm text-white placeholder-[#666666] focus:border-[#FF3B00] focus:outline-none"
                  />
                  <input
                    type="email"
                    name="email"
                    required
                    placeholder="Your Email"
                    className="w-full border border-[#262626] bg-[#0A0A0A] px-3.5 py-2.5 text-sm text-white placeholder-[#666666] focus:border-[#FF3B00] focus:outline-none"
                  />
                  <textarea
                    rows={3}
                    name="message"
                    required
                    placeholder="Tell me about your project or role..."
                    className="w-full border border-[#262626] bg-[#0A0A0A] px-3.5 py-2.5 text-sm text-white placeholder-[#666666] focus:border-[#FF3B00] focus:outline-none"
                  />
                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="flex w-full items-center justify-center gap-2 bg-[#FF3B00] py-3 text-xs font-bold uppercase tracking-widest text-white hover:bg-[#e03500] disabled:opacity-60 transition-colors"
                  >
                    {status === "sending"
                      ? "SENDING..."
                      : status === "sent"
                      ? "SENT TO INBOX ✓"
                      : status === "error"
                      ? "FAILED — TRY AGAIN"
                      : "SEND MESSAGE"}{" "}
                    <Send className="h-3.5 w-3.5" />
                  </button>
                </form>
              </div>
            </FigmaConstructFrame>
          </div>
        </div>
      </section>
    </div>
  );
}