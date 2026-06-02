import Link from "next/link";

export default function AboutPage() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-24 pt-32 sm:px-6 lg:px-8">
      <p className="mb-4 text-sm font-medium uppercase tracking-[0.2em] text-slate-500">
        About
      </p>
      <h1 className="text-4xl font-semibold tracking-tight text-slate-950">
        Solid navbar on inner pages.
      </h1>
      <p className="mt-4 max-w-2xl text-lg leading-8 text-slate-600">
        This page shares the same navbar instance from the root layout, so the
        mobile menu state is preserved if you navigate here and back.
      </p>

      <div className="mt-8">
        <Link
          href="/"
          className="rounded-full bg-slate-950 px-5 py-3 text-sm font-medium text-white"
        >
          Back home
        </Link>
      </div>
    </section>
  );
}
