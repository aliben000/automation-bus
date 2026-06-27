"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const TIMES = [
  { time: "11:47", period: "PM", label: "Before" },
  { time: "11:52", period: "PM", label: "Before" },
  { time: "12:13", period: "AM", label: "Before" },
  { time: "1:30", period: "AM", label: "Before" },
  { time: "3:00", period: "AM", label: "Before" },
  { time: "5:45", period: "AM", label: "After" },
  { time: "7:00", period: "AM", label: "After" },
  { time: "9:14", period: "AM", label: "After" },
];

export default function AnimatedClock() {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    const delay = index < 4 ? 800 : index < 6 ? 600 : 1200;
    const timer = setTimeout(() => {
      if (index < TIMES.length - 1) {
        setIndex((i) => i + 1);
      } else {
        setTimeout(() => {
          setIndex(0);
        }, 3000);
      }
    }, delay);
    return () => clearTimeout(timer);
  }, [index]);

  const current = TIMES[index];
  const isAfter = current.label === "After";

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="relative flex items-center justify-center">
        {/* Outer glow ring */}
        <div
          className={`absolute inset-0 rounded-full blur-2xl transition-all duration-1000 ${
            isAfter
              ? "bg-gold/10 scale-110"
              : "bg-red/5 scale-100"
          }`}
        />

        <div
          className={`relative border transition-colors duration-1000 px-8 py-6 ${
            isAfter ? "border-gold/40" : "border-red/20"
          }`}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={current.time + current.period}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.25 }}
              className="text-center"
            >
              <div
                className={`font-mono font-bold leading-none tabular-nums transition-colors duration-500 ${
                  isAfter ? "text-gold text-5xl md:text-7xl" : "text-red/80 text-5xl md:text-7xl"
                }`}
              >
                {current.time}
                <span className="text-2xl md:text-4xl ml-2 align-top mt-1 inline-block opacity-70">
                  {current.period}
                </span>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.p
          key={isAfter ? "after" : "before"}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className={`font-mono text-xs tracking-[0.25em] uppercase transition-colors duration-500 ${
            isAfter ? "text-gold" : "text-red/60"
          }`}
        >
          {isAfter ? "✓ On Autopilot" : "Still Working..."}
        </motion.p>
      </AnimatePresence>
    </div>
  );
}
