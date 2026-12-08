import { Mail, FileDown } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { profile, navLinks } from "@/data/profile";

export function Footer() {
  return <footer className="border-t border-line bg-black py-12">
    <div className="container-page">
      <div className="grid gap-10 md:grid-cols-[1fr_auto_auto] md:items-start">
        <div><a href="#home" className="font-display text-2xl font-semibold text-white">HK<span className="text-text-faint">.</span></a><p className="mt-3 text-sm text-text-faint">{profile.name}<br/>DevOps Engineer · Software Engineer</p></div>
        <nav aria-label="Footer navigation"><p className="mb-4 font-mono text-[10px] uppercase tracking-[.2em] text-text-faint">Navigate</p><ul className="grid grid-cols-2 gap-x-6 gap-y-2 text-sm">{navLinks.map(link=><li key={link.href}><a href={link.href} className="text-text-dim transition-colors hover:text-white">{link.label}</a></li>)}</ul></nav>
        <div><p className="mb-4 font-mono text-[10px] uppercase tracking-[.2em] text-text-faint">Connect</p><div className="flex items-center gap-4"><a href={profile.github} target="_blank" rel="noreferrer noopener" aria-label="GitHub"><GithubIcon width={18} height={18}/></a><a href={profile.linkedin} target="_blank" rel="noreferrer noopener" aria-label="LinkedIn"><LinkedinIcon width={18} height={18}/></a><a href={`mailto:${profile.email}`} aria-label="Email"><Mail size={18}/></a><a href={profile.resumeUrl} download aria-label="Download résumé"><FileDown size={18}/></a></div></div>
      </div>
      <div className="mt-10 flex flex-col gap-2 border-t border-line pt-5 font-mono text-[10px] uppercase tracking-[.14em] text-text-faint sm:flex-row sm:justify-between"><span>© {new Date().getFullYear()} {profile.name}</span><span>Designed in monochrome · Built with React & TypeScript</span></div>
    </div>
  </footer>;
}
