import { lazy, Suspense } from "react";
import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, FileDown, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { profile } from "@/data/profile";

const HeroWorld = lazy(() => import("@/components/3d/HeroWorld").then((module) => ({ default: module.HeroWorld })));

export function Hero() {
  return (
    <section id="home" className="hero-section relative flex min-h-[94svh] items-center overflow-hidden border-b border-line pt-28 pb-16">
      <div className="hero-grid absolute inset-0" aria-hidden="true" />
      <div className="hero-world-wrap absolute inset-y-0 right-0 w-full md:w-[67%]" aria-hidden="true">
        <Suspense fallback={<div className="absolute inset-0 bg-[radial-gradient(circle_at_60%_45%,rgba(14,116,144,.22),transparent_55%)]" />}>
          <HeroWorld />
        </Suspense>
      </div>
      <div className="hero-shade absolute inset-0" aria-hidden="true" />
      <div className="container-page relative z-10">
        <motion.div initial={{ opacity: 0, y: 26 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: [0.2, 0.75, 0.25, 1] }} className="max-w-3xl">
          <div className="mb-8 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.28em] text-sky-200/75 sm:text-xs">
            <span className="h-px w-10 bg-sky-300/80" /> Software engineering · Platform · Delivery
          </div>
          <p className="mb-4 font-mono text-xs uppercase tracking-[0.3em] text-text-dim">Portfolio / 2026</p>
          <h1 className="max-w-4xl font-display text-[clamp(3.2rem,8.5vw,7.5rem)] font-semibold leading-[0.88] tracking-[-0.065em] text-white">
            HARIRAJ<br /><span className="hero-name-outline">KURAGAYALA.</span>
          </h1>
          <p className="mt-8 max-w-2xl text-lg font-medium tracking-tight text-white sm:text-2xl">
            Software Engineer <span className="text-sky-300/60">/</span> DevOps & Platform Engineering
          </p>
          <p className="mt-5 max-w-xl text-sm leading-7 text-slate-300 sm:text-base">
            {profile.heroDescription}
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href="#projects" className="inline-flex min-h-12 items-center justify-center gap-3 bg-sky-300 px-6 py-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-slate-950 transition-colors hover:bg-white">
              Explore my work <ArrowDownRight size={15} />
            </a>
            <a href={profile.resumeUrl} download className="inline-flex min-h-12 items-center justify-center gap-3 border border-white/25 bg-black/25 px-6 py-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-white backdrop-blur-sm transition-colors hover:border-sky-200 hover:bg-sky-200/10">
              View résumé <FileDown size={15} />
            </a>
            <a href="#contact" className="inline-flex min-h-12 items-center justify-center gap-3 border border-white/10 px-6 py-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-slate-300 transition-colors hover:border-white hover:text-white">
              Contact me <Mail size={15} />
            </a>
          </div>
          <div className="mt-12 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-white/15 pt-6 text-sm text-slate-300">
            <a href={profile.github} target="_blank" rel="noreferrer noopener" className="inline-flex items-center gap-2 transition-colors hover:text-sky-200"><GithubIcon width={16} height={16} /> GitHub <ArrowUpRight size={12} /></a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer noopener" className="inline-flex items-center gap-2 transition-colors hover:text-sky-200"><LinkedinIcon width={16} height={16} /> LinkedIn <ArrowUpRight size={12} /></a>
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-sky-100/65">Open to fresher opportunities</span>
          </div>
        </motion.div>
      </div>
      <a href="#about" aria-label="Continue to about section" className="absolute bottom-7 right-8 z-10 hidden items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-slate-400 transition-colors hover:text-white md:flex">Scroll to explore <ArrowDownRight size={13} /></a>
    </section>
  );
}
