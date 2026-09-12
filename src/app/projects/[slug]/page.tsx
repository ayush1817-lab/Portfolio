import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import {
  getAllProjects,
  getNextProject,
  getProjectBySlug,
} from "@/lib/content";

interface ProjectPageProps {
  params: { slug: string };
}

export async function generateStaticParams() {
  const projects = await getAllProjects();
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: ProjectPageProps) {
  const project = await getProjectBySlug(params.slug);
  if (!project) return { title: "Not found" };
  return {
    title: project.meta.title,
    description: project.meta.summary,
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const [project, next] = await Promise.all([
    getProjectBySlug(params.slug),
    getNextProject(params.slug),
  ]);
  if (!project) notFound();

  const { meta, html } = project;
  const year = meta.date?.slice(0, 4);

  const facts: { label: string; value: React.ReactNode }[] = [];
  if (year) facts.push({ label: "Year", value: year });
  if (meta.role) facts.push({ label: "Role", value: meta.role });
  if (meta.tags?.length)
    facts.push({
      label: "Focus",
      value: (
        <div className="flex flex-wrap gap-2">
          {meta.tags.map((t) => (
            <span key={t} className="tag">
              {t}
            </span>
          ))}
        </div>
      ),
    });
  if (meta.link)
    facts.push({
      label: "Read",
      value: (
        <a
          href={meta.link}
          target="_blank"
          rel="noreferrer"
          className="link-underline inline-flex items-center gap-1 text-accent"
        >
          Full case study <ArrowUpRight className="h-4 w-4" />
        </a>
      ),
    });

  return (
    <main className="pb-8 pt-32 md:pt-40">
      <div className="container-wide">
        <Reveal immediate>
          <Link
            href="/projects"
            className="group inline-flex items-center gap-2 text-sm text-ink-secondary transition-colors hover:text-accent"
          >
            <ArrowLeft className="h-4 w-4 transition-transform group-hover:-translate-x-1" />
            All work
          </Link>
        </Reveal>

        <Reveal immediate delay={0.1}>
          <h1 className="mt-10 max-w-4xl font-display text-[clamp(36px,6vw,76px)] font-bold leading-[1.02] tracking-[-0.03em] text-balance">
            {meta.title}
          </h1>
        </Reveal>

        {meta.summary && (
          <Reveal immediate delay={0.2}>
            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-ink-secondary md:text-xl">
              {meta.summary}
            </p>
          </Reveal>
        )}

        {facts.length > 0 && (
          <Reveal immediate delay={0.3}>
            <dl className="mt-14 grid gap-8 border-y border-line py-8 sm:grid-cols-2 md:grid-cols-4">
              {facts.map((f) => (
                <div key={f.label}>
                  <dt className="eyebrow">{f.label}</dt>
                  <dd className="mt-3 text-sm text-ink-primary">{f.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        )}

        {meta.coverExists && meta.cover && (
          <Reveal className="mt-14">
            <div className="relative aspect-[16/9] overflow-hidden rounded-card border border-line bg-bg-card">
              <Image
                src={meta.cover}
                alt=""
                fill
                priority
                sizes="(min-width: 1152px) 1152px, 100vw"
                className="object-cover"
              />
            </div>
          </Reveal>
        )}
      </div>

      <div className="container-narrow mt-20">
        <Reveal>
          <article
            className="article"
            dangerouslySetInnerHTML={{ __html: html }}
          />
        </Reveal>

        {meta.link && (
          <Reveal className="mt-16">
            <a
              href={meta.link}
              target="_blank"
              rel="noreferrer"
              className="btn-primary group"
            >
              Read the full case study
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </Reveal>
        )}
      </div>

      <div className="container-wide mt-32">
        <div className="hairline" />
        {next ? (
          <Link
            href={`/projects/${next.slug}`}
            className="group flex flex-col gap-4 py-12 md:flex-row md:items-end md:justify-between"
          >
            <div>
              <p className="eyebrow">Next project</p>
              <p className="mt-3 font-display text-3xl font-bold tracking-tight transition-colors group-hover:text-accent md:text-5xl">
                {next.title}
              </p>
            </div>
            <span className="inline-flex items-center gap-2 text-sm text-ink-secondary transition-colors group-hover:text-accent">
              Continue
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </span>
          </Link>
        ) : (
          <Link
            href="/projects"
            className="group flex flex-col gap-4 py-12 md:flex-row md:items-end md:justify-between"
          >
            <div>
              <p className="eyebrow">Up next</p>
              <p className="mt-3 font-display text-3xl font-bold tracking-tight transition-colors group-hover:text-accent md:text-5xl">
                Back to all work
              </p>
            </div>
            <span className="inline-flex items-center gap-2 text-sm text-ink-secondary transition-colors group-hover:text-accent">
              Browse
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </span>
          </Link>
        )}
      </div>
    </main>
  );
}
