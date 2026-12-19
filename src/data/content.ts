// Every fact on the site comes from this file. Sources: the resume (public/Hariraj_Kuragayala_Resume.pdf),
// the README and source code of each GitHub repository, and details supplied by Hariraj. Nothing is invented.

export const profile = {
  name: "Hariraj Kuragayala",
  firstName: "Hariraj",
  lastName: "Kuragayala",
  title: "Software Engineer | Backend Developer | Full Stack Developer | DevOps Engineer",
  roles: ["Software Engineer", "Backend Developer", "Full Stack Developer", "DevOps Engineer"],
  intro:
    "Software Engineering graduate from VIT Vellore with hands-on experience in Java engineering, backend development, full-stack applications, DevOps automation and AI-powered developer tools. Previously worked as a Software Engineering Intern at Nokia, contributing to software quality improvements, testing and engineering activities.",
  status: "Software Engineering graduate (2026) · open to full-time roles",
  location: "India",
  email: "hariraj.kuragayala@gmail.com",
  github: "https://github.com/Hhari1234",
  githubHandle: "Hhari1234",
  linkedin: "https://www.linkedin.com/in/hariraj-k-63735b261/",
  linkedinHandle: "hariraj-k-63735b261",
  resume: "/Hariraj_Kuragayala_Resume.pdf",
  resumeFileName: "Hariraj_Kuragayala_Resume.pdf",
  site: "https://hariraj-portfolio-1.vercel.app/",
};

export const nav = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

export const about = {
  lead: "I build dependable backend services and full-stack applications, and I care about the quality work around them: tests, automation and clean delivery pipelines.",
  paragraphs: [
    "I completed a five-year Integrated M.Tech in Software Engineering at VIT Vellore in 2026, and spent eleven months as a Software Engineering Intern at Nokia in Bangalore, working on code quality, unit and module testing, and build automation for a Java product.",
    "Outside the internship I build complete projects end to end: Spring Boot and FastAPI backends with REST APIs, React frontends, SQL and NoSQL databases, CI/CD pipelines with Docker and GitHub Actions, and developer tools powered by LLMs and retrieval (RAG).",
  ],
  highlights: [
    { k: "Education", v: "Integrated M.Tech, Software Engineering — VIT Vellore, 2026 (CGPA 7.88)" },
    { k: "Internship", v: "Software Engineering Intern — Nokia, Bangalore (Aug 2025 – Jun 2026)" },
    { k: "Focus", v: "Java & Python backends · REST APIs · React · databases · testing · CI/CD · AI tools" },
  ],
};

export const experience = {
  company: "Nokia",
  role: "Software Engineering Intern",
  type: "Internship",
  location: "Bangalore, India",
  period: "Aug 2025 – Jun 30, 2026",
  duration: "≈ 11 months",
  product: "Nokia Cloud Signaling Director (CSD)",
  metrics: [
    { value: "7,660 → 6,859", label: "SonarQube code smells" },
    { value: "~67% → 96–98%", label: "UTMT test pass rate" },
    { value: "JaCoCo", label: "coverage raised with new tests" },
  ],
  bullets: [
    "Resolved SonarQube code-quality issues in Java backend applications, bringing code smells down from 7,660 to 6,859, and validated every fix through automated builds and tests.",
    "Ran Unit and Module Tests (UTMT) and performed root-cause analysis on failing tests, logs and application or environment issues, helping raise the UTMT pass rate from about 67% to 96–98%.",
    "Integrated JaCoCo coverage into Docker-based build and CI/CD workflows, automating report generation and validation, and improved coverage with additional unit tests.",
    "Used Java, Gradle, Docker, Linux and Shell scripting to troubleshoot test, build, runtime and environment issues.",
    "Wrote Python scripts to automate repetitive build, testing and log-analysis tasks, and Shell scripts for environment setup, test runs and diagnostics.",
  ],
  tools: ["Java", "JUnit", "SonarQube", "JaCoCo", "UTMT", "Gradle", "Docker", "Linux", "Shell", "Python", "Debugging", "Test automation"],
};

export type Project = {
  id: string;
  name: string;
  kind: string;
  summary: string;
  features: string[];
  stack: string[];
  repo: string;
  demo?: { url: string; label: string };
  note?: string;
};

const gh = (r: string) => `https://github.com/Hhari1234/${r}`;

