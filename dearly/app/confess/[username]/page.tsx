"use client";
import { useState } from "react";
import { motion } from "framer-motion";
import { Heart } from "lucide-react";

const EMOTIONS = ["💗 In love", "🥹 Missing you", "😳 Shy", "🌙 Thinking of you", "✨ Grateful"];

export default function Confess({ params }: { params: { username: string } }) {
  const [body, setBody] = useState("");
  const [emotion, setEmotion] = useState("");
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");
  async function submit(e: React.FormEvent) {
    e.preventDefault(); setError("");
    const res = await fetch("/api/confessions", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ username: params.username, body, emotion }) });
    const d = await res.json();
    if (!res.ok) return setError(d.error || "Gagal mengirim.");
    setDone(true);
  }
  if (done) return (
    <section className="py-20 text-center">
      <motion.div initial={{ scale: 0.6, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-burgundy text-white">
        <Heart size={36} fill="currentColor" />
      </motion.div>
      <h1 className="mt-6 text-3xl text-burgundy">Your confession has been sent.</h1>
      <p className="mt-2 text-ink/60">Anonymously, just as it should be.</p>
    </section>
  );
  return (
    <section className="mx-auto max-w-xl py-12">
      <div className="card">
        <h1 className="text-3xl text-burgundy">Confess to @{params.username}</h1>
        <form onSubmit={submit} className="mt-6 space-y-4">
          <div className="flex flex-wrap gap-2">
            {EMOTIONS.map((em) => (
              <button type="button" key={em} onClick={() => setEmotion(em)} className={`rounded-full border px-4 py-2 text-sm ${emotion === em ? "border-burgundy bg-softpink" : "border-rose"}`}>{em}</button>
            ))}
          </div>
          <textarea className="input min-h-40" maxLength={2000} placeholder="Say the thing your heart has been rehearsing…" value={body} onChange={(e) => setBody(e.target.value)} required />
          <p className="text-right text-xs text-ink/40">{body.length}/2000</p>
          {error && <p className="text-sm text-red-600">{error}</p>}
          <button className="btn w-full">Send Anonymously</button>
        </form>
      </div>
    </section>
  );
}
