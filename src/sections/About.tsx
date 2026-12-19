import { Download } from "lucide-react";
import { about, profile } from "@/data/content";
import { SectionHeader } from "@/components/SectionHeader";

export function About() {
  return (
    <section id="about" className="px-6 py-24 md:px-10 lg:px-16 lg:py-36" aria-labelledby="about-title">
      <div className="mx-auto max-w-7xl border-t border-line pt-24 lg:pt-32">
        <SectionHeader index="01" label="About me" id="about-title">
          {about.lead}
        </SectionHeader>

        <div className="mt-16 grid gap-10 md:grid-cols-12 md:gap-8 lg:mt-24" data-reveal-group>
          <figure className="self-start overflow-hidden bg-placeholder md:col-span-5 lg:col-span-4 lg:col-start-4" data-reveal>
            <picture>
              <source
                type="image/webp"
                srcSet="/images/hariraj-kuragayala-480.webp 480w, /images/hariraj-kuragayala-960.webp 960w"
                sizes="(min-width: 1024px) 30vw, (min-width: 768px) 40vw, 100vw"
              />
              <img
                className="aspect-4/5 w-full object-cover"
                src="/images/hariraj-kuragayala-960.jpg"
                srcSet="/images/hariraj-kuragayala-480.jpg 480w, /images/hariraj-kuragayala-960.jpg 960w"
                sizes="(min-width: 1024px) 30vw, (min-width: 768px) 40vw, 100vw"
                alt="Portrait of Hariraj Kuragayala"
                width="960"
                height="1200"
                loading="lazy"
                decoding="async"
              />
            </picture>
          </figure>

          <div className="flex flex-col items-start gap-6 md:col-span-7 md:self-end lg:col-span-5 lg:col-start-9" data-reveal>
            {about.paragraphs.map((p) => (
              <p key={p.slice(0, 24)} className="text-lg/relaxed text-muted">
                {p}
              </p>
            ))}
            <dl className="w-full divide-y divide-line border-y border-line">
              {about.highlights.map((h) => (
                <div key={h.k} className="grid grid-cols-[6.5rem_1fr] gap-4 py-3">
                  <dt className="text-caption font-medium uppercase text-muted">{h.k}</dt>
                  <dd className="text-[0.9375rem]">{h.v}</dd>
                </div>
              ))}
            </dl>
            <a className="btn btn-brand mt-2" href={profile.resume} download={profile.resumeFileName}>
              <Download className="size-4" aria-hidden="true" /> Download Resume
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
