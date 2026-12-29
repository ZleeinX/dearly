import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import Hearts from "@/components/Hearts";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "Dearly — Some feelings are too beautiful to stay unspoken",
  description: "Anonymous confessions and digital love letters, by Ahmad Arkan.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Hearts />
        <header className="relative z-10 mx-auto flex max-w-5xl items-center justify-between px-6 py-6">
          <Link href="/" className="font-display text-3xl text-burgundy">dearly.</Link>
          <nav className="flex gap-5 text-sm">
            <Link href="/write-letter">Write a Letter</Link>
            <Link href="/create-inbox">Create Inbox</Link>
            <Link href="/access-inbox">My Inbox</Link>
            <Link href="/about">About</Link>
          </nav>
        </header>
        <main className="relative z-10 mx-auto max-w-5xl px-6">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
