import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowRight, ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { ProjectCard } from "@/components/ProjectCard";
import { SectionHeading } from "@/components/SectionHeading";
import { getAllProjects, getSkills } from "@/lib/content";
import { site } from "@/lib/site";

const principles = [
  {
    title: "Clarity over cleverness",
    body: "If a screen needs explaining, it isn't finished. I design for the person who is tired, busy, and on a slow connection.",
  },
  {
    title: "Systems, not screens",
    body: "Every flow is part of something bigger. I map the model behind the interface before I touch a pixel.",
  },
  {
    title: "Human-feeling AI",
    body: "Conversational tools should set expectations honestly and fail gracefully. Trust is the whole product.",
  },
];

export default async function HomePage() {
  const [projects, skills] = await Promise.all([getAllProjects(), getSkills()]);
  const featured = projects[0];
  const rest = projects.slice(1, 3);
  const ticker = skills.flatMap((group) => group.items);

  return (
    <main className="relative">
      {/* Hero */}
      <section className="relative flex min-h-screen items-center overflow-hidden pb-20 pt-32">
        <div className="pointer-events-none absolute -left-40 top-24 h-[520px] w-[520px] rounded-full bg-accent/10 blur-[140px]" />
        <div className="pointer-events-none absolute -right-40 bottom-0 h-[420px] w-[420px] rounded-full bg-accent/5 blur-[120px]" />

        <div className="container-wide grid items-center gap-16 md:grid-cols-[1.4fr_1fr]">
          <div>
            <Reveal immediate>
              <p className="eyebrow flex items-center gap-3">
                <span className="h-px w-8 bg-accent" />
                {site.role} · Healthcare AI
              </p>
            </Reveal>

            <Reveal immediate delay={0.1}>
              <h1 className="mt-8 font-display text-[clamp(42px,7vw,88px)] font-bold leading-[0.98] tracking-[-0.03em] text-balance">
                I design systems that make{" "}
                <em className="font-medium italic text-accent-soft">
                  complexity
                </em>{" "}
                feel simple
                <span className="text-accent">.</span>
              </h1>
            </Reveal>

            <Reveal immediate delay={0.2}>
              <p className="mt-8 max-w-xl text-[17px] leading-relaxed text-ink-secondary md:text-lg">
                {site.description}
              </p>
            </Reveal>

            <Reveal immediate delay={0.3}>
              <div className="mt-10 flex flex-wrap items-center gap-4">
                <Link href="/projects" className="btn-primary group">
                  See my work
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <Link href="/about" className="btn-ghost">
                  The story
                </Link>
              </div>
            </Reveal>

            <Reveal immediate delay={0.4}>
              <p className="mt-12 text-sm text-ink-secondary">
                Currently designing healthcare AI at{" "}
                <span className="link-underline text-ink-primary">
                  {site.currentCompany}
                </span>
              </p>
            </Reveal>
          </div>

          <Reveal immediate delay={0.25} className="relative mx-auto w-full max-w-sm md:max-w-none">
            <div className="relative aspect-[4/5] overflow-hidden rounded-card border border-line bg-bg-card">
              <Image
                src="/images/profile/ayush.png"
                alt={`Portrait of ${site.name}`}
                fill
                priority
                sizes="(min-width: 768px) 36vw, 90vw"
                className="object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-bg-primary/70 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between">
                <div>
                  <p className="font-display text-lg font-bold leading-tight">
                    {site.name}
                  </p>
                  <p className="text-xs uppercase tracking-[0.16em] text-ink-secondary">
                    {site.role}
                  </p>
                </div>
                <span className="flex items-center gap-2 rounded-pill border border-line bg-bg-primary/70 px-3 py-1 text-[10px] font-medium uppercase tracking-[0.14em] text-ink-primary backdrop-blur">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse-dot" />
                  {site.availability}
                </span>
              </div>
            </div>

            <div className="absolute -left-8 -top-8 hidden h-28 w-28 items-center justify-center rounded-full border border-line bg-bg-primary shadow-card md:flex">
              <svg
                viewBox="0 0 100 100"
                className="h-[88%] w-[88%] animate-spin-slow text-ink-secondary"
                aria-hidden="true"
              >
                <defs>
                  <path
                    id="circlePath"
                    d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0"
                  />
                </defs>
                <text className="fill-current font-display text-[8.5px] font-semibold uppercase tracking-[0.25em]">
                  <textPath href="#circlePath">
                    design · motion · systems ·
                  </textPath>
                </text>
              </svg>
              <span className="absolute h-2 w-2 rounded-full bg-accent" />
            </div>
          </Reveal>
        </div>

        <a
          href="#work"
          className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-ink-muted transition-colors hover:text-accent md:flex"
        >
          Scroll
          <ArrowDown className="h-3.5 w-3.5 animate-float" />
        </a>
      </section>

      {/* Skill ticker */}
      {ticker.length > 0 && (
        <div className="mask-fade-x overflow-hidden border-y border-line py-5">
          <div className="flex w-max animate-marquee gap-10 whitespace-nowrap font-display text-sm font-semibold uppercase tracking-[0.2em] text-ink-secondary">
            {[...ticker, ...ticker].map((item, i) => (
              <span key={`${item}-${i}`} className="flex items-center gap-10">
                {item}
                <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Selected work */}
      <section id="work" className="container-wide scroll-mt-24 pt-28">
        <Reveal>
          <SectionHeading
            eyebrow="Selected work"
            title={
              <>
                Case studies, not
                <br />
                just screenshots<span className="text-accent">.</span>
              </>
            }
            aside={
              <Link
                href="/projects"
                className="link-underline inline-flex items-center gap-1 text-ink-secondary hover:text-ink-primary"
              >
                All projects <ArrowUpRight className="h-4 w-4" />
              </Link>
            }
          />
        </Reveal>

        <div className="mt-14 space-y-6">
          {featured && (
            <Reveal>
              <ProjectCard project={featured} index={0} featured />
            </Reveal>
          )}
          {rest.length > 0 && (
            <div className="grid gap-6 md:grid-cols-2">
              {rest.map((project, i) => (
                <Reveal key={project.slug} delay={i * 0.1}>
                  <ProjectCard project={project} index={i + 1} />
                </Reveal>
              ))}
            </div>
          )}
          {projects.length === 0 && (
            <p className="text-ink-secondary">
              Case studies are on their way. In the meantime, read my writing
              on{" "}
              <a href={site.links.medium} className="text-accent">
                Medium
              </a>
              .
            </p>
          )}
        </div>
      </section>

      {/* Principles */}
      <section className="container-wide pt-32">
        <Reveal>
          <SectionHeading
            eyebrow="How I work"
            title={
              <>
                Three things I refuse
                <br />
                to compromise on<span className="text-accent">.</span>
              </>
            }
          />
        </Reveal>

        <div className="mt-14 grid gap-px overflow-hidden rounded-card border border-line bg-line md:grid-cols-3">
          {principles.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.1} className="bg-bg-card">
              <div className="flex h-full flex-col gap-6 p-8 transition-colors hover:bg-bg-secondary md:p-10">
                <span className="font-display text-xs font-semibold text-accent">
                  0{i + 1}
                </span>
                <h3 className="font-display text-xl font-semibold tracking-tight">
                  {p.title}
                </h3>
                <p className="text-[15px] leading-relaxed text-ink-secondary">
                  {p.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* About teaser */}
      <section className="container-wide pt-32">
        <Reveal>
          <div className="grid gap-10 rounded-card border border-line bg-bg-card p-8 md:grid-cols-[1fr_1.3fr] md:p-14">
            <div>
              <p className="eyebrow">The story</p>
              <h2 className="mt-4 font-display text-3xl font-bold tracking-tight md:text-4xl">
                From building worlds
                <br />
                to solving problems<span className="text-accent">.</span>
              </h2>
            </div>
            <div>
              <p className="text-[17px] leading-relaxed text-ink-secondary">
                I spent three years as a game designer and 3D animator before
                one question pulled me toward product design:{" "}
                <em className="italic text-accent-soft">
                  &ldquo;What problem does this actually solve?&rdquo;
                </em>{" "}
                I bring an animator&rsquo;s attention to detail to systems that
                genuinely help people.
              </p>
              <Link
                href="/about"
                className="group mt-8 inline-flex items-center gap-2 text-sm font-medium text-accent"
              >
                Read the full story
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </Reveal>
      </section>

      {/* Contact CTA */}
      <section className="container-wide pt-32">
        <Reveal>
          <div className="flex flex-col items-start gap-8 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow">Let&rsquo;s talk</p>
              <h2 className="mt-4 font-display text-[clamp(36px,6vw,72px)] font-bold leading-[1] tracking-[-0.03em]">
                Have a problem
                <br />
                worth solving<span className="text-accent">?</span>
              </h2>
            </div>
            <a href={`mailto:${site.email}`} className="btn-primary group">
              {site.email}
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>
        </Reveal>
      </section>
    </main>
  );
}
