import { motion } from "framer-motion";
import { ArrowDownRight, FileDown } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { profile } from "@/data/profile";
import { Button } from "@/components/ui/Button";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { RotatingRoles } from "@/components/ui/RotatingRoles";
import { ProfilePhoto } from "@/components/ui/ProfilePhoto";

export function Hero() {
  return (
    <section id="home" className="relative min-h-[92svh] flex items-center pt-28 pb-20 overflow-hidden">
      <div className="absolute inset-0 bg-void" />
      <div className="absolute inset-0 opacity-[0.12] bg-grid-hero [mask-image:linear-gradient(to_bottom,black,transparent_82%)]" />
      <div className="container-page relative grid lg:grid-cols-[1.1fr_0.9fr] gap-14 lg:gap-20 items-center">
        <motion.div initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.75, ease: "easeOut" }}>
          <div className="inline-flex items-center gap-3 mb-8 font-mono text-[11px] uppercase tracking-[0.22em] text-text-faint"><span className="h-px w-8 bg-signal-2" />Independent engineering portfolio · 2026</div>
          <h1 className="font-display text-6xl sm:text-7xl lg:text-[6.4rem] leading-[0.92] tracking-[-0.045em] font-medium">Hariraj<br /><span className="text-gradient">Kuragayala.</span></h1>
          <div className="mt-8 text-xl md:text-2xl text-text-dim font-medium"><RotatingRoles roles={profile.roles} /></div>
          <p className="mt-5 max-w-xl text-base md:text-lg leading-relaxed text-text-dim">{profile.heroDescription}</p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <MagneticButton><Button href="#devops-projects" variant="primary">Explore case studies</Button></MagneticButton>
            <MagneticButton><Button href={profile.resumeUrl} download variant="secondary" icon={<FileDown size={15} />}>Download résumé</Button></MagneticButton>
          </div>
          <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-text-faint">
            <a href={profile.github} target="_blank" rel="noreferrer noopener" className="inline-flex items-center gap-2 hover:text-signal-2 transition-colors"><GithubIcon width={16} height={16} />GitHub</a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer noopener" className="inline-flex items-center gap-2 hover:text-signal-2 transition-colors"><LinkedinIcon width={16} height={16} />LinkedIn</a>
            <span className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider"><span className="h-1.5 w-1.5 rounded-full bg-signal-2" />Open to opportunities</span>
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, x: 28 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, delay: 0.15 }} className="relative flex justify-center lg:justify-end">
          <div className="absolute -inset-8 rounded-full border border-signal-2/10" /><div className="absolute -inset-16 rounded-full border border-signal-2/[0.06]" />
          <div className="relative"><ProfilePhoto /><div className="absolute -bottom-5 -left-8 sm:-left-14 paper-card px-5 py-3 shadow-xl"><div className="font-mono text-[10px] uppercase tracking-[0.2em] text-text-faint">Engineering focus</div><div className="mt-1 text-sm font-semibold text-text">Automation · Reliability · Delivery</div></div></div>
        </motion.div>
      </div>
      <a href="#about" aria-label="Scroll to about" className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.22em] text-text-faint hover:text-signal-2 transition-colors">Continue <ArrowDownRight size={14} /></a>
    </section>
  );
}