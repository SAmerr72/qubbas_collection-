"use client";

import { motion } from "framer-motion";

export function BackgroundEffects() {
  return (
    <div className="particle-layer" aria-hidden>
      {Array.from({ length: 18 }).map((_, idx) => (
        <motion.span
          key={idx}
          initial={{ opacity: 0.2, y: `${(idx % 6) * 15}%`, x: `${(idx * 7) % 100}%` }}
          animate={{ opacity: [0.1, 0.4, 0.1], y: ["0%", "100%"] }}
          transition={{ repeat: Number.POSITIVE_INFINITY, duration: 8 + idx, ease: "linear" }}
          className="absolute h-1 w-1 rounded-full bg-[#C9A84C]/40 blur-[1px]"
        />
      ))}
      <motion.div
        animate={{ x: ["-20%", "105%"], opacity: [0, 0.35, 0] }}
        transition={{ repeat: Number.POSITIVE_INFINITY, duration: 14, ease: "easeInOut" }}
        className="absolute top-20 h-px w-80 bg-gradient-to-r from-transparent via-[#C9A84C] to-transparent"
      />
    </div>
  );
}
