import { Instagram } from "lucide-react";
export default function About() {
  return (
    <section className="mx-auto max-w-2xl py-14">
      <h1 className="text-4xl text-burgundy">About Dearly</h1>
      <p className="mt-5 leading-relaxed text-ink/80">
        Dearly is an anonymous confession and digital love letter platform.
        Some feelings are too beautiful to stay unspoken — so Dearly gives them a gentle place to land,
        without accounts, without passwords, only a private code that belongs to you.
      </p>
      <div className="card mt-10">
        <h2 className="text-2xl text-burgundy">About the Creator</h2>
        <p className="mt-3 font-medium">Ahmad Arkan</p>
        <p className="text-sm text-ink/70">Developer &amp; Creator of Dearly</p>
        <a className="mt-3 inline-flex items-center gap-2 text-burgundy" href="https://www.instagram.com/zleeinx/" target="_blank" rel="noreferrer">
          <Instagram size={16} /> @zleeinx
        </a>
      </div>
    </section>
  );
}