// Featured order requested: CodeForge AI, Queue Management System, Java DevOps CI/CD Pipeline, LogSentinel, House Hunt.
export const featured: Project[] = [
  {
    id: "codeforge-ai",
    name: "CodeForge AI",
    kind: "AI developer platform",
    summary:
      "A full-stack platform that puts several AI developer tools behind one dashboard. A FastAPI backend (routes → services → AI modules) handles every model call, so the React frontend never talks to the model directly; repository chat uses retrieval-augmented generation over ChromaDB.",
    features: ["README Generator", "Code Explainer", "Repository Analyzer", "Repository Chat (RAG)", "Code Reviewer", "Bug Debugger"],
    stack: ["Python", "FastAPI", "SQLAlchemy", "React", "TypeScript", "Vite", "Tailwind CSS", "SQLite", "PostgreSQL", "ChromaDB", "JWT"],
    repo: gh("codeforge-ai"),
  },
  {
    id: "queue-management-system",
    name: "Queue Management System",
    kind: "Backend & full stack",
    summary:
      "A queue and token system for service counters. A layered Spring Boot backend (controller, service, repository, security) exposes REST APIs secured with Spring Security and JWT; a React dashboard runs live queues and shows analytics from real database records.",
    features: ["JWT + BCrypt manager login", "Multiple queues, unique token numbers", "Call next, move, cancel, complete", "History with search, filter, pagination", "Analytics dashboard"],
    stack: ["Java 21", "Spring Boot", "Spring Security", "JWT", "Spring Data JPA", "React", "Vite", "Tailwind CSS", "MySQL / H2"],
    repo: gh("queue-management-system"),
  },
  {
    id: "devops-cicd-project",
    name: "Java DevOps CI/CD Pipeline",
    kind: "DevOps & CI/CD",
    summary:
      "A Java 21 service shipped by a GitHub Actions pipeline: Maven build, JUnit 5 tests, JaCoCo coverage, Trivy source/config/secret and image scans, then a multi-stage non-root Docker image published to Docker Hub. Jenkins, Terraform, Ansible, Kubernetes (Kind + Helm), Prometheus and Grafana are set up as separate hands-on labs.",
    features: ["Automated build → test → scan → publish", "Multi-stage, non-root Dockerfile", "Secrets via GitHub Secrets", "Jenkins pipeline + Docker Compose with PostgreSQL", "Infrastructure & monitoring labs"],
    stack: ["Java 21", "Maven", "GitHub Actions", "Jenkins", "Docker", "Kubernetes", "JUnit 5", "JaCoCo", "Trivy", "Terraform", "Ansible", "Prometheus", "Grafana", "PostgreSQL"],
    repo: gh("devops-cicd-project"),
    demo: { url: "https://devops-cicd-project-eight.vercel.app", label: "Live service" },
  },
  {
    id: "logsentinel",
    name: "LogSentinel",
    kind: "Log monitoring & incident detection",
    summary:
      "A Core Java 17 log analyzer with no external runtime dependencies. It parses log files, ranks the most frequent errors, flags incidents when similar errors repeat inside a time window, and produces text and CSV reports — from a CLI or a browser dashboard. Optional multithreaded mode with ExecutorService.",
    features: ["Log monitoring & parsing", "Incident detection", "Error frequency analysis", "Search & filter by keyword, level, service, date", "CLI + browser dashboard", "TXT / CSV reports"],
    stack: ["Java 17", "Maven", "JUnit 5", "JavaScript", "Docker"],
    repo: gh("LogSentinel"),
    demo: { url: "https://logsentinel-three.vercel.app", label: "Live dashboard" },
    note: "104 JUnit tests passing",
  },
  {
    id: "househunt",
    name: "House Hunt",
    kind: "MERN full stack",
    summary:
      "A rental-property marketplace built on the MERN stack. An Express REST API covers listings, search and filters, favourites, booking requests and an admin area, with JWT sessions, bcrypt-hashed passwords, role-based admin routes and image uploads stored in MongoDB.",
    features: ["REST APIs for listings, search, favourites, bookings", "JWT auth, bcrypt, role-based admin", "Image upload (multer + GridFS)", "Redux Toolkit frontend", "Jest + Supertest API tests"],
    stack: ["MongoDB", "Express.js", "React", "Node.js", "Redux Toolkit", "JWT", "Jest"],
    repo: gh("househunt"),
    demo: { url: "https://househunt-jqh9.onrender.com/", label: "Live demo" },
  },
];

