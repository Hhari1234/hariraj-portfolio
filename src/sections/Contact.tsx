import { useState } from "react";
import { ArrowUp, Check, Copy, Download, Mail, MapPin } from "lucide-react";
import { profile } from "@/data/content";
import { GitHubIcon, LinkedInIcon } from "@/components/Icons";

export function Contact() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  const rows = [
    { icon: <Mail className="size-5" aria-hidden="true" />, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
    { icon: <GitHubIcon />, label: "GitHub", value: `github.com/${profile.githubHandle}`, href: profile.github },
    { icon: <LinkedInIcon />, label: "LinkedIn", value: `in/${profile.linkedinHandle}`, href: profile.linkedin },
    { icon: <MapPin className="size-5" aria-hidden="true" />, label: "Location", value: profile.location },
  ];

  return (
    <footer id="contact" className="on-dark bg-ink px-6 pt-24 pb-10 text-paper md:px-10 lg:px-16 lg:pt-36" aria-labelledby="contact-title">
      <div className="mx-auto max-w-7xl">
        <div className="grid gap-6 lg:grid-cols-12 lg:gap-8" data-reveal-group>
          <h2 className="text-caption font-medium uppercase lg:col-span-3" data-reveal>
            <span className="text-paper/55">(06)</span> Contact
          </h2>
          <div className="lg:col-span-9">
            <p id="contact-title" className="text-display font-semibold" data-reveal>
              Let's work
              <br />
              <span className="text-paper/55">together.</span>
            </p>
            <p className="mt-8 max-w-2xl text-lg/relaxed text-paper/70" data-reveal>
              I'm looking for full-time software engineering roles in backend, full-stack or platform teams. The quickest way to reach me is email.
            </p>
            <div className="mt-10 flex flex-wrap gap-3" data-reveal>
              <a className="btn btn-light" href={`mailto:${profile.email}`}>
                <Mail className="size-4" aria-hidden="true" /> Email me
              </a>
              <button type="button" className="btn btn-outline-light" onClick={copy} aria-live="polite">
                {copied ? <Check className="size-4" aria-hidden="true" /> : <Copy className="size-4" aria-hidden="true" />}
                {copied ? "Copied" : "Copy email"}
              </button>
              <a className="btn btn-outline-light" href={profile.resume} download={profile.resumeFileName}>
                <Download className="size-4" aria-hidden="true" /> Download Resume
              </a>
            </div>
          </div>
        </div>

        <ul className="mt-20 grid border-t border-paper/15 sm:grid-cols-2 lg:mt-28 lg:grid-cols-4" data-reveal-group>
          {rows.map((r) => {
            const body = (
              <>
                <span className="flex items-center gap-3 text-caption uppercase text-paper/55">
                  {r.icon} {r.label}
                </span>
                <span className="mt-3 block break-all text-[1.0625rem]">{r.value}</span>
              </>
            );
            return (
              <li key={r.label} className="border-b border-paper/15 lg:border-b-0" data-reveal>
                {r.href ? (
                  <a
                    href={r.href}
                    target={r.href.startsWith("http") ? "_blank" : undefined}
                    rel={r.href.startsWith("http") ? "noreferrer" : undefined}
                    className="block py-6 pr-4 transition-colors hover:text-paper/70"
                  >
                    {body}
                  </a>
                ) : (
                  <div className="py-6 pr-4">{body}</div>
                )}
              </li>
            );
          })}
        </ul>

        <div className="mt-16 flex flex-wrap items-center justify-between gap-6 border-t border-paper/15 pt-8 text-sm text-paper/55">
          <p>© {new Date().getFullYear()} {profile.name}. Design inspired by Simplefolio.</p>
          <div className="flex items-center gap-1">
            <a className="flex size-11 items-center justify-center text-paper/60 transition-colors hover:text-paper" href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub">
              <GitHubIcon />
            </a>
            <a className="flex size-11 items-center justify-center text-paper/60 transition-colors hover:text-paper" href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <LinkedInIcon />
            </a>
            <a className="ml-3 flex size-11 items-center justify-center rounded-full border border-paper/15 transition-colors hover:border-paper" href="#top" aria-label="Back to top">
              <ArrowUp className="size-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
