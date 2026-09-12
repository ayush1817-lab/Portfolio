import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { getAboutHtml, getExperience, getSkills } from "@/lib/content";
import { site } from "@/lib/site";

export const metadata = {
  title: "About",
  description:
    "The story behind Ayush Ramawat: from game design and 3D animation to product design for healthcare AI.",
};

const facts = [
  { label: "Currently", value: `Product Designer, ${site.currentCompany}` },
  { label: "Focus", value: "Healthcare AI & conversational UX" },
  { label: "Before", value: "3 years in game design & 3D animation" },
  { label: "Status", value: site.availability },
];

export default async function AboutPage() {
  const [html, skills, experience] = await Promise.all([
    getAboutHtml(),
    getSkills(),
    getExperience(),
  ]);

  return (
    <main className="container-wide pb-8 pt-36 md:pt-44">
      <Reveal immediate>
        <p className="eyebrow flex items-center gap-3">
          <span className="h-px w-8 bg-accent" />
          The story
        </p>
        <h1 className="mt-6 max-w-4xl font-display text-[clamp(40px,7vw,84px)] font-bold leading-[0.98] tracking-[-0.03em] text-balance">
          Craft is only useful when it
          <em className="font-medium italic text-accent-soft"> solves </em>
          something<span className="text-accent">.</span>
        </h1>
      </Reveal>

      <div className="mt-20 grid gap-16 md:grid-cols-[minmax(0,360px)_1fr] md:gap-20">
        {/* Sticky sidebar */}
        <aside className="md:sticky md:top-32 md:self-start">
          <Reveal immediate delay={0.15}>
            <div className="relative aspect-[4/5] overflow-hidden rounded-card border border-line bg-bg-card">
              <Image
                src="/images/profile/ayush.png"
                alt={`Portrait of ${site.name}`}
                fill
                priority
                sizes="(min-width: 768px) 360px, 90vw"
                className="object-cover object-top"
              />
            </div>
          </Reveal>

          <Reveal immediate delay={0.25}>
            <dl className="mt-8 divide-y divide-line border-y border-line">
              {facts.map((f) => (
                <div
                  key={f.label}
                  className="grid grid-cols-[88px_1fr] gap-4 py-4 text-sm"
                >
                  <dt className="eyebrow pt-0.5">{f.label}</dt>
                  <dd className="text-ink-primary">{f.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal immediate delay={0.35}>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/contact" className="btn-primary group text-xs">
                Get in touch
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <a
                href={site.links.linkedin}
                target="_blank"
                rel="noreferrer"
                className="btn-ghost group text-xs"
              >
                LinkedIn
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </div>
          </Reveal>
        </aside>

        {/* Story column */}
        <div className="min-w-0">
          <Reveal>
            <article
              className="article text-lg md:text-xl md:leading-[1.7]"
              dangerouslySetInnerHTML={{ __html: html }}
            />
          </Reveal>

          {/* Skills */}
          {skills.length > 0 && (
            <Reveal className="mt-20">
              <p className="eyebrow">What I bring</p>
              <div className="mt-8 space-y-10">
                {skills.map((group) => {
                  const pastLife = /past/i.test(group.label);
                  return (
                    <div key={group.label}>
                      <div className="flex items-center gap-4">
                        <h2 className="font-display text-xl font-semibold tracking-tight">
                          {group.label}
                        </h2>
                        <span className="hairline flex-1" />
                      </div>
                      <ul className="mt-5 flex flex-wrap gap-2.5">
                        {group.items.map((item) => (
                          <li
                            key={item}
                            className={`rounded-pill border px-4 py-2 text-sm transition-colors ${
                              pastLife
                                ? "border-dashed border-line text-ink-secondary hover:border-accent-soft hover:text-accent-soft"
                                : "border-line bg-bg-card text-ink-primary hover:border-accent hover:text-accent"
                            }`}
                          >
                            {item}
                            {pastLife && (
                              <span className="ml-1.5 text-accent">✦</span>
                            )}
                          </li>
                        ))}
                      </ul>
                    </div>
                  );
                })}
              </div>
            </Reveal>
          )}

          {/* Experience */}
          {experience.length > 0 && (
            <Reveal className="mt-20">
              <p className="eyebrow">Experience</p>
              <ol className="mt-8 divide-y divide-line border-y border-line">
                {experience.map((entry) => (
                  <li
                    key={`${entry.company}-${entry.start}`}
                    className="grid gap-3 py-7 md:grid-cols-[140px_1fr] md:gap-8"
                  >
                    <p className="font-display text-sm font-semibold text-ink-secondary">
                      {entry.start} — {entry.end ?? "Now"}
                    </p>
                    <div>
                      <h3 className="font-display text-xl font-semibold tracking-tight">
                        {entry.role}
                        <span className="text-ink-secondary"> · {entry.company}</span>
                      </h3>
                      {entry.summary && (
                        <p className="mt-2 text-[15px] leading-relaxed text-ink-secondary">
                          {entry.summary}
                        </p>
                      )}
                    </div>
                  </li>
                ))}
              </ol>
            </Reveal>
          )}

          <Reveal className="mt-20">
            <div className="rounded-card border border-line bg-bg-card p-8 md:p-10">
              <p className="font-display text-2xl font-semibold tracking-tight">
                Want to see how this thinking shows up in practice?
              </p>
              <Link
                href="/projects"
                className="group mt-5 inline-flex items-center gap-2 text-sm font-medium text-accent"
              >
                Browse the case studies
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </main>
  );
}
