export default function Privacy() {
  return (
    <section className="mx-auto max-w-2xl py-14">
      <h1 className="text-4xl text-burgundy">Privacy</h1>
      <div className="mt-5 space-y-4 leading-relaxed text-ink/80">
        <p>Dearly does not require an email or password. Your inbox is protected by a private access code; only a salted hash of that code is stored, never the code itself.</p>
        <p>Confessions are anonymous: senders are not identified to recipients. Private inbox contents are never shown on public links.</p>
        <p>Messages can be archived, deleted, or reported by the inbox owner. Rate limiting is applied to prevent spam and abuse.</p>
      </div>
    </section>
  );
}
