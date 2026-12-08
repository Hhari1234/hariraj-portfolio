import { Code2, Database, Server, ShieldCheck, Terminal } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { skillCategories } from "@/data/profile";

const icons = { code: Code2, database: Database, server: Server, "shield-check": ShieldCheck, terminal: Terminal };

export function Skills() {
  return <section id="skills" className="border-y border-line bg-surface py-24 md:py-32">
    <div className="container-page">
      <SectionHeader index="03" eyebrow="Technical capabilities" title="A practical engineering toolkit" description="Tools and technologies used across development, testing, container workflows, and infrastructure labs." />
      <div className="grid gap-px border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
        {skillCategories.map((category,i)=>{const Icon=icons[category.icon as keyof typeof icons];return <Reveal key={category.id} delay={i*.04}><article className="h-full bg-black p-6 sm:p-7"><div className="flex items-center gap-3"><Icon size={18}/><h3 className="font-display text-xl font-semibold text-white">{category.label}</h3></div><div className="mt-6 flex flex-wrap gap-2">{category.skills.map((skill)=><span key={skill} className="border border-line px-2.5 py-1.5 font-mono text-[10px] text-text-dim">{skill}</span>)}</div></article></Reveal>;})}
      </div>
    </div>
  </section>;
}
