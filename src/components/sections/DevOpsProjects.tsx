import { motion } from "framer-motion";
import { ArrowUpRight, BookOpen, GitBranch, ShieldCheck, Workflow } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";

const caseStudies = [
  {
    number: "01",
    title: "End-to-End DevOps CI/CD Platform",
    subtitle: "Java service · automated delivery workflow",
    summary: "A Java 21 service shaped into a repeatable delivery pipeline: every pull request is built, tested, and security-scanned; successful main-branch workflows can publish the container image.",
    workflow: ["GitHub Actions", "Maven build", "JUnit + JaCoCo", "Trivy scans", "Docker image", "Docker Hub"],
    stack: ["Java 21", "Maven", "GitHub Actions", "Jenkins", "Docker", "Trivy", "Terraform", "Ansible", "Kubernetes", "Helm", "Prometheus", "Grafana", "PostgreSQL"],
    impact: "Automated CI and conditional image publishing are implemented. Jenkins, Terraform, Kubernetes/Helm, Ansible, and monitoring are documented as separate hands-on labs; they are not represented as one production pipeline.",
    repo: "https://github.com/Hhari1234/devops-cicd-project",
    notes: "https://github.com/Hhari1234/devops-cicd-project/blob/main/COMPLETE_PROJECT_ARCHITECTURE.md",
    demo: "https://devops-cicd-project-eight.vercel.app",
    icon: Workflow,
    status: "CI automation verified · infrastructure labs",
  },
  {
    number: "02",
    title: "Wisecow on Kubernetes",
    subtitle: "AccuKnox DevOps trainee assessment",
    summary: "Containerized the Wisecow shell application and prepared a Kubernetes deployment with a GitHub Actions workflow that builds and publishes an immutable image before deploying it to a connected cluster.",
    workflow: ["GitHub Actions", "Docker build", "GHCR publish", "Self-hosted runner", "Kubernetes apply", "Rollout verification"],
    stack: ["Docker", "Kubernetes", "GitHub Actions", "GHCR", "Bash", "Python", "NGINX Ingress"],
    impact: "Deployment configuration includes two replicas, readiness and liveness probes, resource requests and limits, and a non-root container. The workflow run and deployment evidence are linked in the repository.",
    repo: "https://github.com/Hhari1234/accuknox-wisecow-devops",
    notes: "https://github.com/Hhari1234/accuknox-wisecow-devops/blob/main/README.md",
    demo: null,
    run: "https://github.com/Hhari1234/accuknox-wisecow-devops/actions/runs/47683152638",
    icon: GitBranch,
    status: "Assessment implementation · deployment workflow",
  },
];

function CaseStudy({ item }: { item: (typeof caseStudies)[number] }) {
  const Icon = item.icon;
  return (
    <motion.article initial={{ opacity: 0, y: 22 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.55 }} className="paper-card p-6 md:p-9">
      <div className="flex flex-wrap items-start justify-between gap-5 border-b border-line pb-6">
        <div><div className="font-mono text-[10px] uppercase tracking-[0.22em] text-signal">{item.number} / Case study</div><h3 className="mt-3 font-display text-3xl md:text-4xl font-medium tracking-tight text-text">{item.title}</h3><p className="mt-2 text-sm text-text-dim">{item.subtitle}</p></div>
        <div className="h-12 w-12 flex items-center justify-center border border-line text-signal"><Icon size={21} strokeWidth={1.5} /></div>
      </div>
      <p className="mt-6 max-w-4xl text-[15px] leading-relaxed text-text-dim">{item.summary}</p>
      <div className="mt-7"><div className="font-mono text-[10px] uppercase tracking-[0.2em] text-text-faint mb-3">Architecture / key workflow</div><div className="flex flex-wrap items-center gap-2">{item.workflow.map((stage,index)=><div key={stage} className="flex items-center gap-2"><span className="border border-line bg-white/50 px-3 py-2 font-mono text-[11px] text-text">{stage}</span>{index<item.workflow.length-1&&<span className="text-signal">→</span>}</div>)}</div></div>
      <div className="mt-7"><div className="font-mono text-[10px] uppercase tracking-[0.2em] text-text-faint mb-3">Technology</div><div className="flex flex-wrap gap-2">{item.stack.map(tag=><span key={tag} className="border border-line px-2.5 py-1 font-mono text-[10px] text-text-dim">{tag}</span>)}</div></div>
      <div className="mt-7 grid md:grid-cols-[auto_1fr] gap-3 border-t border-line pt-6"><div className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-signal"><ShieldCheck size={14}/>Delivery notes</div><p className="text-sm leading-relaxed text-text-dim">{item.impact}</p></div>
      <div className="mt-7 flex flex-wrap gap-x-6 gap-y-3 text-sm">
        <a href={item.repo} target="_blank" rel="noreferrer noopener" className="inline-flex items-center gap-2 font-medium text-text hover:text-signal transition-colors">GitHub <ArrowUpRight size={14}/></a>
        <a href={item.notes} target="_blank" rel="noreferrer noopener" className="inline-flex items-center gap-2 font-medium text-text hover:text-signal transition-colors"><BookOpen size={14}/>Architecture notes <ArrowUpRight size={14}/></a>
        {item.demo&&<a href={item.demo} target="_blank" rel="noreferrer noopener" className="inline-flex items-center gap-2 font-medium text-text hover:text-signal transition-colors">Live demo <ArrowUpRight size={14}/></a>}
        {item.run&&<a href={item.run} target="_blank" rel="noreferrer noopener" className="inline-flex items-center gap-2 font-medium text-text hover:text-signal transition-colors">Workflow run <ArrowUpRight size={14}/></a>}
      </div>
      <p className="mt-5 font-mono text-[10px] uppercase tracking-[0.14em] text-text-faint">{item.status}</p>
    </motion.article>
  );
}

export function DevOpsProjects() {
  return <section id="devops-projects" className="py-24 md:py-32 relative"><div className="container-page"><SectionHeader index="04" eyebrow="DevOps / Selected work" title="Systems built to ship with confidence" description="Practical delivery workflows, infrastructure experiments, and deployment case studies — with implementation boundaries stated clearly."/><div className="grid gap-6">{caseStudies.map(item=><CaseStudy key={item.number} item={item}/>)}</div></div></section>;
}