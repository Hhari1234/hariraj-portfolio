import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { nav, profile } from "@/data/content";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the section in view.
  useEffect(() => {
    const ids = nav.map((n) => n.href.slice(1));
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) if (e.isIntersecting) setActive(e.target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  // Mobile menu: lock scroll, close on Escape.
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color] duration-500 ${
        scrolled || open ? "border-b border-line bg-paper/90 backdrop-blur-md" : "border-b border-transparent"
      }`}
    >
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:rounded-full focus:bg-ink focus:px-4 focus:py-2 focus:text-paper"
      >
        Skip to content
      </a>
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 md:px-10 lg:px-16" aria-label="Primary">
        <a href="#top" className="text-lg font-semibold tracking-tight" aria-label={`${profile.name}, back to top`}>
          Hariraj<span className="text-muted"> Kuragayala</span>
        </a>

        <ul className="hidden items-center gap-7 lg:flex">
          {nav.map((n) => (
            <li key={n.href}>
              <a
                href={n.href}
                className={`link-underline text-[0.9375rem] transition-colors ${
                  active === n.href.slice(1) ? "text-ink" : "text-muted hover:text-ink"
                }`}
                aria-current={active === n.href.slice(1) ? "true" : undefined}
              >
                {n.label}
              </a>
            </li>
          ))}
          <li>
            <a className="btn btn-brand btn-sm" href={profile.resume} download={profile.resumeFileName}>
              Resume
            </a>
          </li>
        </ul>

        <button
          type="button"
          className="-mr-2 flex size-11 items-center justify-center rounded-full lg:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-6" aria-hidden="true" /> : <Menu className="size-6" aria-hidden="true" />}
        </button>
      </nav>

    </header>
      <div
        id="mobile-menu"
        className={`fixed inset-x-0 top-16 bottom-0 z-40 overflow-y-auto bg-paper px-6 pt-6 pb-10 md:px-10 lg:hidden ${open ? "block" : "hidden"}`}
      >
        <ul className="flex flex-col">
          {nav.map((n) => (
            <li key={n.href} className="border-b border-line">
              <a href={n.href} onClick={() => setOpen(false)} className="block py-4 text-3xl font-medium tracking-tight">
                {n.label}
              </a>
            </li>
          ))}
        </ul>
        <a
          className="btn btn-brand mt-8"
          href={profile.resume}
          download={profile.resumeFileName}
          onClick={() => setOpen(false)}
        >
          Download Resume
        </a>
      </div>
    </>
  );
}
