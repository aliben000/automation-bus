"use client";

import ScrollReveal, { StaggerContainer, StaggerChild } from "./ScrollReveal";
import GoldDivider from "./GoldDivider";

const CHAPTERS = [
  {
    num: "01",
    title: "The Silent Killer",
    hook: "Why your biggest threat isn't competition — it's the invisible 20 hours a week you're hemorrhaging to manual work.",
    color: "text-red",
    borderColor: "border-red/30",
  },
  {
    num: "02",
    title: "The 10-Tool Stack",
    hook: "Meet the AI team that never sleeps, never quits, and costs less than a single part-time hire.",
    color: "text-amber",
    borderColor: "border-amber/30",
  },
  {
    num: "03",
    title: "Automate Your Marketing",
    hook: "How to use Claude + Canva + Buffer to run a full content engine without touching it daily.",
    color: "text-gold",
    borderColor: "border-gold/30",
  },
  {
    num: "04",
    title: "Automate Customer Service",
    hook: "Tidio + Claude trained on your FAQs = a 24/7 support rep that never takes a sick day.",
    color: "text-teal",
    borderColor: "border-teal/30",
  },
  {
    num: "05",
    title: "Automate Sales & Leads",
    hook: "Build HubSpot sequences that follow up at the perfect moment — while you focus on closing.",
    color: "text-blue",
    borderColor: "border-blue/30",
  },
  {
    num: "06",
    title: "Automate Operations",
    hook: "Zapier + Make + Notion create the invisible infrastructure that keeps your business running.",
    color: "text-purple",
    borderColor: "border-purple/30",
  },
  {
    num: "07",
    title: "30-Day Roadmap + 50 Bonus Prompts",
    hook: "A week-by-week implementation plan and 50 copy-paste AI prompts so you start on Day 1, not someday.",
    color: "text-gold",
    borderColor: "border-gold/40",
    badge: "Bonus",
  },
];

export default function ChaptersSection() {
  return (
    <section id="chapters" className="relative py-24 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto">
        <ScrollReveal>
          <p className="section-label text-center mb-4">Inside the Book</p>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-center text-cream mb-6 leading-tight">
            What&apos;s{" "}
            <em className="text-gold italic">Inside</em>
          </h2>
          <p className="font-body text-lg text-cream-muted text-center max-w-2xl mx-auto mb-16 leading-relaxed">
            Seven chapters. Every section ends with a concrete action step — not
            just theory, but the exact setup and prompts you need.
          </p>
        </ScrollReveal>

        <StaggerContainer className="space-y-4" staggerDelay={0.08}>
          {CHAPTERS.map((ch) => (
            <StaggerChild key={ch.num}>
              <div
                className={`relative bg-bg-card border ${ch.borderColor} p-6 sm:p-8 transition-all duration-300 hover:border-gold/50 hover:shadow-gold-sm group flex flex-col sm:flex-row gap-6 items-start`}
              >
                {/* Chapter number */}
                <div className="flex-shrink-0">
                  <span className={`font-mono font-bold text-4xl sm:text-5xl ${ch.color} opacity-40 group-hover:opacity-70 transition-opacity duration-300 leading-none`}>
                    {ch.num}
                  </span>
                </div>

                {/* Content */}
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-cream">
                      {ch.title}
                    </h3>
                    {ch.badge && (
                      <span className="font-mono text-[10px] tracking-widest uppercase px-2 py-0.5 bg-gold/20 text-gold border border-gold/30">
                        {ch.badge}
                      </span>
                    )}
                  </div>
                  <p className="font-body text-cream-muted leading-relaxed text-sm sm:text-base">
                    {ch.hook}
                  </p>
                </div>

                {/* Thin gold line on hover */}
                <div className={`absolute left-0 top-0 bottom-0 w-0.5 bg-gradient-to-b from-transparent via-gold to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
              </div>
            </StaggerChild>
          ))}
        </StaggerContainer>

        <GoldDivider />
      </div>
    </section>
  );
}
