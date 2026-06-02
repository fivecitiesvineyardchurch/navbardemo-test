import Link from "next/link";

export default function HomePage() {
  return (
    <section className="relative min-h-screen">
      <div className="absolute inset-0 -z-10 bg-gradient-to-b from-slate-950 via-slate-900 to-slate-800" />

      <div className="mx-auto max-w-6xl px-4 py-24 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="mb-4 text-sm font-medium uppercase tracking-[0.2em] text-white/70">
            Home
          </p>
          <h1 className="text-5xl font-semibold tracking-tight text-white sm:text-7xl">
            Transparent navbar on the homepage.
          </h1>
          <p className="mt-6 text-lg leading-8 text-white/75">
            Scroll down or open the mobile menu and the header becomes solid.
            The navbar stays mounted in the root layout, so the menu state
            persists between route changes.
          </p>

          <div className="mt-8 flex gap-4">
            <Link
              href="/about"
              className="rounded-full bg-white px-5 py-3 text-sm font-medium text-slate-950"
            >
              Go to About
            </Link>
          </div>
        </div>

        <div className="h-[120vh]" />
      </div>
    </section>
  );
}
