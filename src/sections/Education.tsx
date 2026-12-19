import { ArrowUpRight } from "lucide-react";
import { certifications, education } from "@/data/content";
import { SectionHeader } from "@/components/SectionHeader";

export function Education() {
  const [degree, ...school] = education;
  return (
    <section id="education" className="px-6 pb-24 md:px-10 lg:px-16 lg:pb-36" aria-labelledby="education-title">
      <div className="mx-auto max-w-7xl border-t border-line pt-24 lg:pt-32">
        <SectionHeader index="05" label="Education" id="education-title">
          Integrated M.Tech in Software Engineering from VIT Vellore, graduated 2026.
        </SectionHeader>

        <div className="mt-16 grid gap-12 lg:mt-24 lg:grid-cols-12 lg:gap-8" data-reveal-group>
          <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center md:gap-5 lg:col-span-6 lg:col-start-4" data-reveal>
            {/* Multiply blends the logo's white background into the page colour; the logo's own colours are untouched. */}
            <img
              src="/assets/logos/vit-logo.jpg"
              alt="VIT Vellore university logo"
              width="400"
              height="225"
              className="h-auto w-44 shrink-0 object-contain mix-blend-multiply sm:w-36 md:w-40 lg:-ml-65 lg:w-60"
              loading="lazy"
              decoding="async"
            />
            <div className="min-w-0">
              <p className="text-caption font-medium uppercase text-muted">{degree.period}</p>
              <h3 className="mt-2 text-3xl/tight font-medium tracking-tight text-balance">{degree.degree}</h3>
              <p className="mt-2 text-lg">{degree.school}</p>
              <p className="mt-4 inline-block rounded-full border border-ink px-3 py-1 text-caption font-medium uppercase">
                {degree.detail}
              </p>
            </div>
          </div>
          <ul className="space-y-6 lg:col-span-3" data-reveal>
            {school.map((e) => (
              <li key={e.degree}>
                <p className="text-caption uppercase text-muted">{e.period}</p>
                <p className="font-medium">{e.degree} · {e.detail}</p>
                <p className="text-muted">{e.school}</p>
              </li>
            ))}
          </ul>
        </div>

        <div id="certifications" className="mt-24 lg:mt-32" aria-labelledby="certifications-title">
          <div className="flex flex-wrap items-baseline justify-between gap-4 border-b border-line pb-6" data-reveal>
            <h3 id="certifications-title" className="text-caption font-medium uppercase">
              <span className="text-muted">(05.1)</span> Certifications
            </h3>
            <p className="text-muted">Each links to the certificate document.</p>
          </div>
          <ul data-reveal-group>
            {certifications.map((c) => (
              <li key={c.name} className="border-b border-line" data-reveal>
                <a
                  href={c.url}
                  target="_blank"
                  rel="noreferrer"
                  className="group grid gap-1 py-6 sm:grid-cols-12 sm:items-center sm:gap-8"
                  aria-label={`${c.name}, ${c.issuer}: view certificate (opens in a new tab)`}
                >
                  <span className="text-xl font-medium tracking-tight sm:col-span-7">{c.name}</span>
                  <span className="text-muted sm:col-span-4">{c.issuer}</span>
                  <span className="hidden justify-self-end sm:col-span-1 sm:flex">
                    <ArrowUpRight className="size-5 transition-transform duration-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
