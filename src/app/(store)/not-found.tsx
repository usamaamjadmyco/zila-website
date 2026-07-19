import Link from "next/link";

export default function NotFound() {
  return (
    <div className="py-40 text-center px-4">
      <p className="divider-dot text-gold w-32 mx-auto" aria-hidden />
      <h1 className="mt-6 font-display text-5xl text-ink">Page not found</h1>
      <p className="mt-3 text-sm text-ink-soft">
        The page you&apos;re looking for has drifted away.
      </p>
      <Link
        href="/"
        className="inline-block mt-8 bg-ink text-cream text-xs tracking-[0.22em] uppercase px-8 py-4 hover:bg-gold transition-colors"
      >
        Back Home
      </Link>
    </div>
  );
}
