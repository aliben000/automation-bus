"use client";

import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import ScrollReveal from "./ScrollReveal";
import GoldDivider from "./GoldDivider";

const TOOLS = [
  {
    name: "Claude",
    emoji: "🤖",
    role: "Chief Writer & Thinker",
    desc: "Writes copy, answers emails, builds strategy, and thinks through any problem you throw at it.",
    color: "#C9A84C",
  },
  {
    name: "Zapier",
    emoji: "⚡",
    role: "Head of Automation",
    desc: "Connects all your apps and triggers actions automatically — no code needed.",
    color: "#FF4A00",
  },
  {
    name: "Notion",
    emoji: "📋",
    role: "Chief of Operations",
    desc: "Your AI-powered second brain for tasks, projects, wikis, and SOPs.",
    color: "#F5ECD7",
  },
  {
    name: "Canva",
    emoji: "🎨",
    role: "Creative Director",
    desc: "Generates on-brand visuals, social graphics, and presentations in seconds.",
    color: "#7C4DFF",
  },
  {
    name: "HubSpot",
    emoji: "📊",
    role: "VP of Sales",
    desc: "Manages your pipeline, tracks leads, and automates follow-up sequences.",
    color: "#FF7A59",
  },
  {
    name: "Make",
    emoji: "🔗",
    role: "Systems Architect",
    desc: "Builds complex multi-step workflows visually — more powerful than Zapier for heavy automation.",
    color: "#6B2FEB",
  },
  {
    name: "Brevo",
    emoji: "📧",
    role: "Email Marketing Manager",
    desc: "Sends smart, segmented email campaigns and manages your subscriber list.",
    color: "#0092FF",
  },
  {
    name: "Fireflies",
    emoji: "🎙️",
    role: "Executive Assistant",
    desc: "Records and transcribes every call, extracts action items, and auto-sends summaries.",
    color: "#00C9A7",
  },
  {
    name: "Tidio",
    emoji: "💬",
    role: "Customer Service Rep",
    desc: "AI chatbot that answers customer questions 24/7 and captures leads automatically.",
    color: "#FFB800",
  },
  {
    name: "Buffer",
    emoji: "📱",
    role: "Social Media Manager",
    desc: "Plans, schedules, and publishes your social content across all platforms on autopilot.",
    color: "#FF4D6D",
  },
];

export default function SolutionSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px 0px" });
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <section id="tools" className="relative py-24 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto">
        <ScrollReveal>
          <p className="section-label text-center mb-4">The Solution</p>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-center text-cream mb-6 leading-tight">
            Meet Your{" "}
            <em className="text-gold italic">New Team</em>
          </h2>
          <p className="font-body text-lg text-cream-muted text-center max-w-2xl mx-auto mb-16 leading-relaxed">
            Ten specialized AI tools, each playing a specific role in your
            business. Together, they handle what a full team would — for a
            fraction of the cost.
          </p>
        </ScrollReveal>

        <motion.div
          ref={ref}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.07 } },
          }}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3"
        >
          {TOOLS.map((tool) => (
            <motion.div
              key={tool.name}
              variants={{
                hidden: { opacity: 0, scale: 0.85, y: 20 },
                visible: {
                  opacity: 1,
                  scale: 1,
                  y: 0,
                  transition: { duration: 0.45, ease: [0.21, 0.47, 0.32, 0.98] },
                },
              }}
              onMouseEnter={() => setHovered(tool.name)}
              onMouseLeave={() => setHovered(null)}
              className="relative bg-bg-card border border-border-gold p-4 cursor-default transition-all duration-300 hover:border-gold/50 hover:shadow-gold-sm group overflow-hidden"
            >
              {/* Hover glow background */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity duration-300"
                style={{ background: `radial-gradient(ellipse at center, ${tool.color}, transparent 70%)` }}
              />

              <div className="relative z-10">
                <div className="text-3xl mb-2">{tool.emoji}</div>
                <h3
                  className="font-mono text-xs font-bold tracking-wider uppercase mb-1"
                  style={{ color: tool.color }}
                >
                  {tool.name}
                </h3>
                <p className="font-mono text-[10px] text-gold-muted uppercase tracking-wide leading-tight">
                  {tool.role}
                </p>
              </div>

              {/* Tooltip on hover */}
              {hovered === tool.name && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="absolute inset-x-0 bottom-full mb-2 z-20 px-3 py-2 bg-bg-card-2 border border-gold/40 text-cream-muted text-xs font-body leading-snug shadow-gold pointer-events-none"
                >
                  {tool.desc}
                  <div className="absolute top-full left-1/2 -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gold/40" />
                </motion.div>
              )}
            </motion.div>
          ))}
        </motion.div>

        <ScrollReveal delay={0.2} className="mt-12 text-center">
          <p className="font-mono text-xs text-gold-muted tracking-widest uppercase">
            Hover any tool to see what it does for your business
          </p>
        </ScrollReveal>

        <GoldDivider />
      </div>
    </section>
  );
}
