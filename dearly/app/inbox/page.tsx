"use client";
import { useEffect, useState } from "react";
import Link from "next/link";

export default function Inbox() {
  const [data, setData] = useState<any>(null);
  const [error, setError] = useState("");
  const [reply, setReply] = useState<Record<string, string>>({});
  const [chatLinks, setChatLinks] = useState<Record<string, string>>({});

  async function load() {
    const res = await fetch("/api/inboxes/me");
    const d = await res.json();
    if (!res.ok) return setError(d.error || "Belum masuk.");
    setData(d);
  }
  useEffect(() => { load(); }, []);

  async function act(action: string, confessionId: string) {
    const res = await fetch("/api/inboxes/me", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ action, confessionId, message: reply[confessionId] }) });
    const d = await res.json();
    if (d.chatToken) setChatLinks((s) => ({ ...s, [confessionId]: `${window.location.origin}/chat/${d.chatToken}` }));
    load();
  }

  if (error) return <section className="py-16 text-center"><p>{error}</p><Link className="btn mt-6" href="/access-inbox">Access Inbox</Link></section>;
  if (!data) return <p className="py-16 text-center">Loading…</p>;
  const unread = data.confessions.filter((c: any) => !c.is_read).length;
  return (
    <section className="py-12">
      <h1 className="text-4xl text-burgundy">@{data.inbox.username}</h1>
      <p className="mt-2 text-sm text-ink/60">{unread} unread · Share your link: /confess/{data.inbox.username}</p>
      <div className="mt-8 space-y-5">
        {data.confessions.length === 0 && <div className="card text-center text-ink/60">No confessions yet. Share your link and wait for a heartbeat.</div>}
        {data.confessions.map((c: any) => (
          <article key={c.id} className="card">
            <p className="text-xs text-ink/50">{new Date(c.created_at).toLocaleString()} {c.emotion ? `· ${c.emotion}` : ""} {!c.is_read && <span className="text-burgundy">· unread</span>}</p>
            <p className="mt-3 whitespace-pre-wrap leading-relaxed">{c.body}</p>
            <div className="mt-4 flex flex-wrap gap-3 text-sm">
              <button className="btn-ghost px-4 py-2" onClick={() => act("read", c.id)}>Mark read</button>
              <button className="btn-ghost px-4 py-2" onClick={() => act("archive", c.id)}>Archive</button>
              <button className="btn-ghost px-4 py-2" onClick={() => act("report", c.id)}>Report</button>
              <button className="btn-ghost px-4 py-2" onClick={() => act("delete", c.id)}>Delete</button>
            </div>
            <div className="mt-4 flex gap-2">
              <input className="input" placeholder="Reply anonymously…" value={reply[c.id] || ""} onChange={(e) => setReply((s) => ({ ...s, [c.id]: e.target.value }))} />
              <button className="btn" onClick={() => act("reply", c.id)}>Reply</button>
            </div>
            {chatLinks[c.id] && <p className="mt-3 break-all text-sm">Chat link for the sender: <code>{chatLinks[c.id]}</code></p>}
          </article>
        ))}
      </div>
      {data.letters.length > 0 && (
        <div className="mt-12">
          <h2 className="text-2xl text-burgundy">Letters for you</h2>
          {data.letters.map((l: any) => (
            <Link key={l.token} href={`/letter/${l.token}`} className="card mt-4 block">{l.title} <span className="text-sm text-ink/50">— {l.sender_name || "someone"}</span></Link>
          ))}
        </div>
      )}
    </section>
  );
}
