import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ProjectMeta } from "@/lib/content";

interface ProjectCardProps {
  project: ProjectMeta;
  index: number;
  featured?: boolean;
}

function yearOf(date?: string) {
  return date ? date.slice(0, 4) : undefined;
}

/** Decorative placeholder used when a project has no cover image yet. */
function CoverFallback({ index }: { index: number }) {
  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-bg-secondary">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(224,122,95,0.22),transparent_55%)]" />
      <div className="absolute inset-0 bg-[linear-gradient(var(--line)_1px,transparent_1px),linear-gradient(90deg,var(--line)_1px,transparent_1px)] bg-[size:40px_40px] opacity-40" />
      <span className="text-outline relative font-display text-[clamp(96px,18vw,200px)] font-extrabold leading-none">
        {String(index + 1).padStart(2, "0")}
      </span>
    </div>
  );
}

export function ProjectCard({
  project,
  index,
  featured = false,
}: ProjectCardProps) {
  const year = yearOf(project.date);

  return (
    <Link
      href={`/projects/${project.slug}`}
      className={`group relative block overflow-hidden rounded-card border border-line bg-bg-card transition-all duration-500 hover:-translate-y-1 hover:border-accent/60 hover:shadow-card ${
        featured ? "md:grid md:grid-cols-[1.35fr_1fr]" : ""
      }`}
    >
      <div
        className={`relative overflow-hidden ${
          featured ? "aspect-[4/3] md:aspect-auto md:min-h-[420px]" : "aspect-[16/10]"
        }`}
      >
        {project.coverExists && project.cover ? (
          <Image
            src={project.cover}
            alt=""
            fill
            sizes={featured ? "(min-width: 768px) 60vw, 100vw" : "(min-width: 768px) 50vw, 100vw"}
            className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
          />
        ) : (
          <CoverFallback index={index} />
        )}
        <div className="absolute left-5 top-5 flex items-center gap-2">
          {year && (
            <span className="rounded-pill bg-bg-primary/70 px-3 py-1 font-display text-[11px] font-semibold uppercase tracking-[0.14em] text-ink-primary backdrop-blur">
              {year}
            </span>
          )}
        </div>
      </div>

      <div
        className={`flex flex-col justify-between gap-8 p-7 md:p-9 ${
          featured ? "md:p-12" : ""
        }`}
      >
        <div>
          <div className="flex items-center justify-between">
            <span className="font-display text-xs font-semibold text-accent">
              {String(index + 1).padStart(2, "0")}
            </span>
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-line text-ink-secondary transition-all duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-bg-primary">
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </div>
          <h3
            className={`mt-6 font-display font-bold tracking-tight text-ink-primary ${
              featured ? "text-3xl md:text-4xl" : "text-2xl"
            }`}
          >
            {project.title}
          </h3>
          {project.summary && (
            <p className="mt-4 text-[15px] leading-relaxed text-ink-secondary">
              {project.summary}
            </p>
          )}
        </div>

        {project.tags && project.tags.length > 0 && (
          <div className="flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <span key={tag} className="tag">
                {tag}
              </span>
            ))}
          </div>
        )}
      </div>
    </Link>
  );
}
