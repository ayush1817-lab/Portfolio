"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { navItems, site } from "@/lib/site";

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled || open
          ? "bg-bg-primary/80 backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <div
        className={`container-wide flex items-center justify-between transition-all duration-500 ${
          scrolled ? "py-4" : "py-6"
        }`}
      >
        <Link
          href="/"
          aria-label="Home"
          className="relative font-display text-2xl font-extrabold leading-none"
        >
          {site.initials}
          <span className="absolute -right-2.5 top-0 h-1.5 w-1.5 rounded-full bg-accent animate-float" />
        </Link>

        <nav className="hidden items-center gap-10 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`text-[13px] font-medium tracking-wide transition-colors ${
                isActive(item.href)
                  ? "text-ink-primary"
                  : "text-ink-secondary hover:text-ink-primary"
              }`}
            >
              <span className="flex items-center gap-2">
                {isActive(item.href) && (
                  <span className="h-1 w-1 rounded-full bg-accent" />
                )}
                {item.label}
              </span>
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-2 text-[11px] font-medium uppercase tracking-[0.12em] text-ink-secondary md:flex">
          <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(74,222,128,0.5)] animate-pulse-dot" />
          {site.availability}
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          className="flex h-10 w-10 items-center justify-center rounded-full border border-line text-ink-primary md:hidden"
        >
          {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      <div
        className={`overflow-hidden transition-[max-height,opacity] duration-500 md:hidden ${
          open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <nav className="container-wide flex flex-col gap-1 border-t border-line py-6">
          {navItems.map((item, i) => (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center justify-between py-3 font-display text-2xl font-semibold ${
                isActive(item.href) ? "text-accent" : "text-ink-primary"
              }`}
            >
              {item.label}
              <span className="text-xs text-ink-muted">0{i + 1}</span>
            </Link>
          ))}
          <div className="mt-4 flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.12em] text-ink-secondary">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse-dot" />
            {site.availability}
          </div>
        </nav>
      </div>
    </header>
  );
}
