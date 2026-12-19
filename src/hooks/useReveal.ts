import { useEffect } from "react";

// Adds .is-visible to every [data-reveal] element once it scrolls into view (once only).
// Elements in the same [data-reveal-group] get a small stagger, like Simplefolio's grouped reveals.
export function useReveal() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce || !("IntersectionObserver" in window)) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    document.querySelectorAll<HTMLElement>("[data-reveal-group]").forEach((group) => {
      group.querySelectorAll<HTMLElement>("[data-reveal]").forEach((el, i) => {
        el.style.setProperty("--reveal-delay", `${Math.min(i, 6) * 90}ms`);
      });
    });
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            e.target.classList.add("is-visible");
            io.unobserve(e.target);
          }
        }
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.05 },
    );
    const show = (el: HTMLElement) => {
      el.classList.add("is-visible");
      io.unobserve(el);
    };
    // The hero is the first screen: animate it in immediately rather than waiting for a threshold,
    // so its buttons are never hidden on short viewports.
    document.querySelectorAll<HTMLElement>("#top [data-reveal]").forEach(show);
    els.forEach((el) => {
      if (!el.classList.contains("is-visible")) io.observe(el);
    });
    // Fallback: a fast scroll or an anchor jump can carry an element past the viewport without the
    // observer ever seeing it intersect. Reveal anything whose top is already above the fold line.
    let raf = 0;
    const sweep = () => {
      raf = 0;
      const line = window.innerHeight * 0.88;
      for (const el of els) {
        if (!el.classList.contains("is-visible") && el.getBoundingClientRect().top < line) show(el);
      }
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(sweep);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("hashchange", onScroll);
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("hashchange", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);
}
