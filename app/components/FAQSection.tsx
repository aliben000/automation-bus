"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ScrollReveal from "./ScrollReveal";
import GoldDivider from "./GoldDivider";

const FAQS = [
  {
    q: "How do I receive the book?",
    a: "After completing your PayPal purchase, you'll receive an email with a download link within minutes. The book is delivered as a high-quality PDF you can read on any device — phone, tablet, or desktop.",
  },
  {
    q: "What if I'm not technical?",
    a: "This book was written specifically for non-technical business owners. Every tool is explained from scratch with step-by-step setup instructions and plain-English guidance. If you can use email and social media, you can implement everything in this book.",
  },
  {
    q: "Do I need to pay for all 10 tools?",
    a: "No. Most of the 10 tools have generous free tiers that are more than enough to get started. The book covers exactly which plan you need at each stage. Many readers automate their business spending under $50/month total across all tools.",
  },
  {
    q: "Is there a refund policy?",
    a: "Yes — 7 days, no questions asked. If you read the book and don't feel it delivered value, email the address in your purchase confirmation for a full refund. We stand behind the content completely.",
  },
  {
    q: "Will this work for my industry?",
    a: "The frameworks in this book apply to any service-based or product-based small business — coaches, consultants, e-commerce stores, agencies, freelancers, local businesses, and more. The 50 prompts in the bundle are customizable for any niche.",
  },
];

export default function FAQSection() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="relative py-24 px-4 sm:px-6">
      <div className="max-w-3xl mx-auto">
        <ScrollReveal>
          <p className="section-label text-center mb-4">FAQ</p>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-bold text-center text-cream mb-16 leading-tight">
            Common{" "}
            <em className="text-gold italic">Questions</em>
          </h2>
        </ScrollReveal>

        <div className="space-y-2">
          {FAQS.map((faq, i) => (
            <ScrollReveal key={i} delay={i * 0.06}>
              <div className="bg-bg-card border border-border-gold overflow-hidden">
                <button
                  onClick={() => setOpen(open === i ? null : i)}
                  className="w-full flex items-center justify-between gap-4 p-6 text-left hover:bg-bg-card-2 transition-colors duration-200 group"
                >
                  <h3 className="font-body text-base sm:text-lg text-cream group-hover:text-gold transition-colors duration-200">
                    {faq.q}
                  </h3>
                  <motion.span
                    animate={{ rotate: open === i ? 45 : 0 }}
                    transition={{ duration: 0.2 }}
                    className="text-gold text-xl flex-shrink-0 leading-none"
                  >
                    ◆
                  </motion.span>
                </button>

                <AnimatePresence initial={false}>
                  {open === i && (
                    <motion.div
                      key="content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.21, 0.47, 0.32, 0.98] }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 border-t border-border-gold">
                        <p className="font-body text-cream-muted leading-relaxed pt-4 text-sm sm:text-base">
                          {faq.a}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </ScrollReveal>
          ))}
        </div>

        <GoldDivider />
      </div>
    </section>
  );
}
