import { experience as x } from "@/data/content";
import { SectionHeader } from "@/components/SectionHeader";

export function Experience() {
  return (
    <section id="experience" className="px-6 pb-24 md:px-10 lg:px-16 lg:pb-36" aria-labelledby="experience-title">
      <div className="mx-auto max-w-7xl border-t border-line pt-24 lg:pt-32">
        <SectionHeader index="02" label="Experience" id="experience-title">
          A software engineering internship at Nokia, focused on code quality, testing and build automation.
        </SectionHeader>

        <article className="mt-16 grid gap-10 lg:mt-24 lg:grid-cols-12 lg:gap-8" data-reveal-group aria-label={`${x.role} at ${x.company}`}>
          <header className="lg:col-span-3" data-reveal>
            <p className="text-caption font-medium uppercase text-muted">{x.period}</p>
            <p className="mt-1 text-caption uppercase text-muted">{x.duration} · {x.location}</p>
          </header>

          <div className="lg:col-span-9" data-reveal>
            <div className="flex flex-wrap items-center gap-3">
              <h3 className="text-3xl/tight font-medium tracking-tight md:text-4xl/tight">
                {x.role}{" "}
                <span className="text-muted">
                  —{" "}
                  <span className="inline-flex items-center gap-2.5 align-middle md:gap-3">
                    <img
                      src="/assets/logos/nokia-logo.jpeg"
                      alt="Nokia company logo"
                      width="200"
                      height="200"
                      className="size-10 shrink-0 rounded-md object-contain md:size-12"
                      loading="lazy"
                      decoding="async"
                    />
                    {x.company}
                  </span>
                </span>
              </h3>
              <span className="rounded-full border border-ink px-3 py-1 text-caption font-medium uppercase">{x.type}</span>
            </div>
            <p className="mt-3 text-lg text-muted">
              Product: <span className="text-ink">{x.product}</span>
            </p>

            <dl className="mt-10 grid gap-px overflow-hidden border border-line bg-line sm:grid-cols-3">
              {x.metrics.map((m) => (
                <div key={m.label} className="bg-paper p-5">
                  <dt className="text-caption uppercase text-muted">{m.label}</dt>
                  <dd className="mt-2 text-2xl font-medium tracking-tight">{m.value}</dd>
                </div>
              ))}
            </dl>

            <ul className="mt-10 space-y-4">
              {x.bullets.map((b) => (
                <li key={b.slice(0, 30)} className="grid grid-cols-[1.25rem_1fr] text-lg/relaxed">
                  <span className="text-muted" aria-hidden="true">—</span>
                  <span>{b}</span>
                </li>
              ))}
            </ul>

            <ul className="mt-10 flex flex-wrap gap-2" aria-label="Tools and practices used">
              {x.tools.map((t) => (
                <li key={t} className="tag">{t}</li>
              ))}
            </ul>
          </div>
        </article>
      </div>
    </section>
  );
}
