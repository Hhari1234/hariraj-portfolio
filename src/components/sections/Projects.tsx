import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { projects } from "@/data/profile";

export function Projects() {
  return (
    <section id="projects" className="bg-white py-24 text-black md:py-32">
      <div className="container-page">
        <SectionHeader index="04" eyebrow="Selected work" title="Projects, built with purpose" description="A selection of delivery engineering, developer tooling, and full-stack work." />
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {projects.map((project, i) => <Reveal key={project.id} delay={i * 0.05}><ProjectCard project={project} /></Reveal>)}
          <Reveal delay={0.25}>
            <article className="flex h-full min-h-72 flex-col justify-between border border-dashed border-neutral-400 bg-neutral-50 p-6">
              <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-neutral-500">Next case study</span>
              <div><h3 className="font-display text-2xl font-semibold">Infrastructure, observability & platform work</h3><p className="mt-3 text-sm leading-6 text-neutral-600">A space reserved for future verified projects and architecture notes.</p></div>
              <span className="font-mono text-[10px] uppercase tracking-widest text-neutral-500">Documentation in progress</span>
            </article>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
