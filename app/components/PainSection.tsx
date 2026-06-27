"use client";

import ScrollReveal, { StaggerContainer, StaggerChild } from "./ScrollReveal";
import GoldDivider from "./GoldDivider";

const PAIN_POINTS = [
  {
    icon: "📅",
    title: "Manual Posting",
    desc: "Spending hours each week scheduling and crafting social content by hand.",
    color: "text-red",
    border: "border-red/20",
  },
  {
    icon: "💬",
    title: "Slow Customer Replies",
    desc: "Losing sales because inquiries sit unanswered for hours — or days.",
    color: "text-amber",
    border: "border-amber/20",
  },
  {
    icon: "❄️",
    title: "Cold Leads Going Dark",
    desc: "Prospects slipping away while you're too busy to follow up in time.",
    color: "text-blue",
    border: "border-blue/20",
  },
  {
    icon: "📄",
    title: "Invoice Chasing",
    desc: "Manually tracking payments and sending reminders that eat your mornings.",
    color: "text-purple",
    border: "border-purple/20",
  },
];

export default function PainSection() {
  return (
    <section id="pain" className="relative py-24 px-4 sm:px-6 overflow-hidden">
      <div className="max-w-5xl mx-auto">
        <ScrollReveal>
          <p className="section-label text-center mb-4">The Problem</p>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-center text-cream mb-6 leading-tight">
            The{" "}
            <em className="text-gold italic">11:47 PM</em> Problem
          </h2>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <div className="max-w-2xl mx-auto text-center mb-6">
            <p className="font-body text-lg text-cream-muted leading-relaxed">
              It&apos;s almost midnight. Your laptop is open. You&apos;re scheduling
              tomorrow&apos;s posts, responding to a customer inquiry, and chasing
              an invoice — all at once. You started this business for{" "}
              <em className="text-cream">freedom</em>. This isn&apos;t it.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.15}>
          <div className="gold-left-border max-w-2xl mx-auto mb-16">
            <p className="font-body text-base text-cream-muted leading-relaxed">
              The truth? You&apos;re not short on drive or talent. You&apos;re short on
              time — and you&apos;re spending it on work that a{" "}
              <span className="text-gold font-semibold">well-configured AI</span>{" "}
              could handle in seconds. Most small business owners don&apos;t know
              which tools to use, how to set them up, or where to start.
              That&apos;s what this book fixes.
            </p>
          </div>
        </ScrollReveal>

        {/* Pain cards */}
        <StaggerContainer className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-16">
          {PAIN_POINTS.map((p) => (
            <StaggerChild key={p.title}>
              <div
                className={`bg-bg-card border ${p.border} p-6 h-full transition-all duration-300 hover:border-gold/40 hover:shadow-gold-sm group`}
              >
                <div className="text-3xl mb-4">{p.icon}</div>
                <h3 className={`font-mono text-sm font-bold tracking-wider uppercase mb-2 ${p.color}`}>
                  {p.title}
                </h3>
                <p className="font-body text-sm text-cream-muted leading-relaxed">
                  {p.desc}
                </p>
              </div>
            </StaggerChild>
          ))}
        </StaggerContainer>

        {/* Stat callout */}
        <ScrollReveal delay={0.1}>
          <div className="relative bg-bg-card-2 border border-border-gold p-8 sm:p-12 text-center overflow-hidden">
            <div className="absolute inset-0 bg-gold-glow opacity-50" />
            <div className="relative z-10">
              <p className="font-display text-6xl sm:text-8xl font-black text-gold glow-gold mb-4">
                20
              </p>
              <p className="font-mono text-xs tracking-[0.3em] uppercase text-gold-muted mb-3">
                Hours Per Week
              </p>
              <p className="font-body text-base sm:text-lg text-cream-muted max-w-xl mx-auto">
                The average time small business owners lose to tasks AI can now
                do for them — automatically, in the background, while you sleep.
              </p>
            </div>
          </div>
        </ScrollReveal>

        <GoldDivider />
      </div>
    </section>
  );
}
