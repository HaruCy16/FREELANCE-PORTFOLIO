import { FaArrowRight } from "react-icons/fa6";
import Nav from "./components/Nav.jsx";
import Projects from "./components/Projects.jsx";
import Footer from "./components/Footer.jsx";
import useReveal from "./hooks/useReveal.js";
import { btn, card, container } from "./components/ui.js";

export default function ProjectsPage() {
  useReveal();
  return (
    <>
      <a
        href="#all-projects"
        className="fixed top-3 left-3 z-[200] -translate-y-[200%] rounded-[10px] bg-ink px-4 py-2.5 font-semibold text-canvas focus:translate-y-0"
      >
        Skip to content
      </a>
      <Nav page="projects" />
      <main className="relative isolate overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-40 left-1/2 -z-10 h-[420px] w-[820px] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(59_130_246/0.3),rgb(139_92_246/0.12),transparent)] blur-[50px]"
        />
        <Projects />
        <section className="pb-[clamp(5rem,10vw,8rem)]">
          <div
            data-reveal
            className={`${container} ${card} flex flex-col items-start justify-between gap-6 p-[clamp(1.75rem,4vw,2.75rem)] md:flex-row md:items-center`}
          >
            <div className="grid gap-2">
              <h2 className="text-[clamp(1.6rem,3vw,2.25rem)] font-bold">Have a project in mind?</h2>
              <p className="text-muted">Tell me about it and I&apos;ll get back to you.</p>
            </div>
            <a href="/#contact" className={btn.primary}>
              Let&apos;s work together <FaArrowRight aria-hidden="true" />
            </a>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
