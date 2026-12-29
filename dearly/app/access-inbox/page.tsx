"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AccessInbox() {
  const [username, setUsername] = useState("");
  const [code, setCode] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();
  async function submit(e: React.FormEvent) {
    e.preventDefault(); setError("");
    const res = await fetch("/api/inboxes/access", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ username, code }) });
    const data = await res.json();
    if (!res.ok) return setError(data.error || "Gagal masuk.");
    router.push("/inbox");
  }
  return (
    <section className="mx-auto max-w-xl py-12">
      <div className="card">
        <h1 className="text-3xl text-burgundy">Welcome back</h1>
        <p className="mt-2 text-sm text-ink/70">Enter your username and private access code (or recovery code).</p>
        <form onSubmit={submit} className="mt-6 space-y-4">
          <input className="input" placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)} required />
          <input className="input" placeholder="Private access code" value={code} onChange={(e) => setCode(e.target.value)} required />
          {error && <p className="text-sm text-red-600">{error}</p>}
          <button className="btn w-full">Open My Inbox</button>
        </form>
      </div>
    </section>
  );
}
