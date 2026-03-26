import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-screen max-w-3xl items-center justify-center px-6 py-16">
      <div className="w-full rounded-[2rem] border border-white/70 bg-paper/90 p-10 text-center shadow-card backdrop-blur">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-ocean">Page not found</p>
        <h1 className="mt-3 font-display text-3xl font-semibold text-ink">This practice page does not exist.</h1>
        <p className="mt-4 text-base leading-7 text-slate">
          Head back to the trainer home page and choose Part 5, Part 6, or Part 7 to begin.
        </p>
        <Link
          href="/"
          className="mt-8 inline-flex items-center justify-center rounded-full bg-ink px-5 py-3 text-sm font-semibold text-white transition hover:bg-ink/90"
        >
          Return home
        </Link>
      </div>
    </main>
  );
}
