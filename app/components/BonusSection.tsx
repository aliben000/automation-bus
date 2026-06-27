"use client";

import ScrollReveal from "./ScrollReveal";
import GoldDivider from "./GoldDivider";

const SAMPLE_PROMPTS = [
  "Write a week of Instagram captions for a [business type] focused on [topic]",
  "Draft a follow-up email sequence for a lead who hasn't responded in 5 days",
  "Create an FAQ response template for our most common customer objection",
  "Build a social proof post using this customer review: [paste review]",
  "Write a cold outreach DM for [ideal client] offering [your service]",
];

export default function BonusSection() {
  return (
    <section id="bonus" className="relative py-24 px-4 sm:px-6 overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gold/5 blur-[120px] pointer-events-none" />

      <div className="max-w-5xl mx-auto relative z-10">
        <ScrollReveal>
          <p className="section-label text-center mb-4">Bonus Vault</p>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-center text-cream mb-6 leading-tight">
            50 Copy-Paste
            <br />
            <em className="text-gold italic">AI Prompts</em>
          </h2>
          <p className="font-body text-lg text-cream-muted text-center max-w-2xl mx-auto mb-16 leading-relaxed">
            Included with the Bundle — a vault of 50 ready-to-use prompts for
            Claude, covering every part of your business. Just fill in the
            brackets and go.
          </p>
        </ScrollReveal>

        {/* Stacked vault visual */}
        <ScrollReveal delay={0.15}>
          <div className="relative max-w-2xl mx-auto mb-16">
            {/* Stack layers */}
            <div className="absolute inset-x-4 -bottom-4 h-full bg-bg-card-2 border border-border-dark" />
            <div className="absolute inset-x-2 -bottom-2 h-full bg-bg-card border border-border-gold/50" />

            {/* Main card */}
            <div className="relative bg-bg-card border border-gold/60 p-8 sm:p-10 shadow-gold">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <p className="section-label mb-1">Bonus Vault</p>
                  <h3 className="font-display text-2xl font-bold text-cream">
                    The Prompt Library
                  </h3>
                </div>
                <div className="text-right">
                  <p className="font-mono text-4xl font-bold text-gold">50</p>
                  <p className="font-mono text-xs text-gold-muted uppercase tracking-wider">Prompts</p>
                </div>
              </div>

              {/* Sample prompts list */}
              <div className="space-y-3 mb-6">
                {SAMPLE_PROMPTS.map((prompt, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-3 bg-bg p-3 border border-border-dark"
                  >
                    <span className="font-mono text-gold text-xs mt-0.5 flex-shrink-0">
                      #{String(i + 1).padStart(2, "0")}
                    </span>
                    <p className="font-mono text-xs text-cream-muted leading-relaxed">
                      {prompt}
                    </p>
                  </div>
                ))}
                <div className="flex items-center justify-center gap-2 py-3 border border-border-dark border-dashed">
                  <span className="font-mono text-xs text-gold-muted tracking-widest">
                    + 45 more prompts inside the vault
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                {["Marketing", "Sales", "Customer Service", "Operations", "Content"].map((cat) => (
                  <span
                    key={cat}
                    className="font-mono text-[10px] tracking-widest uppercase px-3 py-1 bg-gold/10 text-gold border border-gold/20"
                  >
                    {cat}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </ScrollReveal>

        {/* Also includes */}
        <ScrollReveal delay={0.2}>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto">
            {[
              { icon: "📝", title: "Notion Templates", desc: "Pre-built SOPs and project management templates ready to duplicate" },
              { icon: "📊", title: "HubSpot Sequences", desc: "Plug-and-play email sequences for lead nurture and follow-up" },
              { icon: "🗓️", title: "30-Day Roadmap", desc: "A week-by-week plan to implement all 10 tools in one month" },
            ].map((item) => (
              <div key={item.title} className="bg-bg-card border border-border-gold p-5 text-center">
                <div className="text-2xl mb-3">{item.icon}</div>
                <h4 className="font-mono text-xs font-bold tracking-wider uppercase text-gold mb-2">
                  {item.title}
                </h4>
                <p className="font-body text-xs text-cream-muted leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </ScrollReveal>

        <GoldDivider />
      </div>
    </section>
  );
}
