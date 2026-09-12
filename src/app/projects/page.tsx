import { ArrowUpRight } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { ProjectCard } from "@/components/ProjectCard";
import { getAllProjects } from "@/lib/content";
import { site } from "@/lib/site";

export const metadata = {
  title: "Work",
  description: "Selected product design case studies by Ayush Ramawat.",
};

export default async function ProjectsPage() {
  const projects = await getAllProjects();
  const count = projects.length;

  return (
    <main className="container-wide pb-8 pt-36 md:pt-44">
      <Reveal immediate>
        <p className="eyebrow flex items-center gap-3">
          <span className="h-px w-8 bg-accent" />
          Selected work
        </p>
        <div className="mt-6 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <h1 className="font-display text-[clamp(40px,7vw,84px)] font-bold leading-[0.98] tracking-[-0.03em]">
            Work that starts
            <br />
            with a question<span className="text-accent">.</span>
          </h1>
          <p className="max-w-xs text-sm leading-relaxed text-ink-secondary">
            {count} case {count === 1 ? "study" : "studies"}, each one a
            real problem for real people. More in progress.
          </p>
        </div>
      </Reveal>

      <div className="hairline mt-16" />

      <div className="mt-16 space-y-6">
        {projects.map((project, i) => (
          <Reveal key={project.slug} delay={i === 0 ? 0.1 : 0}>
            <ProjectCard project={project} index={i} featured={i === 0} />
          </Reveal>
        ))}
      </div>

      {projects.length === 0 && (
        <p className="mt-16 text-ink-secondary">
          Case studies are on their way.
        </p>
      )}

      <Reveal className="mt-20">
        <div className="flex flex-col gap-6 rounded-card border border-dashed border-line p-8 md:flex-row md:items-center md:justify-between md:p-10">
          <div>
            <p className="font-display text-xl font-semibold">
              More writing lives on Medium
            </p>
            <p className="mt-2 text-sm text-ink-secondary">
              Longer-form thinking on research, usability, and conversational
              AI.
            </p>
          </div>
          <a
            href={site.links.medium}
            target="_blank"
            rel="noreferrer"
            className="btn-ghost group"
          >
            Read on Medium
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </a>
        </div>
      </Reveal>
    </main>
  );
}
