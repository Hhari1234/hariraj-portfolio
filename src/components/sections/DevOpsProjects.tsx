import { motion } from "framer-motion";
import { ArrowUpRight, BookOpen, GitBranch, ShieldCheck, Workflow } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";

const caseStudies = [
  {
    number: "01",
    title: "Java DevOps CI/CD Pipeline",
    subtitle: "Java 21 · automated delivery workflow",
    summary: "A Java 21 service pipeline that automates pull-request validation through Maven builds, JUnit tests, JaCoCo coverage, and Trivy scanning. Successful main-branch workflows publish a container image.",
    workflow: ["GitHub Actions", "Maven build", "JUnit + JaCoCo", "Trivy scans", "Docker image", "Docker Hub"],
    stack: ["Java 21", "Maven", "GitHub Actions", "JUnit 5", "JaCoCo", "Docker", "Trivy", "PostgreSQL", "Jenkins", "Terraform", "Helm", "Prometheus", "Grafana"],
    impact: "Automated CI and conditional image publishing are implemented. Jenkins, Terraform, Kubernetes/Helm, and monitoring are documented as separate hands-on labs, not one production pipeline.",
    repo: "https://github.com/Hhari1234/devops-cicd-project",
    notes: "https://github.com/Hhari1234/devops-cicd-project",
    demo: null,
    icon: Workflow,
    status: "Implementation and lab boundaries stated",
  },
  {
    number: "02",
    title: "Wisecow on Kubernetes",
    subtitle: "AccuKnox DevOps trainee assessment",
    summary: "Containerization and Kubernetes deployment work for the Wisecow shell application, including Kubernetes manifests and a GitHub Actions image-build and deployment workflow.",
    workflow: ["GitHub Actions", "Docker build", "GHCR publish", "Kubernetes apply", "Rollout verification"],
    stack: ["Docker", "Kubernetes", "GitHub Actions", "GHCR", "Bash", "NGINX Ingress"],
    impact: "The project documentation describes a two-replica deployment, readiness and liveness probes, resource requests and limits, and a non-root container.",
    repo: "https://github.com/Hhari1234/accuknox-wisecow-devops",
    notes: "https://github.com/Hhari1234/accuknox-wisecow-devops",
    demo: null,
    icon: GitBranch,
    status: "Assessment implementation",
  },
];

function CaseStudy({ item }: { item: (typeof caseStudies)[number] }) {
  const Icon = item.icon;
  return <motion.article initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.45 }} className="border border-line bg-surface p-6 sm:p-8 lg:p-10">
    <div className="flex flex-wrap items-start justify-between gap-4 border-b border-line pb-6">
      <div><p className="font-mono text-[10px] uppercase tracking-[0.22em] text-text-faint">{item.number} / DevOps case study</p><h3 className="mt-3 font-display text-3xl font-semibold tracking-tight text-white sm:text-4xl">{item.title}</h3><p className="mt-2 text-sm text-text-dim">{item.subtitle}</p></div>
      <div className="flex h-12 w-12 items-center justify-center border border-line text-white"><Icon size={21} strokeWidth={1.4}/></div>
    </div>
    <p className="mt-6 max-w-4xl text-sm leading-7 text-text-dim sm:text-base">{item.summary}</p>
    <div className="mt-8"><p className="mb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-text-faint">Architecture / key workflow</p><div className="flex flex-wrap items-center gap-2">{item.workflow.map((stage,index)=><div key={stage} className="flex items-center gap-2"><span className="border border-line-strong bg-black px-3 py-2 font-mono text-[10px] text-text">{stage}</span>{index<item.workflow.length-1&&<span className="text-text-faint">→</span>}</div>)}</div></div>
    <div className="mt-7"><p className="mb-3 font-mono text-[10px] uppercase tracking-[0.2em] text-text-faint">Technology</p><div className="flex flex-wrap gap-2">{item.stack.map(tag=><span key={tag} className="border border-line px-2.5 py-1 font-mono text-[10px] text-text-faint">{tag}</span>)}</div></div>
    <div className="mt-8 grid gap-3 border-t border-line pt-6 sm:grid-cols-[auto_1fr]"><div className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-white"><ShieldCheck size={14}/> Delivery notes</div><p className="text-sm leading-7 text-text-dim">{item.impact}</p></div>
    <div className="mt-7 flex flex-wrap gap-x-6 gap-y-3 font-mono text-[10px] uppercase tracking-[0.16em]">
      <a href={item.repo} target="_blank" rel="noreferrer noopener" className="inline-flex items-center gap-2 text-white hover:text-text-dim">GitHub <ArrowUpRight size={13}/></a>
      <a href={item.notes} target="_blank" rel="noreferrer noopener" className="inline-flex items-center gap-2 text-white hover:text-text-dim"><BookOpen size={13}/> Project notes <ArrowUpRight size={13}/></a>
      {item.demo && <a href={item.demo} target="_blank" rel="noreferrer noopener" className="inline-flex items-center gap-2 text-white hover:text-text-dim">Live demo <ArrowUpRight size={13}/></a>}
    </div>
    <p className="mt-5 font-mono text-[9px] uppercase tracking-[0.16em] text-text-faint">{item.status}</p>
  </motion.article>;
}

export function DevOpsProjects() {
  return <section id="devops-projects" className="bg-black py-24 text-white md:py-32"><div className="container-page"><SectionHeader index="05" eyebrow="DevOps / engineering case studies" title="Systems designed to ship with confidence" description="The implementation, workflow, and scope of each project are presented separately so the engineering story stays precise."/><div className="grid gap-5">{caseStudies.map((item)=><CaseStudy key={item.number} item={item}/>)}</div></div></section>;
}
