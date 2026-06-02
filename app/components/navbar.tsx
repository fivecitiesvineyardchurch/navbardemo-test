"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const navItems = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const isHome = pathname === "/";
  const isSolid = scrolled || !isHome || mobileOpen;

  const mobileMenuClasses = [
    "md:hidden overflow-hidden border-t border-slate-200 bg-white/95 backdrop-blur transition-all duration-300 ease-in-out",
    mobileOpen
      ? "max-h-[500px] opacity-100 py-4 pointer-events-auto"
      : "max-h-0 opacity-0 py-0 pointer-events-none",
  ].join(" ");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div
        className={[
          "border-b transition-all duration-300",
          isSolid
            ? "border-slate-200 bg-white/95 shadow-sm backdrop-blur"
            : "border-transparent bg-transparent",
        ].join(" ")}
      >
        <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className={[
              "text-lg font-semibold tracking-tight transition-colors",
              isSolid ? "text-slate-900" : "text-white",
            ].join(" ")}
          >
            Northstar
          </Link>

          <nav className="hidden items-center gap-8 md:flex">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={[
                  "text-sm font-medium transition-colors",
                  pathname === item.href
                    ? "text-indigo-600"
                    : isSolid
                      ? "text-slate-700 hover:text-slate-950"
                      : "text-white/90 hover:text-white",
                ].join(" ")}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className={[
              "inline-flex items-center rounded-full px-4 py-2 text-sm font-medium transition md:hidden",
              isSolid
                ? "bg-slate-900 text-white"
                : "bg-white/15 text-white ring-1 ring-white/25 backdrop-blur",
            ].join(" ")}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
          >
            {mobileOpen ? "Close" : "Menu"}
          </button>
        </div>

        <div
          id="mobile-menu"
          className={mobileMenuClasses}
          aria-hidden={!mobileOpen}
        >
          <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 sm:px-6 lg:px-8">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3 py-3 text-sm font-medium text-slate-700 hover:bg-slate-100 hover:text-slate-950"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}
