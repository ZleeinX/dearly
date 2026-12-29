"use client";
import { motion } from "framer-motion";
import { Heart } from "lucide-react";

export default function Hearts() {
  const hearts = [
    { left: "8%", delay: 0, size: 18 },
    { left: "22%", delay: 2, size: 12 },
    { left: "78%", delay: 1, size: 16 },
    { left: "90%", delay: 3, size: 12 },
    { left: "55%", delay: 4, size: 10 },
  ];
  return (
    <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden>
      {hearts.map((h, i) => (
        <motion.span
          key={i}
          className="absolute bottom-[-40px] text-rose/50"
          style={{ left: h.left }}
          animate={{ y: [0, -900], opacity: [0, 0.7, 0] }}
          transition={{ duration: 14, delay: h.delay, repeat: Infinity, ease: "linear" }}
        >
          <Heart size={h.size} fill="currentColor" />
        </motion.span>
      ))}
    </div>
  );
}
