"use client";
import { useEffect, useState } from "react";
import Envelope from "@/components/Envelope";

export default function LetterPage({ params }: { params: { token: string } }) {
  const [data, setData] = useState<any>(null);
  const [error, setError] = useState("");
  useEffect(() => {
    fetch(`/api/letters/${params.token}`).then(async (r) => {
      const d = await r.json();
      if (!r.ok) setError(d.error || "Surat tidak ditemukan."); else setData(d);
    });
  }, [params.token]);
  if (error) return <p className="py-16 text-center">{error}</p>;
  if (!data) return <p className="py-16 text-center">Loading…</p>;
  if (data.sealed) return (
    <section className="py-16 text-center">
      <h1 className="text-3xl text-burgundy">A letter from the future</h1>
      <p className="mt-3 text-ink/60">Sealed until {new Date(data.revealAt).toLocaleString()}. Patience, dear {data.recipientName}.</p>
    </section>
  );
  const l = data.letter;
  return (
    <section className="py-14">
      <Envelope label={`For ${l.recipient_name}`}>
        <h1 className="text-3xl text-burgundy">{l.title}</h1>
        <p className="mt-3 italic text-ink/60">Dear {l.recipient_name},</p>
        <p className="mt-5 whitespace-pre-wrap leading-relaxed">{l.content}</p>
        <p className="mt-8 italic text-ink/60">— {l.sender_name || "someone who cares"}</p>
        {l.song_url && <a className="btn-ghost mt-6" href={l.song_url} target="_blank" rel="noreferrer">♪ Song For You</a>}
      </Envelope>
    </section>
  );
}
