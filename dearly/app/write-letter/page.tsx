"use client";
import { useState } from "react";
import Link from "next/link";

export default function WriteLetter() {
  const [form, setForm] = useState({ recipientName: "", recipientUsername: "", senderName: "", title: "", content: "", theme: "rose", songUrl: "", revealAt: "" });
  const [token, setToken] = useState("");
  const [error, setError] = useState("");
  const set = (k: string) => (e: any) => setForm((s) => ({ ...s, [k]: e.target.value }));
  async function submit(e: React.FormEvent) {
    e.preventDefault(); setError("");
    const res = await fetch("/api/letters", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) });
    const d = await res.json();
    if (!res.ok) return setError(d.error || "Gagal.");
    setToken(d.token);
  }
  if (token) {
    const link = `${window.location.origin}/letter/${token}`;
    return (
      <section className="mx-auto max-w-xl py-12"><div className="card text-center">
        <h1 className="text-3xl text-burgundy">Sealed with love ♡</h1>
        <p className="mt-4 break-all rounded-2xl bg-softpink px-4 py-3 text-sm">{link}</p>
        <div className="mt-6 flex justify-center gap-3">
          <Link className="btn" href={`/letter/${token}`}>Preview Letter</Link>
          <a className="btn-ghost" target="_blank" rel="noreferrer" href={`https://wa.me/?text=${encodeURIComponent("I wrote you a letter on Dearly: " + link)}`}>Share via WhatsApp</a>
        </div>
      </div></section>
    );
  }
  return (
    <section className="mx-auto grid max-w-5xl gap-8 py-12 md:grid-cols-2">
      <form onSubmit={submit} className="card space-y-4">
        <h1 className="text-3xl text-burgundy">Write a love letter</h1>
        <input className="input" placeholder="Recipient name" value={form.recipientName} onChange={set("recipientName")} required />
        <input className="input" placeholder="Recipient Dearly username (optional)" value={form.recipientUsername} onChange={set("recipientUsername")} />
        <input className="input" placeholder="Your display name (optional)" value={form.senderName} onChange={set("senderName")} />
        <input className="input" placeholder="Letter title" value={form.title} onChange={set("title")} required />
        <textarea className="input min-h-48" placeholder="Dear…" value={form.content} onChange={set("content")} required />
        <select className="input" value={form.theme} onChange={set("theme")}>
          <option value="rose">Rose</option><option value="cream">Cream</option>
          <option value="burgundy">Burgundy</option><option value="blush">Blush</option>
        </select>
        <input className="input" placeholder="Song URL (optional, e.g. Spotify/YouTube)" value={form.songUrl} onChange={set("songUrl")} />
        <label className="block text-sm text-ink/60">Letter From The Future — reveal date (optional)
          <input type="datetime-local" className="input mt-1" value={form.revealAt} onChange={set("revealAt")} />
        </label>
        {error && <p className="text-sm text-red-600">{error}</p>}
        <button className="btn w-full">Seal the Letter</button>
      </form>
      <div className="card h-fit">
        <p className="text-xs uppercase tracking-widest text-ink/40">Preview</p>
        <h2 className="mt-3 text-3xl text-burgundy">{form.title || "Your title"}</h2>
        <p className="mt-2 italic text-ink/60">Dear {form.recipientName || "you"},</p>
        <p className="mt-4 whitespace-pre-wrap leading-relaxed">{form.content || "Your words will appear here…"}</p>
        <p className="mt-6 italic text-ink/60">— {form.senderName || "someone"}</p>
      </div>
    </section>
  );
}
