import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { navItems, site } from "@/lib/site";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-32 border-t border-line">
      <div className="container-wide grid gap-12 py-16 md:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <Link
            href="/"
            className="relative inline-block font-display text-2xl font-extrabold leading-none"
          >
            {site.initials}
            <span className="absolute -right-2.5 top-0 h-1.5 w-1.5 rounded-full bg-accent" />
          </Link>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-ink-secondary">
            {site.role} building AI tools that feel human. Currently at{" "}
            <span className="text-ink-primary">{site.currentCompany}</span>.
          </p>
        </div>

        <div>
          <p className="eyebrow">Pages</p>
          <ul className="mt-5 space-y-3 text-sm">
            <li>
              <Link
                href="/"
                className="link-underline text-ink-secondary hover:text-ink-primary"
              >
                Home
              </Link>
            </li>
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="link-underline text-ink-secondary hover:text-ink-primary"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="eyebrow">Elsewhere</p>
          <ul className="mt-5 space-y-3 text-sm">
            <li>
              <a
                href={`mailto:${site.email}`}
                className="link-underline inline-flex items-center gap-1 text-ink-secondary hover:text-ink-primary"
              >
                Email <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </li>
            <li>
              <a
                href={site.links.linkedin}
                target="_blank"
                rel="noreferrer"
                className="link-underline inline-flex items-center gap-1 text-ink-secondary hover:text-ink-primary"
              >
                LinkedIn <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </li>
            <li>
              <a
                href={site.links.medium}
                target="_blank"
                rel="noreferrer"
                className="link-underline inline-flex items-center gap-1 text-ink-secondary hover:text-ink-primary"
              >
                Medium <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="container-wide flex flex-col gap-2 border-t border-line py-6 text-xs text-ink-muted md:flex-row md:items-center md:justify-between">
        <p>
          Made with <span className="text-accent">intention</span> by{" "}
          {site.name} · {year}
        </p>
        <p className="font-display uppercase tracking-[0.2em]">
          {site.availability}
        </p>
      </div>
    </footer>
  );
}
