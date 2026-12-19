import { ArrowDown, Download, Mail } from "lucide-react";
import { profile } from "@/data/content";
import { GitHubIcon, LinkedInIcon } from "@/components/Icons";

export function Hero() {
  return (
    <section id="top" className="flex min-h-svh items-center px-6 pt-28 pb-16 md:px-10 lg:px-16" aria-labelledby="hero-title">
      <div className="mx-auto w-full max-w-7xl" data-reveal-group>
        <p className="mb-8 flex items-center gap-3 text-caption font-medium uppercase" data-reveal>
          <span className="relative flex size-2" aria-hidden="true">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-600 opacity-60 motion-reduce:hidden" />
            <span className="relative inline-flex size-2 rounded-full bg-emerald-600" />
          </span>
          <span className="text-muted">{profile.status}</span>
        </p>

        <h1 id="hero-title" className="text-display font-semibold" data-reveal>
          Hi, I'm {profile.firstName}
          <br />
          <span className="text-muted">{profile.lastName}.</span>
        </h1>

        <p className="mt-8 flex flex-col gap-y-1 text-lg sm:flex-row sm:flex-wrap sm:gap-x-3 font-medium md:text-2xl" data-reveal>
          {profile.roles.map((r, i) => (
            <span key={r} className="flex items-center gap-3">
              {i > 0 && <span className="hidden text-line sm:inline" aria-hidden="true">|</span>}
              {r}
            </span>
          ))}
        </p>

        <p className="mt-6 max-w-3xl text-lg/relaxed text-muted md:text-xl/relaxed" data-reveal>
          {profile.intro}
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-3" data-reveal>
          <a className="btn btn-brand" href="#projects">
            View Projects <ArrowDown className="size-4" aria-hidden="true" />
          </a>
          <a className="btn btn-outline" href={profile.resume} download={profile.resumeFileName}>
            <Download className="size-4" aria-hidden="true" /> Download Resume
          </a>
          <a className="btn btn-outline" href={profile.github} target="_blank" rel="noreferrer">
            <GitHubIcon className="size-4" /> GitHub
          </a>
          <a className="btn btn-outline" href={profile.linkedin} target="_blank" rel="noreferrer">
            <LinkedInIcon className="size-4" /> LinkedIn
          </a>
          <a className="btn btn-outline" href="#contact">
            <Mail className="size-4" aria-hidden="true" /> Contact Me
          </a>
        </div>
      </div>
    </section>
  );
}
