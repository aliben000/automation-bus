"use client";

import ScrollReveal, { StaggerContainer, StaggerChild } from "./ScrollReveal";
import GoldDivider from "./GoldDivider";

const PAYPAL_STANDARD = "[PAYPAL_LINK_STANDARD]";
const PAYPAL_BUNDLE = "[PAYPAL_LINK_BUNDLE]";

const STANDARD_FEATURES = [
  "35-page e-book (PDF)",
  "10 AI tool deep-dives",
  "Step-by-step setup guides",
  "Chapter action steps",
  "7 complete chapters",
  "Instant download",
];

const BUNDLE_FEATURES = [
  "Everything in Standard",
  "50 copy-paste AI prompts",
  "Notion SOP templates",
  "HubSpot email sequences",
  "30-day implementation roadmap",
  "Future updates included",
];

export default function PricingSection() {
  return (
    <section id="pricing" className="relative py-24 px-4 sm:px-6 overflow-hidden">
      <div className="absolute top-0 inset-x-0 h-px bg-border-gold" />

      <div className="max-w-5xl mx-auto">
        <ScrollReveal>
          <p className="section-label text-center mb-4">Pricing</p>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-center text-cream mb-6 leading-tight">
            Choose Your{" "}
            <em className="text-gold italic">Path</em>
          </h2>
          <p className="font-body text-lg text-cream-muted text-center max-w-xl mx-auto mb-16 leading-relaxed">
            Both options include an instant PDF download and access to the full
            10-tool system. No subscriptions. No hidden fees.
          </p>
        </ScrollReveal>

        <StaggerContainer className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto" staggerDelay={0.1}>
          {/* Standard */}
          <StaggerChild>
            <div className="bg-bg-card border border-border-gold p-8 flex flex-col h-full">
              <div className="mb-6">
                <p className="section-label mb-2">Standard</p>
                <div className="flex items-baseline gap-2 mb-1">
                  <span className="font-display text-5xl font-black text-cream">
                    $19
                  </span>
                  <span className="font-display text-2xl text-cream-muted">.99</span>
                </div>
                <p className="font-body text-sm text-cream-muted">
                  The complete e-book
                </p>
              </div>

              <div className="flex-1 space-y-3 mb-8">
                {STANDARD_FEATURES.map((f) => (
                  <div key={f} className="flex items-center gap-3">
                    <span className="text-gold text-sm flex-shrink-0">◆</span>
                    <span className="font-body text-sm text-cream-muted">{f}</span>
                  </div>
                ))}
              </div>

              <a
                href={PAYPAL_STANDARD}
                className="btn-gold-outline w-full justify-center text-sm"
              >
                Buy Now — $19.99
              </a>
            </div>
          </StaggerChild>

          {/* Bundle */}
          <StaggerChild>
            <div className="relative bg-bg-card-2 border border-gold/60 p-8 flex flex-col h-full shadow-gold">
              {/* Recommended badge */}
              <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                <span className="font-mono text-[10px] tracking-[0.2em] uppercase px-4 py-1.5 bg-gold text-bg font-bold">
                  Most Popular
                </span>
              </div>

              {/* Glow */}
              <div className="absolute inset-0 bg-gold/3 pointer-events-none" />

              <div className="relative mb-6">
                <p className="section-label mb-2">Bundle</p>
                <div className="flex items-baseline gap-2 mb-1">
                  <span className="font-display text-5xl font-black text-gold glow-gold">
                    $39
                  </span>
                  <span className="font-display text-2xl text-gold/60">.99</span>
                </div>
                <p className="font-body text-sm text-cream-muted">
                  Book + Prompt Vault + Templates
                </p>
              </div>

              <div className="relative flex-1 space-y-3 mb-8">
                {BUNDLE_FEATURES.map((f, i) => (
                  <div key={f} className="flex items-center gap-3">
                    <span className={`text-sm flex-shrink-0 ${i === 0 ? "text-gold-muted" : "text-gold"}`}>
                      {i === 0 ? "◆" : "✦"}
                    </span>
                    <span className={`font-body text-sm ${i === 0 ? "text-cream-muted" : "text-cream"}`}>
                      {f}
                    </span>
                  </div>
                ))}
              </div>

              <a
                href={PAYPAL_BUNDLE}
                className="relative btn-gold w-full justify-center text-sm"
              >
                Get the Bundle — $39.99
              </a>
            </div>
          </StaggerChild>
        </StaggerContainer>

        {/* Trust signals */}
        <ScrollReveal delay={0.2} className="mt-12">
          <div className="flex flex-wrap items-center justify-center gap-6 text-gold-muted font-mono text-xs tracking-widest uppercase">
            <span>🔒 Secure Checkout via PayPal</span>
            <span className="text-border-gold hidden sm:block">|</span>
            <span>📧 Instant Email Delivery</span>
            <span className="text-border-gold hidden sm:block">|</span>
            <span>↩ 7-Day Money Back Guarantee</span>
          </div>
        </ScrollReveal>

        <GoldDivider />
      </div>
    </section>
  );
}
