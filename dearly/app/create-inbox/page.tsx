"use client";
import { useState } from "react";
import Link from "next/link";
import { Copy, Check } from "lucide-react";

export default function CreateInbox() {
  const [username, setUsername] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState("");
  const [copied, setCopied] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault(); setError("");
    const res = await fetch("/api/inboxes", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ username, displayName }) });
    const data = await res.json();
    if (!res.ok) return setError(data.error || "Gagal.");
    setResult(data);
  }
  function copy(text: string, label: string) { navigator.clipboard.writeText(text); setCopied(label); }

  if (result) {
    const link = `${window.location.origin}/confess/${result.username}`;
    return (
      <section className="mx-auto max-w-xl py-12">
        <div className="card">
          <h1 className="text-3xl text-burgundy">Your inbox is ready ♡</h1>
          <p className="mt-3 text-sm text-ink/70">Save these codes now — they are shown <b>only once</b> and cannot be recovered from the server.</p>
          {[["Username", result.username], ["Private access code", result.accessCode], ["Recovery code", result.recoveryCode], ["Your confession link", link]].map(([label, value]) => (
            <div key={label} className="mt-4">
              <p className="text-xs uppercase tracking-widest text-ink/50">{label}</p>
              <div className="mt-1 flex items-center gap-2 rounded-2xl bg-softpink px-4 py-3">
                <code className="flex-1 break-all text-sm">{value}</code>
                <button onClick={() => copy(value, label)} aria-label={`Copy ${label}`}>{copied === label ? <Check size={16} /> : <Copy size={16} />}</button>
              </div>
            </div>
          ))}
          <Link className="btn mt-6 w-full" href="/inbox">Open My Inbox</Link>
        </div>
      </section>
    );
  }
  return (
    <section className="mx-auto max-w-xl py-12">
      <div className="card">
        <h1 className="text-3xl text-burgundy">Create your inbox</h1>
        <p className="mt-2 text-sm text-ink/70">No email. No password. Just a username and a private code.</p>
        <form onSubmit={submit} className="mt-6 space-y-4">
          <input className="input" placeholder="Username (leave empty for a random one)" value={username} onChange={(e) => setUsername(e.target.value)} />
          <input className="input" placeholder="Display name (optional)" value={displayName} onChange={(e) => setDisplayName(e.target.value)} />
          {error && <p className="text-sm text-red-600">{error}</p>}
          <button className="btn w-full">Create Inbox</button>
        </form>
      </div>
    </section>
  );
}
