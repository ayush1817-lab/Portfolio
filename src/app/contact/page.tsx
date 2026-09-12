import { ArrowUpRight, Linkedin, Mail, PenLine } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { site } from "@/lib/site";

export const metadata = {
  title: "Contact",
  description: `Get in touch with ${site.name} about product design roles and collaborations.`,
};

const channels = [
  {
    label: "Email",
    value: site.email,
    href: `mailto:${site.email}`,
    note: "Best for roles and collaborations",
    icon: Mail,
  },
  {
    label: "LinkedIn",
    value: "ayush-ramawat",
    href: site.links.linkedin,
    note: "Work history and recommendations",
    icon: Linkedin,
  },
  {
    label: "Medium",
    value: "@ayushramawat29",
    href: site.links.medium,
    note: "Case studies and longer-form writing",
    icon: PenLine,
  },
];

export default function ContactPage() {
  return (
    <main className="container-wide pb-8 pt-36 md:pt-44">
      <Reveal immediate>
        <p className="eyebrow flex items-center gap-3">
          <span className="h-px w-8 bg-accent" />
          Let&rsquo;s talk
        </p>
        <h1 className="mt-6 max-w-4xl font-display text-[clamp(44px,8vw,96px)] font-bold leading-[0.96] tracking-[-0.03em]">
          Say hello
          <span className="text-accent">.</span>
        </h1>
      </Reveal>

      <div className="mt-16 grid gap-16 md:grid-cols-[1.2fr_1fr] md:gap-24">
        <div className="min-w-0">
          <Reveal immediate delay={0.1}>
            <p className="max-w-xl text-lg leading-relaxed text-ink-secondary md:text-xl">
              I&rsquo;m looking for Product Design roles where I can solve
              meaningful problems with a thoughtful team. If that sounds like
              yours, I&rsquo;d love to hear about it.
            </p>
          </Reveal>

          <Reveal immediate delay={0.2}>
            <a
              href={`mailto:${site.email}`}
              className="group mt-12 inline-flex max-w-full flex-wrap items-center gap-3 font-display text-[clamp(18px,2vw,28px)] font-bold tracking-tight"
            >
              <span className="link-underline min-w-0 [overflow-wrap:anywhere]">{site.email}</span>
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line text-ink-secondary transition-all duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-bg-primary md:h-12 md:w-12">
                <ArrowUpRight className="h-5 w-5" />
              </span>
            </a>
          </Reveal>

          <Reveal immediate delay={0.3}>
            <div className="mt-14 flex items-center gap-3 text-sm text-ink-secondary">
              <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_12px_rgba(74,222,128,0.5)] animate-pulse-dot" />
              {site.availability} · replies within a couple of days
            </div>
          </Reveal>
        </div>

        <Reveal immediate delay={0.2} className="min-w-0">
          <ul className="divide-y divide-line border-y border-line">
            {channels.map((c) => {
              const Icon = c.icon;
              const external = c.href.startsWith("http");
              return (
                <li key={c.label}>
                  <a
                    href={c.href}
                    {...(external
                      ? { target: "_blank", rel: "noreferrer" }
                      : {})}
                    className="group flex items-center gap-5 py-6 transition-colors"
                  >
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-line text-ink-secondary transition-all duration-300 group-hover:border-accent group-hover:text-accent">
                      <Icon className="h-4 w-4" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="eyebrow block">{c.label}</span>
                      <span className="mt-1 block truncate font-display text-base font-semibold text-ink-primary transition-colors group-hover:text-accent sm:text-lg">
                        {c.value}
                      </span>
                      <span className="mt-0.5 block text-xs text-ink-secondary">
                        {c.note}
                      </span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-ink-muted transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
                  </a>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>
    </main>
  );
}
