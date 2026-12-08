import { Award, ArrowUpRight } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Reveal } from "@/components/ui/Reveal";
import { certifications } from "@/data/profile";

export function Certifications() {
  return <section id="certifications" className="bg-white py-24 text-black md:py-32"><div className="container-page">
    <SectionHeader index="06" eyebrow="Certifications" title="Credentials & continued learning" />
    <div className="grid gap-px border border-neutral-200 bg-neutral-200 sm:grid-cols-2 lg:grid-cols-3">{certifications.map((cert,i)=><Reveal key={cert.name} delay={i*.05}><article className="flex h-full items-start gap-4 bg-white p-6"><Award size={20} strokeWidth={1.5}/><div><h3 className="font-display text-xl font-semibold">{cert.name}</h3><p className="mt-1 text-sm text-neutral-600">{cert.issuer}</p>{cert.url&&<a href={cert.url} target="_blank" rel="noreferrer noopener" className="mt-3 inline-flex items-center gap-1 text-xs underline underline-offset-4">View credential <ArrowUpRight size={12}/></a>}</div></article></Reveal>)}</div>
  </div></section>;
}
