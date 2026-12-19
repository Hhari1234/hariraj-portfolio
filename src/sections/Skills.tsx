import { skills } from "@/data/content";
import { SectionHeader } from "@/components/SectionHeader";
import { TechLabel } from "@/components/TechLabel";

export function Skills() {
  return (
    <section id="skills" className="px-6 pb-24 md:px-10 lg:px-16 lg:pb-36" aria-labelledby="skills-title">
      <div className="mx-auto max-w-7xl border-t border-line pt-24 lg:pt-32">
        <SectionHeader index="04" label="Skills" id="skills-title">
          The languages, frameworks and tools I work with, grouped by where they fit.
        </SectionHeader>

        <div className="mt-16 lg:mt-24" data-reveal-group>
          {skills.map((g) => (
            <div key={g.name} className="grid gap-4 border-t border-line py-7 last:border-b lg:grid-cols-12 lg:gap-8" data-reveal>
              <h3 className="text-xl font-medium tracking-tight lg:col-span-3">{g.name}</h3>
              <ul className="flex flex-wrap gap-2 lg:col-span-9" aria-label={g.name}>
                {g.items.map((s) => (
                  <li key={s} className="tag text-[0.9375rem]"><TechLabel name={s} size={16} /></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
