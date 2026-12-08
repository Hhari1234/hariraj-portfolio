import { Suspense, lazy } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/sections/Hero";
import { Footer } from "@/components/layout/Footer";

const About = lazy(() => import("@/components/sections/About").then((m) => ({ default: m.About })));
const Skills = lazy(() => import("@/components/sections/Skills").then((m) => ({ default: m.Skills })));
const Experience = lazy(() => import("@/components/sections/Experience").then((m) => ({ default: m.Experience })));
const DevOpsProjects = lazy(() => import("@/components/sections/DevOpsProjects").then((m) => ({ default: m.DevOpsProjects })));
const Projects = lazy(() => import("@/components/sections/Projects").then((m) => ({ default: m.Projects })));
const Certifications = lazy(() => import("@/components/sections/Certifications").then((m) => ({ default: m.Certifications })));
const Contact = lazy(() => import("@/components/sections/Contact").then((m) => ({ default: m.Contact })));

function SectionFallback() {
  return <div className="flex items-center justify-center py-20" aria-label="Loading section">
    <span className="h-5 w-5 animate-spin rounded-full border border-white/20 border-t-white" />
  </div>;
}

export default function App() {
  return <>
    <Navbar />
    <main>
      <Hero />
      <Suspense fallback={<SectionFallback />}>
        <About />
        <Experience />
        <Skills />
        <DevOpsProjects />
        <Projects />
        <Certifications />
        <Contact />
      </Suspense>
    </main>
    <Footer />
  </>;
}
