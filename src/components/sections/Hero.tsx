import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, FileDown, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { profile } from "@/data/profile";

export function Hero() {
  return (
    <section id="home" className="relative flex min-h-[88svh] items-center overflow-hidden border-b border-line pt-28 pb-20">
      <div className="absolute inset-0 bg-grid-hero opacity-40" aria-hidden="true" />
      <div className="absolute right-[-12rem] top-1/4 h-[34rem] w-[34rem] rounded-full border border-white/[0.07]" aria-hidden="true" />
      <div className="absolute right-[-5rem] top-[33%] h-[20rem] w-[20rem] rounded-full border border-white/[0.07]" aria-hidden="true" />
      <div className="container-page relative">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, ease: "easeOut" }} className="max-w-6xl">
          <div className="mb-9 flex items-center gap-3 font-mono text-[10px] uppercase tracking-[0.28em] text-text-faint sm:text-xs">
            <span className="h-px w-10 bg-white/70" /> Software engineering · DevOps · Delivery
          </div>
          <p className="mb-4 font-mono text-xs uppercase tracking-[0.3em] text-text-dim">Portfolio / 2026</p>
          <h1 className="max-w-5xl font-display text-[clamp(3.4rem,10vw,8.8rem)] font-semibold leading-[0.88] tracking-[-0.065em] text-white">
            HARIRAJ<br /><span className="text-stroke">KURAGAYALA.</span>
          </h1>
          <p className="mt-8 max-w-3xl text-lg font-medium tracking-tight text-white sm:text-2xl">
            DevOps Engineer <span className="text-text-faint">/</span> Software Engineer <span className="text-text-faint">/</span> CI/CD Enthusiast
          </p>
          <p className="mt-6 max-w-2xl text-base leading-8 text-text-dim sm:text-lg">
            Building Reliable Systems. Automating Everything. Delivering at Scale.
          </p>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-text-faint sm:text-base">
            {profile.heroDescription}
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href="#projects" className="inline-flex min-h-12 items-center justify-center gap-3 bg-white px-6 py-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-black transition-colors hover:bg-neutral-300">
              Explore my work <ArrowDownRight size={15} />
            </a>
            <a href={profile.resumeUrl} download className="inline-flex min-h-12 items-center justify-center gap-3 border border-line-strong px-6 py-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-white transition-colors hover:border-white hover:bg-white hover:text-black">
              View résumé <FileDown size={15} />
            </a>
            <a href="#contact" className="inline-flex min-h-12 items-center justify-center gap-3 border border-line px-6 py-3 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-text-dim transition-colors hover:border-white hover:text-white">
              Contact me <Mail size={15} />
            </a>
          </div>
          <div className="mt-12 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-line pt-6 text-sm text-text-faint">
            <a href={profile.github} target="_blank" rel="noreferrer noopener" className="inline-flex items-center gap-2 transition-colors hover:text-white"><GithubIcon width={16} height={16} /> GitHub <ArrowUpRight size={12} /></a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer noopener" className="inline-flex items-center gap-2 transition-colors hover:text-white"><LinkedinIcon width={16} height={16} /> LinkedIn <ArrowUpRight size={12} /></a>
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-text-dim">Open to opportunities</span>
          </div>
        </motion.div>
      </div>
      <a href="#about" aria-label="Continue to about section" className="absolute bottom-7 right-8 hidden items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-text-faint transition-colors hover:text-white md:flex">Scroll to explore <ArrowDownRight size={13} /></a>
    </section>
  );
}
