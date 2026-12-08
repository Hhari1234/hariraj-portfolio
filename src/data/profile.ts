import type { NavLink, SkillCategory, ExperienceEntry, ProjectEntry, CertificationEntry, EducationEntry } from "@/types";

export const profile = {
  name: "Hariraj Kuragayala",
  initials: "HK",
  location: "Nizamabad, Telangana, India",
  email: "hariraj.kuragayala@gmail.com",
  phone: "+91 9603296028",
  linkedin: "https://www.linkedin.com/in/hariraj-k-63735b261/",
  github: "https://github.com/Hhari1234",
  graduationYear: "2026",
  primaryTitle: "DevOps Engineer",
  roles: ["DevOps Engineer", "Software Engineer", "CI/CD Enthusiast"],
  summary: "Aspiring DevOps Engineer with an Integrated M.Tech in Software Engineering and internship experience at Nokia. Interested in CI/CD automation, containerization, infrastructure automation, and reliable software delivery.",
  heroDescription: "Building reliable systems. Automating everything. Delivering at scale. Grounded in software engineering, practical DevOps workflows, backend development, and quality engineering.",
  resumeUrl: "/resume.pdf",
};

export const navLinks: NavLink[] = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Certifications", href: "#certifications" },
  { label: "Contact", href: "#contact" },
];

export const education: EducationEntry[] = [
  { degree: "Integrated M.Tech in Software Engineering", institution: "Vellore Institute of Technology, Vellore", duration: "2021 – 2026", detail: "CGPA: 7.88" },
  { degree: "Higher Secondary Education", institution: "Narayana Junior College, Madhapur, Hyderabad", duration: "2019 – 2021", detail: "Percentage: 92.8%" },
  { degree: "Secondary Education", institution: "Dr. KKR's Gowtham Concept School, Hyderabad", duration: "2018 – 2019", detail: "GPA: 9.0" },
];

export const aboutFocusAreas = [
  { id: "delivery", title: "Delivery automation", description: "CI workflows, build validation, image publishing, and repeatable release steps.", icon: "terminal" },
  { id: "containers", title: "Containers & platforms", description: "Docker-based workflows, Kubernetes manifests, Helm, and Linux environments.", icon: "server" },
  { id: "quality", title: "Engineering quality", description: "Unit and module testing, code quality analysis, JaCoCo coverage reporting, and defect investigation.", icon: "shield-check" },
  { id: "software", title: "Software engineering", description: "Java backend systems, REST APIs, TypeScript applications, and AI-assisted developer tools.", icon: "code" },
];

export const skillCategories: SkillCategory[] = [
  { id: "devops", label: "DevOps & CI/CD", icon: "shield-check", skills: ["Docker", "Kubernetes", "GitHub Actions", "Jenkins", "CI/CD", "Trivy", "Linux", "Shell Scripting"] },
  { id: "programming", label: "Programming", icon: "code", skills: ["Java", "Python", "C++", "C", "JavaScript", "TypeScript"] },
  { id: "backend", label: "Backend & frameworks", icon: "server", skills: ["Spring Boot", "FastAPI", "Node.js", "Express.js", "React.js", "MERN"] },
  { id: "databases", label: "Databases", icon: "database", skills: ["PostgreSQL", "MySQL", "MongoDB", "Aerospike", "ChromaDB"] },
  { id: "tools", label: "Tools & platforms", icon: "terminal", skills: ["Git", "Maven", "Gradle", "Terraform", "Helm", "SonarQube", "JaCoCo", "Prometheus", "Grafana"] },
];

export const coreConcepts: string[] = ["Data Structures & Algorithms", "Object-Oriented Programming", "DBMS", "Operating Systems", "Computer Networks", "Concurrency", "Debugging"];

export const experience: ExperienceEntry[] = [{
  company: "Nokia",
  role: "Software Engineering Intern",
  location: "Bangalore",
  duration: "Aug 2025 – Jun 30, 2026",
  bullets: [
    "Contributed to Nokia Cloud Signaling Director (CSD) engineering activities.",
    "Worked with Linux, Docker, Shell scripting, and Aerospike in development and test environments.",
    "Resolved SonarQube-reported code smells and improved maintainability across Java application modules.",
    "Executed unit and module tests, investigated failures, and supported test stability improvements.",
    "Integrated JaCoCo code coverage reporting into a Docker-based build and testing workflow.",
    "Worked with engineering teams on debugging, logging, security compliance, and software reliability.",
  ],
}];

