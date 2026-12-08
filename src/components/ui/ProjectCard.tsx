import { ArrowUpRight } from "lucide-react";
import { GithubIcon } from "@/components/ui/BrandIcons";
import type { ProjectEntry } from "@/types";

export function ProjectCard({ project }: { project: ProjectEntry }) {
  return (
    <article className="group flex h-full flex-col border border-line bg-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:border-white/60 hover:bg-surface-raised">
      <div className="mb-7 flex items-center justify-between">
        <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-text-faint">Selected work / {project.id}</span>
        <span className="font-display text-2xl text-text-muted transition-colors group-hover:text-white">↗</span>
      </div>
      <h3 className="font-display text-2xl font-semibold leading-tight tracking-tight text-white">{project.name}</h3>
      <p className="mt-4 flex-1 text-sm leading-7 text-text-dim">{project.description}</p>
      <div className="mt-6 flex flex-wrap gap-2">
        {project.tech.map((tag) => <span key={tag} className="border border-line px-2.5 py-1 font-mono text-[10px] text-text-faint">{tag}</span>)}
      </div>
      <div className="mt-7 flex flex-wrap gap-5 border-t border-line pt-5 font-mono text-[10px] uppercase tracking-[0.16em]">
        {project.github && <a href={project.github} target="_blank" rel="noreferrer noopener" className="inline-flex min-h-8 items-center gap-2 text-text-dim transition-colors hover:text-white"><GithubIcon width={14} height={14} /> GitHub <ArrowUpRight size={12} /></a>}
        {project.liveDemo && <a href={project.liveDemo} target="_blank" rel="noreferrer noopener" className="inline-flex min-h-8 items-center gap-2 text-text-dim transition-colors hover:text-white">Live demo <ArrowUpRight size={12} /></a>}
      </div>
    </article>
  );
}
