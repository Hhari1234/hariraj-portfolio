import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FileDown, Menu, X } from "lucide-react";
import { navLinks, profile } from "@/data/profile";
import { useActiveSection } from "@/hooks/useActiveSection";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const sectionIds = navLinks.map((link) => link.href.slice(1));
  const active = useActiveSection(sectionIds);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") setMenuOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const links = <ul className="flex flex-col gap-1 font-mono text-xs uppercase tracking-[0.14em] lg:flex-row lg:items-center">
    {navLinks.map((link) => {
      const selected = active === link.href.slice(1);
      return <li key={link.href}><a href={link.href} onClick={() => setMenuOpen(false)} aria-current={selected ? "page" : undefined} className={`relative block px-3 py-3 transition-colors hover:text-white ${selected ? "text-white" : "text-text-dim"}`}>
        {link.label}{selected && <motion.span layoutId="active-nav" className="absolute bottom-1 left-3 right-3 h-px bg-white" />}
      </a></li>;
    })}
  </ul>;

  return <header className={`fixed inset-x-0 top-0 z-50 border-b transition-all duration-300 ${scrolled ? "border-line bg-black/95 backdrop-blur-md" : "border-transparent bg-black/75"}`}>
    <nav className="container-page flex h-[68px] items-center justify-between" aria-label="Primary navigation">
      <a href="#home" className="font-display text-2xl font-semibold tracking-tight text-white" aria-label="Hariraj Kuragayala home">HK<span className="text-text-faint">.</span></a>
      <div className="hidden lg:block">{links}</div>
      <div className="hidden items-center gap-4 lg:flex">
        <a href={profile.resumeUrl} download className="inline-flex items-center gap-2 border border-line px-4 py-2 font-mono text-[10px] uppercase tracking-[0.15em] text-white transition-colors hover:bg-white hover:text-black"><FileDown size={14}/> Résumé</a>
      </div>
      <button type="button" className="inline-flex min-h-11 min-w-11 items-center justify-center text-white lg:hidden" onClick={() => setMenuOpen((open) => !open)} aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"} aria-expanded={menuOpen} aria-controls="mobile-navigation">
        {menuOpen ? <X size={23}/> : <Menu size={23}/>}
      </button>
    </nav>
    <AnimatePresence>
      {menuOpen && <motion.div id="mobile-navigation" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} exit={{ opacity: 0, height: 0 }} transition={{ duration: 0.2 }} className="overflow-hidden border-t border-line bg-black lg:hidden">
        <div className="container-page py-4">{links}<a href={profile.resumeUrl} download className="mt-3 inline-flex min-h-11 items-center gap-2 border border-line px-4 font-mono text-xs uppercase tracking-wider text-white"><FileDown size={14}/> Download résumé</a></div>
      </motion.div>}
    </AnimatePresence>
  </header>;
}
