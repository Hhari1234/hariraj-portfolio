import { useState, type FormEvent } from "react";
import { ArrowUpRight, Mail, Phone, MapPin, Send, CheckCircle2, AlertCircle } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { profile } from "@/data/profile";

type Status = "idle" | "sending" | "sent" | "error";
const EMAILJS_SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID as string | undefined;
const EMAILJS_TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID as string | undefined;
const EMAILJS_PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY as string | undefined;
const isEmailJsConfigured = Boolean(EMAILJS_SERVICE_ID && EMAILJS_TEMPLATE_ID && EMAILJS_PUBLIC_KEY);

export function Contact() {
  const [status,setStatus] = useState<Status>("idle");
  const [name,setName] = useState("");
  const [email,setEmail] = useState("");
  const [message,setMessage] = useState("");

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    if (!isEmailJsConfigured) {
      const subject=encodeURIComponent(`Portfolio contact from ${name}`);
      const body=encodeURIComponent(`${message}\n\n— ${name} (${email})`);
      window.location.href=`mailto:${profile.email}?subject=${subject}&body=${body}`;
      setStatus("sent");
      return;
    }
    try {
      setStatus("sending");
      const emailjs=(await import("@emailjs/browser")).default;
      await emailjs.send(EMAILJS_SERVICE_ID as string,EMAILJS_TEMPLATE_ID as string,{from_name:name,from_email:email,message},{publicKey:EMAILJS_PUBLIC_KEY as string});
      setStatus("sent"); setName(""); setEmail(""); setMessage("");
    } catch { setStatus("error"); }
  }

  const contacts=[
    {label:"Email",value:profile.email,href:`mailto:${profile.email}`,icon:Mail},
    {label:"Phone",value:profile.phone,href:`tel:${profile.phone.replace(/\s+/g,"")}`,icon:Phone},
    {label:"Location",value:profile.location,href:null,icon:MapPin},
    {label:"GitHub",value:"github.com/Hhari1234",href:profile.github,icon:GithubIcon},
    {label:"LinkedIn",value:"linkedin.com/in/hariraj-k-63735b261",href:profile.linkedin,icon:LinkedinIcon},
  ];
  return <section id="contact" className="bg-white py-24 text-black md:py-32">
    <div className="container-page">
      <SectionHeader index="07" eyebrow="Contact" title="Let’s build something dependable." description="For engineering roles, collaboration, or a conversation about delivery systems."/>
      <div className="grid gap-12 lg:grid-cols-[.85fr_1.15fr]">
        <div className="space-y-2">{contacts.map(({label,value,href,icon:Icon})=><div key={label} className="border-b border-neutral-200 py-4">
          {href?<a href={href} target={href.startsWith("http")?"_blank":undefined} rel={href.startsWith("http")?"noreferrer noopener":undefined} className="group flex items-center justify-between gap-4"><span><span className="block font-mono text-[10px] uppercase tracking-[.18em] text-neutral-500">{label}</span><span className="mt-1 block break-all text-sm text-black">{value}</span></span><ArrowUpRight size={16} className="shrink-0 transition-transform group-hover:-translate-y-1 group-hover:translate-x-1"/></a>:<div className="flex items-center gap-4"><Icon size={17}/><span><span className="block font-mono text-[10px] uppercase tracking-[.18em] text-neutral-500">{label}</span><span className="mt-1 block text-sm">{value}</span></span></div>}
        </div>)}</div>
        <form onSubmit={handleSubmit} className="border border-neutral-200 bg-neutral-50 p-6 sm:p-8" noValidate>
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="font-mono text-[10px] uppercase tracking-[.16em] text-neutral-600">Name<input id="name" name="name" required autoComplete="name" value={name} onChange={e=>setName(e.target.value)} placeholder="Your name" className="mt-2 min-h-12 w-full border border-neutral-300 bg-white px-4 font-body text-sm text-black outline-none placeholder:text-neutral-400 focus:border-black"/></label>
            <label className="font-mono text-[10px] uppercase tracking-[.16em] text-neutral-600">Email<input id="email" name="email" type="email" required autoComplete="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com" className="mt-2 min-h-12 w-full border border-neutral-300 bg-white px-4 font-body text-sm text-black outline-none placeholder:text-neutral-400 focus:border-black"/></label>
            <label className="sm:col-span-2 font-mono text-[10px] uppercase tracking-[.16em] text-neutral-600">Message<textarea id="message" name="message" required rows={5} value={message} onChange={e=>setMessage(e.target.value)} placeholder="What would you like to discuss?" className="mt-2 w-full resize-y border border-neutral-300 bg-white px-4 py-3 font-body text-sm text-black outline-none placeholder:text-neutral-400 focus:border-black"/></label>
          </div>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <button type="submit" disabled={status==="sending"} className="inline-flex min-h-12 items-center gap-3 bg-black px-6 font-mono text-[10px] uppercase tracking-[.16em] text-white transition-colors hover:bg-neutral-700 disabled:opacity-60"><Send size={14}/>{status==="sending"?"Sending":"Send message"}</button>
            {status==="sent"&&<span role="status" className="inline-flex items-center gap-2 text-xs text-neutral-600"><CheckCircle2 size={14}/>{isEmailJsConfigured?"Message sent.":"Opening your email client…"}</span>}
            {status==="error"&&<span role="alert" className="inline-flex items-center gap-2 text-xs text-neutral-700"><AlertCircle size={14}/>Could not send. Email me directly instead.</span>}
          </div>
          {!isEmailJsConfigured&&<p className="mt-4 text-xs leading-5 text-neutral-500">The form opens your email client. Direct sending can be enabled with the existing EmailJS environment variables.</p>}
        </form>
      </div>
    </div>
  </section>;
}
