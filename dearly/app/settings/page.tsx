"use client";
import Link from "next/link";
export default function Settings() {
  return (
    <section className="mx-auto max-w-xl py-12">
      <div className="card">
        <h1 className="text-3xl text-burgundy">Settings</h1>
        <p className="mt-3 text-sm leading-relaxed text-ink/70">
          Your inbox is protected by your private access code, stored only as a salted hash.
          Keep your access and recovery codes somewhere safe — there is no email reset.
          If a code leaks, create a new inbox and share the new link.
        </p>
        <Link className="btn mt-6" href="/inbox">Back to Inbox</Link>
      </div>
    </section>
  );
}
