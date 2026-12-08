import { motion } from "framer-motion";
import { Code2, Server, ShieldCheck, Terminal } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { aboutFocusAreas, education, profile } from "@/data/profile";

const icons = { server: Server, terminal: Terminal, "shield-check": ShieldCheck, code: Code2 };

export function About() {
  const vit = education[0];
  return <section id="about" className="bg-white py-24 text-black md:py-32">
    <div className="container-page">
      <SectionHeader index="01" eyebrow="About" title="Engineering with a reliability mindset" description="A software engineering foundation, strengthened by hands-on work across code quality, testing, and delivery workflows." />
      <div className="grid gap-14 lg:grid-cols-[1.1fr_.9fr]">
        <Reveal>
          <p className="max-w-2xl font-display text-3xl font-medium leading-tight tracking-tight sm:text-4xl">I work where software engineering meets reliable delivery.</p>
          <p className="mt-7 max-w-2xl text-base leading-8 text-neutral-600">{profile.summary}</p>
          <div className="mt-10 grid gap-4 border-y border-neutral-200 py-6 sm:grid-cols-2">
            <div><p className="font-mono text-[10px] uppercase tracking-[0.18em] text-neutral-500">Education</p><p className="mt-2 font-semibold">{vit.degree}</p><p className="mt-1 text-sm text-neutral-600">{vit.institution}</p><p className="mt-1 font-mono text-xs text-neutral-500">{vit.duration} · {vit.detail}</p></div>
            <div><p className="font-mono text-[10px] uppercase tracking-[0.18em] text-neutral-500">Industry experience</p><p className="mt-2 font-semibold">Nokia · Bangalore</p><p className="mt-1 text-sm text-neutral-600">Software Engineering Intern</p><p className="mt-1 font-mono text-xs text-neutral-500">Completed 30 June 2026</p></div>
          </div>
        </Reveal>
        <div className="grid gap-3 sm:grid-cols-2">
          {aboutFocusAreas.map((area, i) => { const Icon = icons[area.icon as keyof typeof icons]; return <Reveal key={area.id} delay={i * .05}><motion.article whileHover={{ y: -3 }} className="h-full border border-neutral-200 bg-neutral-50 p-5 transition-colors hover:border-black"><Icon size={20} strokeWidth={1.5}/><h3 className="mt-5 font-display text-xl font-semibold">{area.title}</h3><p className="mt-2 text-sm leading-6 text-neutral-600">{area.description}</p></motion.article></Reveal>; })}
        </div>
      </div>
    </div>
  </section>;
}
