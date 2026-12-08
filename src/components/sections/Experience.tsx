import { motion } from "framer-motion";
import { CalendarDays, MapPin } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { experience } from "@/data/profile";

export function Experience() {
  return <section id="experience" className="py-24 md:py-32">
    <div className="container-page">
      <SectionHeader index="02" eyebrow="Experience" title="Engineering inside a production environment" description="Practical experience in software quality, backend engineering, and test infrastructure." />
      {experience.map((job) => <motion.article key={job.company} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: .45 }} className="grid gap-8 border-y border-line py-8 md:grid-cols-[.72fr_1.28fr] md:py-11">
        <div><p className="font-display text-4xl font-semibold text-white">{job.company}</p><p className="mt-2 text-lg text-text-dim">{job.role}</p><div className="mt-5 space-y-2 font-mono text-[10px] uppercase tracking-[.16em] text-text-faint"><p className="flex items-center gap-2"><CalendarDays size={13}/>{job.duration}</p><p className="flex items-center gap-2"><MapPin size={13}/>{job.location}</p></div></div>
        <div><div className="mb-5 flex flex-wrap gap-2">{["Linux","Docker","Aerospike","Shell","SonarQube","UTMT","JaCoCo","Gradle"].map((tag)=><span key={tag} className="border border-line px-2.5 py-1 font-mono text-[10px] text-text-faint">{tag}</span>)}</div><ul className="space-y-4">{job.bullets.map((bullet,i)=><li key={i} className="flex gap-3 text-sm leading-7 text-text-dim"><span className="mt-3 h-1 w-1 shrink-0 bg-white"/>{bullet}</li>)}</ul></div>
      </motion.article>)}
    </div>
  </section>;
}
