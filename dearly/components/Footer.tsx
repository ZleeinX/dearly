import Link from "next/link";
import { Heart, Instagram } from "lucide-react";
import QrisZoom from "./QrisZoom";

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-softpink bg-cream/60">
      <div className="mx-auto grid max-w-5xl gap-10 px-6 py-14 md:grid-cols-3">
        <div>
          <p className="font-display text-3xl text-burgundy">dearly.</p>
          <p className="mt-2 text-sm italic text-ink/70">Some feelings are too beautiful to stay unspoken.</p>
          <nav className="mt-5 flex flex-wrap gap-4 text-sm">
            <Link href="/">Home</Link>
            <Link href="/write-letter">Write a Letter</Link>
            <Link href="/create-inbox">Confess</Link>
            <Link href="/about">About</Link>
            <Link href="/privacy">Privacy</Link>
            <Link href="/terms">Terms</Link>
          </nav>
        </div>
        <div>
          <p className="font-display text-xl">About the Creator</p>
          <p className="mt-2 text-sm">Ahmad Arkan</p>
          <p className="text-sm text-ink/70">Developer &amp; Creator of Dearly</p>
          <a className="mt-3 inline-flex items-center gap-2 text-sm text-burgundy" href="https://www.instagram.com/zleeinx/" target="_blank" rel="noreferrer">
            <Instagram size={16} /> @zleeinx
          </a>
        </div>
        <div>
          <p className="font-display text-xl">Enjoying Dearly?</p>
          <p className="mt-2 text-sm text-ink/70">
            If Dearly made your day a little sweeter, consider supporting its development. Every contribution means a lot.
          </p>
          <a className="btn mt-4" href="https://saweria.co/zxdb" target="_blank" rel="noreferrer">
            Donate via Saweria <Heart size={16} fill="currentColor" />
          </a>
          <QrisZoom />
        </div>
      </div>
      <p className="pb-8 text-center text-xs text-ink/50">© 2026 Dearly. Made with love by Ahmad Arkan.</p>
    </footer>
  );
}