export const gallery: Project[] = [
  {
    id: "ai-code-reviewer",
    name: "AI Code Reviewer",
    kind: "AI developer tool",
    summary:
      "A locally hosted AI review agent for GitHub pull requests, built on the open-source PR-Agent and routed through LiteLLM to Google Gemini. It posts structured reviews, writes PR titles and descriptions, and suggests inline code improvements.",
    features: ["AI pull-request review", "PR descriptions", "Inline code suggestions", "Ask questions about a PR"],
    stack: ["Python", "PR-Agent", "LiteLLM", "Google Gemini", "GitHub REST API"],
    repo: gh("ai-code-reviewer"),
  },
  {
    id: "weather-app",
    name: "Weather Forecasting Application",
    kind: "Java & Spring Boot",
    summary:
      "One Spring Boot application: Thymeleaf renders the dashboard and Spring MVC serves a JSON REST API backed by the OpenWeather API, with Caffeine caching and error handling. Hourly and daily forecasts, Chart.js charts, city autocomplete and geolocation.",
    features: ["REST endpoints over OpenWeather", "Caffeine response caching", "Chart.js forecast charts", "Autocomplete & geolocation"],
    stack: ["Java", "Spring Boot", "Spring MVC", "Thymeleaf", "JavaScript", "Chart.js", "Maven", "JUnit 5", "Mockito", "OpenWeather API", "Caffeine"],
    repo: gh("Weather-app"),
    demo: { url: "https://weather-app-82sb.onrender.com/", label: "Live demo" },
  },
  {
    id: "wastescan",
    name: "WasteScan",
    kind: "Computer vision & hardware",
    summary:
      "A smart dustbin that classifies waste from a camera feed with a Keras model (OpenCV) and sends the chosen bin over serial to an Arduino, which drives three servo-controlled bins: hazardous, food and recyclable.",
    features: ["Image classification", "Three-way waste categorisation", "Automated sorting with servos", "Python ↔ Arduino serial link"],
    stack: ["Python", "OpenCV", "Keras", "Arduino", "C/C++", "Computer Vision"],
    repo: gh("smartdustbin"),
  },
  {
    id: "autotest-pro",
    name: "AutoTest Pro",
    kind: "QA automation",
    summary:
      "A UI test-automation framework for a demo e-commerce site, using the Page Object Model with Selenium WebDriver and TestNG. Failed tests capture screenshots, ExtentReports builds HTML reports, GitHub Actions runs the suite, and a React + TypeScript dashboard shows the real results.",
    features: ["Page Object Model", "Browser automation", "Screenshots on failure", "Automated reporting", "CI workflow"],
    stack: ["Java", "Selenium WebDriver", "TestNG", "Maven", "ExtentReports", "React", "TypeScript"],
    repo: gh("AutoTest-Pro"),
    demo: { url: "https://auto-test-pro.vercel.app", label: "Results dashboard" },
  },
];

export const skills = [
  { name: "Programming", items: ["Java", "Python", "C", "C++", "JavaScript", "TypeScript", "SQL"] },
  { name: "Backend", items: ["Spring Boot", "Node.js", "Express.js", "FastAPI", "REST APIs"] },
  { name: "Frontend", items: ["React.js", "HTML", "CSS", "Tailwind CSS", "MERN"] },
  { name: "Databases", items: ["MySQL", "PostgreSQL", "MongoDB", "Aerospike", "ChromaDB"] },
  { name: "Testing", items: ["JUnit 5", "Mockito", "TestNG", "Selenium", "Playwright", "PyTest", "Postman"] },
  { name: "DevOps & Tools", items: ["Docker", "Git", "GitHub", "Maven", "Gradle", "Jenkins", "GitHub Actions", "CI/CD", "SonarQube", "JaCoCo", "Trivy", "Linux", "Shell"] },
  { name: "AI", items: ["RAG", "Vector Search", "ChromaDB", "LLM Integrations", "AI-powered Developer Tools"] },
  { name: "Core CS", items: ["OOP", "Data Structures & Algorithms", "DBMS", "Computer Networks"] },
];

export const education = [
  {
    degree: "Integrated M.Tech in Software Engineering (5-year)",
    school: "Vellore Institute of Technology (VIT), Vellore",
    period: "2021 – 2026",
    detail: "CGPA 7.88 · Graduated 2026",
  },
  { degree: "Higher Secondary", school: "Narayana Junior College, Madhapur, Hyderabad", period: "2019 – 2021", detail: "92.8%" },
  { degree: "Secondary", school: "Dr. KKR's Gowtham Concept School, Hyderabad", period: "2018 – 2019", detail: "GPA 9.0" },
];

export const certifications = [
  { name: "Agentic AI Certified Foundations Associate", issuer: "Oracle University", url: "https://drive.google.com/file/d/1re0f2pX5F3McsKSxzBeiXgFXO6dYpi_w/view" },
  { name: "Microsoft Certified: Azure AI Fundamentals", issuer: "Microsoft", url: "https://drive.google.com/file/d/1BxqxMV5yEyyspM6OxpUXoFsRQopC_wDU/view" },
  { name: "Full Stack Developer (MERN Stack)", issuer: "SmartBridge / MongoDB Smart Internz", url: "https://drive.google.com/file/d/1HFWc7Y7CugeETDrByot6o-62wl0OeeIY/view" },
  { name: "Data Science", issuer: "VIT SCORE Department", url: "https://drive.google.com/file/d/1s8aXfhNNh_eBb-feca4_PQcwrpAm7DJm/view" },
];
