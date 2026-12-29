import Link from "next/link";
export default function PublicInbox({ params }: { params: { username: string } }) {
  return (
    <section className="py-16 text-center">
      <h1 className="text-4xl text-burgundy">@{params.username}</h1>
      <p className="mx-auto mt-4 max-w-md text-ink/70">This is a Dearly inbox. Send an anonymous confession — no account needed, and your identity stays yours.</p>
      <Link className="btn mt-8" href={`/confess/${params.username}`}>Send a Confession</Link>
    </section>
  );
}
