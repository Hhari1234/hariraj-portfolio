import { ArrowUpRight } from "lucide-react";
import { featured, gallery, type Project } from "@/data/content";
import { SectionHeader } from "@/components/SectionHeader";
import { GitHubIcon } from "@/components/Icons";
import { TechLabel } from "@/components/TechLabel";

function Links({ p, small = false }: { p: Project; small?: boolean }) {
  return (
    <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
      {p.demo && (
        <a
          className={`btn btn-brand ${small ? "btn-sm" : ""}`}
          href={p.demo.url}
          target="_blank"
          rel="noreferrer"
          aria-label={`${p.demo.label}: ${p.name} (opens in a new tab)`}
        >
          {p.demo.label} <ArrowUpRight className="size-4" aria-hidden="true" />
        </a>
      )}
      <a
        className={p.demo ? "link-underline inline-flex items-center gap-2 font-medium" : `btn btn-outline ${small ? "btn-sm" : ""}`}
        href={p.repo}
        target="_blank"
        rel="noreferrer"
        aria-label={`Source code of ${p.name} on GitHub (opens in a new tab)`}
      >
        <GitHubIcon className="size-4" /> Source Code
      </a>
    </div>
  );
}

// The panel stands where Simplefolio puts a screenshot: name, type and what the project does, nothing invented.
function Panel({ p, n }: { p: Project; n: number }) {
  return (
    <div className="on-dark flex aspect-16/11 flex-col justify-between bg-ink p-6 text-paper sm:p-9 lg:p-10">
      <div className="flex items-start justify-between gap-4 font-mono text-xs uppercase tracking-wider text-paper/55 sm:text-[0.8125rem]">
        <span>{String(n).padStart(2, "0")} / {String(featured.length).padStart(2, "0")}</span>
        <span className="text-right">{p.kind}</span>
      </div>
      <div>
        <p className="text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">{p.name}</p>
        <ul className="mt-5 grid gap-x-6 gap-y-1.5 font-mono text-xs text-paper/70 sm:grid-cols-2 sm:text-[0.8125rem]">
          {p.features.slice(0, 6).map((f) => (
            <li key={f} className="flex gap-2">
              <span className="text-paper/35" aria-hidden="true">›</span>
              {f}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function Projects() {
  return (
    <section id="projects" className="px-6 pb-24 md:px-10 lg:px-16 lg:pb-36" aria-labelledby="projects-title">
      <div className="mx-auto max-w-7xl border-t border-line pt-24 lg:pt-32">
        <SectionHeader index="03" label="Projects" id="projects-title">
          Backend services, full-stack apps, DevOps pipelines and AI developer tools, built end to end.
        </SectionHeader>

        <div className="mt-16 space-y-24 lg:mt-24 lg:space-y-36">
          {featured.map((p, i) => (
            <article
              key={p.id}
              className="group/project grid gap-8 lg:grid-cols-12 lg:items-end"
              data-reveal-group
              aria-labelledby={`${p.id}-title`}
            >
              <div className="lg:col-span-7 lg:group-even/project:col-start-6" data-reveal>
                <Panel p={p} n={i + 1} />
              </div>
              <div
                className="flex flex-col items-start gap-5 lg:col-span-5 lg:col-start-8 lg:pl-4 lg:group-even/project:col-start-1 lg:group-even/project:row-start-1 lg:group-even/project:pr-4 lg:group-even/project:pl-0"
                data-reveal
              >
                <p className="text-caption font-medium uppercase text-muted">{p.kind}</p>
                <h3 id={`${p.id}-title`} className="text-3xl/tight font-medium tracking-tight">
                  {p.name}
                </h3>
                {p.note && (
                  <p className="rounded-full border border-ink px-3 py-1 text-caption font-medium uppercase">{p.note}</p>
                )}
                <p className="text-[1.0625rem]/relaxed text-muted">{p.summary}</p>
                <ul className="flex flex-wrap gap-x-4 gap-y-1.5 text-caption font-medium uppercase" aria-label="Technologies">
                  {p.stack.map((s) => (
                    <li key={s}><TechLabel name={s} size={14} /></li>
                  ))}
                </ul>
                <div className="mt-2">
                  <Links p={p} />
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-28 lg:mt-40">
          <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-line pb-6" data-reveal>
            <h3 className="text-caption font-medium uppercase">
              <span className="text-muted">(03.1)</span> More projects
            </h3>
            <p className="text-muted">AI review agent, Spring Boot weather app, computer vision and QA automation.</p>
          </div>
          <div className="grid gap-px bg-line md:grid-cols-2" data-reveal-group>
            {gallery.map((p) => (
              <article key={p.id} className="flex flex-col gap-4 bg-paper py-10 md:px-8 md:odd:pl-0 md:even:pr-0" data-reveal aria-labelledby={`${p.id}-title`}>
                <p className="text-caption font-medium uppercase text-muted">{p.kind}</p>
                <h4 id={`${p.id}-title`} className="text-2xl/tight font-medium tracking-tight">{p.name}</h4>
                <p className="text-muted">{p.summary}</p>
                <ul className="flex flex-wrap gap-2" aria-label="Technologies">
                  {p.stack.map((s) => (
                    <li key={s} className="tag"><TechLabel name={s} size={14} /></li>
                  ))}
                </ul>
                <div className="mt-auto pt-3">
                  <Links p={p} small />
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
