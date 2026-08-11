import Link from "next/link";

export default function NotFound() {
  return (
    <section className="flex min-h-screen flex-col items-center justify-center px-6 text-center">
      <p className="font-mono text-xs tracking-[0.25em] text-accent uppercase">
        404
      </p>
      <h1 className="text-balance-tight mt-6 text-5xl font-medium lg:text-7xl">
        This page does not exist.
      </h1>
      <Link
        href="/"
        className="mt-10 inline-flex items-center gap-2.5 rounded-full bg-accent px-7 py-3.5 text-sm font-semibold text-ink"
      >
        Back home
      </Link>
    </section>
  );
}
