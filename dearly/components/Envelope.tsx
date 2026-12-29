"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart } from "lucide-react";

export default function Envelope({ children, label = "Tap to open" }: { children: React.ReactNode; label?: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="mx-auto max-w-xl">
      <AnimatePresence mode="wait">
        {!open ? (
          <motion.button
            key="closed"
            onClick={() => setOpen(true)}
            className="relative block w-full rounded-3xl bg-softpink border border-rose p-10 text-center shadow-[0_20px_60px_rgba(139,82,104,0.18)]"
            exit={{ rotateX: 90, opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-burgundy text-white">
              <Heart fill="currentColor" />
            </div>
            <p className="font-display text-2xl text-burgundy">{label}</p>
            <p className="mt-2 text-sm text-ink/60">A letter is waiting for you.</p>
          </motion.button>
        ) : (
          <motion.div
            key="open"
            initial={{ y: 60, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="card"
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
