"use client";
import { useEffect, useState, useCallback } from "react";

export default function Chat({ params }: { params: { id: string } }) {
  const [messages, setMessages] = useState<any[]>([]);
  const [isOwner, setIsOwner] = useState(false);
  const [text, setText] = useState("");
  const [error, setError] = useState("");
  const load = useCallback(async () => {
    const res = await fetch(`/api/chat/${params.id}`);
    const d = await res.json();
    if (!res.ok) return setError(d.error || "Percakapan tidak ditemukan.");
    setMessages(d.messages); setIsOwner(d.isOwner);
  }, [params.id]);
  useEffect(() => { load(); const t = setInterval(load, 5000); return () => clearInterval(t); }, [load]);
  async function send(e: React.FormEvent) {
    e.preventDefault();
    await fetch(`/api/chat/${params.id}`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ body: text }) });
    setText(""); load();
  }
  if (error) return <p className="py-16 text-center">{error}</p>;
  return (
    <section className="mx-auto max-w-xl py-12">
      <h1 className="text-3xl text-burgundy">Anonymous chat</h1>
      <p className="mt-1 text-sm text-ink/50">You are {isOwner ? "the inbox owner" : "the anonymous sender"}.</p>
      <div className="card mt-6 space-y-3">
        {messages.length === 0 && <p className="text-center text-ink/50">No messages yet.</p>}
        {messages.map((m) => {
          const mine = (m.sender === "owner") === isOwner;
          return (
            <div key={m.id} className={`max-w-[80%] rounded-3xl px-4 py-3 ${mine ? "ml-auto bg-burgundy text-white" : "bg-softpink"}`}>
              <p className="whitespace-pre-wrap text-sm">{m.body}</p>
              <p className="mt-1 text-[10px] opacity-60">{m.sender === "owner" ? "Inbox owner" : "Anonymous"} · {new Date(m.created_at).toLocaleTimeString()}</p>
            </div>
          );
        })}
      </div>
      <form onSubmit={send} className="mt-4 flex gap-2">
        <input className="input" placeholder="Write a reply…" value={text} onChange={(e) => setText(e.target.value)} required />
        <button className="btn">Send</button>
      </form>
    </section>
  );
}