export const featuredProject: ProjectEntry = {
  id: "codeforge-ai",
  name: "CodeForge AI",
  description: "An AI developer platform with project generation, repository analysis, code review, documentation, RAG chat, code explanation, and debugging capabilities.",
  tech: ["React", "TypeScript", "FastAPI", "SQLite", "ChromaDB", "OpenRouter", "JWT"],
  bullets: ["Project Generator", "Repository Analyzer", "Code Reviewer", "README Generator", "Repository Chat (RAG)", "Code Explainer", "Bug Debugger", "API Documentation Generator"],
  github: "https://github.com/Hhari1234/codeforge-ai",
  liveDemo: null,
  featured: true,
};

export const featuredProjectFeatures = ["Project Generator", "Repository Analyzer", "Code Reviewer", "README Generator", "Repository Chat (RAG)", "Code Explainer", "Bug Debugger", "API Documentation Generator"];
export const architectureStages = ["React + TypeScript", "FastAPI backend", "OpenRouter AI", "ChromaDB", "SQLite"];

export const projects: ProjectEntry[] = [
  { id: "java-devops-cicd", name: "Java DevOps CI/CD Pipeline", description: "Java 21 service pipeline with GitHub Actions, Maven builds, JUnit tests, JaCoCo coverage, Trivy scans, Docker build, and conditional Docker Hub publishing. Jenkins, Terraform, Ansible, Kubernetes/Helm, Prometheus, and Grafana are documented as separate labs with clear implementation boundaries.", tech: ["Java 21", "Maven", "GitHub Actions", "JUnit 5", "JaCoCo", "Docker", "Trivy", "PostgreSQL", "Jenkins", "Terraform", "Helm", "Prometheus", "Grafana"], github: "https://github.com/Hhari1234/devops-cicd-project" },
  { id: "wisecow", name: "AccuKnox Wisecow DevOps Assessment", description: "Dockerized Wisecow application and Kubernetes deployment with GitHub Actions build-and-publish workflow, immutable commit-SHA image tags, and deployment through a self-hosted runner.", tech: ["Docker", "Kubernetes", "GitHub Actions", "GHCR", "Bash", "Python", "NGINX Ingress"], github: "https://github.com/Hhari1234/accuknox-wisecow-devops" },
  { id: "logsentinel", name: "LogSentinel — Log Monitoring & Incident Detection", description: "Core Java log analysis application with CLI and browser dashboard. Parses log files, summarizes error and warning levels, ranks frequent errors, searches logs, detects repeated-error patterns as potential incidents, and exports TXT/CSV reports.", tech: ["Java 17", "Maven", "JUnit 5", "Java HttpServer", "HTML", "CSS", "JavaScript"], github: "https://github.com/Hhari1234/LogSentinel", liveDemo: "https://logsentinel-dsuub5o0x-builders-9c2f.vercel.app" },
  { id: "ai-code-reviewer", name: "AI Code Reviewer", description: "Locally hosted PR-Agent workflow integrated with Gemini through LiteLLM to analyze GitHub pull requests, post structured reviews, describe changes, suggest improvements, and answer questions about a pull request.", tech: ["Python 3.12", "PR-Agent", "LiteLLM", "Google Gemini", "GitHub REST API"], github: "https://github.com/Hhari1234/ai-code-reviewer" },
  { id: "house-hunt", name: "House Hunt", description: "MERN real-estate marketplace for browsing and filtering listings, saving favourites, requesting bookings, managing accounts, and administration.", tech: ["MongoDB", "Express.js", "React", "Node.js", "JWT", "GridFS"], github: "https://github.com/Hhari1234/househunt" },
];

export const certifications: CertificationEntry[] = [
  { name: "Azure AI Fundamentals", issuer: "Microsoft", url: null },
  { name: "MERN Stack Developer", issuer: "SmartBridge / MongoDB Smart Internz", url: null },
  { name: "Data Science", issuer: "VIT SCORE Department", url: null },
];

export const techBadges: string[] = ["Java", "Python", "TypeScript", "FastAPI", "Docker", "Kubernetes", "GitHub Actions"];
