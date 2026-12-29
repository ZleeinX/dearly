import Link from "next/link";
import Envelope from "@/components/Envelope";

export default function Home() {
  return (
    <section className="py-14 text-center">
      <p className="text-sm uppercase tracking-[0.3em] text-burgundy">Anonymous confessions &amp; love letters</p>
      <h1 className="mx-auto mt-5 max-w-3xl text-5xl leading-tight md:text-6xl">
        Some feelings are too beautiful to stay <em className="text-burgundy">unspoken.</em>
      </h1>
      <p className="mx-auto mt-6 max-w-xl text-ink/70">
        Create a private inbox with a unique code — no email, no password — and share your link.
        Anyone can send you an anonymous confession. Or write a love letter and seal it in a digital envelope.
      </p>
      <div className="mt-9 flex flex-wrap justify-center gap-4">
        <Link className="btn" href="/create-inbox">Create My Inbox</Link>
        <Link className="btn-ghost" href="/write-letter">Write a Letter</Link>
      </div>
      <div className="mt-16">
        <Envelope label="For you, dearly.">
          <p className="font-display text-2xl text-burgundy">Dear you,</p>
          <p className="mt-4 leading-relaxed text-ink/80">
            This is how a Dearly letter feels: a sealed envelope, a small heartbeat of anticipation,
            and words that finally found their way to you.
          </p>
          <p className="mt-4 italic text-ink/60">— someone who cares</p>
        </Envelope>
      </div>
      <div className="mx-auto mt-16 grid max-w-4xl gap-5 text-left md:grid-cols-3">
        <div className="card"><h3 className="text-xl text-burgundy">Unique-code inbox</h3><p className="mt-2 text-sm text-ink/70">No registration. Your private code is shown once and stored only as a hash.</p></div>
        <div className="card"><h3 className="text-xl text-burgundy">Anonymous confession</h3><p className="mt-2 text-sm text-ink/70">Share your link; anyone can confess without an account. Reply anonymously too.</p></div>
        <div className="card"><h3 className="text-xl text-burgundy">Love letters</h3><p className="mt-2 text-sm text-ink/70">Themes, a song, a future reveal date — sealed in an envelope with its own link.</p></div>
      </div>
      <p className="mt-12 text-sm text-ink/50">Public Love Wall, Secret Admirer reveal, and Memory Attachments: coming soon.</p>
    </section>
  );
}
