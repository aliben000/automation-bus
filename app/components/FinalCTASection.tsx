"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import ScrollReveal from "./ScrollReveal";

const PAYPAL_LINK = "[PAYPAL_LINK_BUNDLE]";

export default function FinalCTASection() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) setSubmitted(true);
  };

  return (
    <section
      id="cta"
      className="relative py-32 px-4 sm:px-6 overflow-hidden"
      style={{
        background:
          "radial-gradient(ellipse at 50% 100%, #1a1408 0%, #0D0B06 60%)",
      }}
    >
      {/* Gold glow bottom */}
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-gold/8 blur-[100px] pointer-events-none" />
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-border-gold to-transparent" />

      <div className="relative z-10 max-w-3xl mx-auto text-center">
        <ScrollReveal>
          <p className="section-label mb-6">Ready?</p>
          <h2 className="font-display text-4xl sm:text-5xl md:text-7xl font-bold text-cream mb-6 leading-tight">
            Your autopilot
            <br />
            starts{" "}
            <em className="text-gold glow-gold italic">today.</em>
          </h2>
          <p className="font-body text-lg text-cream-muted mb-12 max-w-xl mx-auto leading-relaxed">
            Stop working nights. Stop doing manually what AI can handle in
            seconds. Get the book, follow the 30-day roadmap, and reclaim 20
            hours every week — starting this month.
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.1}>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <a href={PAYPAL_LINK} className="btn-gold text-base px-12 py-5">
              Get the Bundle — $39.99
            </a>
            <a href="#pricing" className="btn-gold-outline text-base px-12 py-5">
              Book Only — $19.99
            </a>
          </div>
        </ScrollReveal>

        {/* Divider */}
        <ScrollReveal delay={0.15}>
          <div className="flex items-center gap-4 mb-12">
            <div className="flex-1 h-px bg-border-gold" />
            <span className="text-gold-muted font-mono text-xs uppercase tracking-widest">
              or
            </span>
            <div className="flex-1 h-px bg-border-gold" />
          </div>
        </ScrollReveal>

        {/* Email lead magnet */}
        <ScrollReveal delay={0.2}>
          <div className="bg-bg-card border border-border-gold p-8">
            <p className="section-label mb-3">Free Resource</p>
            <h3 className="font-display text-2xl font-bold text-cream mb-2">
              Get 5 Free AI Workflows
            </h3>
            <p className="font-body text-sm text-cream-muted mb-6 max-w-md mx-auto">
              Not ready to buy yet? Enter your email and I&apos;ll send you 5
              ready-to-use automation workflows — completely free, no strings.
            </p>

            {submitted ? (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-gold font-mono text-sm tracking-wider uppercase py-4"
              >
                ✦ Check your inbox — workflows are on their way.
              </motion.div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
              >
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  className="flex-1 bg-bg border border-border-gold px-4 py-3 font-mono text-sm text-cream placeholder-gold-muted focus:outline-none focus:border-gold transition-colors duration-200"
                />
                <button
                  type="submit"
                  className="btn-gold text-xs px-6 py-3 whitespace-nowrap"
                >
                  Send Workflows
                </button>
              </form>
            )}
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
