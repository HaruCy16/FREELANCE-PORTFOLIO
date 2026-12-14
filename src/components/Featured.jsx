import { useEffect, useRef } from "react";
import { FaArrowRight, FaArrowUpRightFromSquare, FaPlay } from "react-icons/fa6";
import { projects } from "../data/content.js";
import { BrowserFrame } from "./Projects.jsx";
import { btn, container, eyebrow, section, sectionLead } from "./ui.js";

const featured = projects.filter((p) => p.featured).sort((a, b) => a.featured - b.featured);
const videos = projects.filter((p) => p.category === "video");

// The timeline rail: on large screens it runs down the middle, on small screens down the left.
const railPos = "left-[0.6875rem] lg:left-1/2 lg:-translate-x-1/2";

// Fills the rail as the timeline scrolls past the middle of the screen.
function useRailProgress() {
  const ref = useRef(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.style.setProperty("--p", "1");
      return;
    }
    let frame = 0;
    const update = () => {
      frame = 0;
      const r = el.getBoundingClientRect();
      const p = (window.innerHeight * 0.6 - r.top) / r.height;
      el.style.setProperty("--p", String(Math.min(1, Math.max(0, p))));
    };
    const onScroll = () => frame || (frame = requestAnimationFrame(update));
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);
  return ref;
}

// A dot on the rail; lights up once its row has scrolled into view.
function Node({ color }) {
  return (
    <span
      aria-hidden="true"
      style={{ "--c": color }}
      className={`absolute top-2 z-[1] grid size-6 place-items-center rounded-full border border-line-strong bg-canvas transition-colors duration-500 lg:top-1/2 lg:-translate-y-1/2 ${railPos} in-[.is-visible]:border-[var(--c)]`}
    >
      <span className="size-2 scale-50 rounded-full bg-[var(--c)] opacity-0 transition duration-500 ease-out-expo in-[.is-visible]:scale-100 in-[.is-visible]:opacity-100" />
    </span>
  );
}

// One row: media on one side, text on the other. Odd rows swap sides on large screens
// (the DOM order stays media-then-text for screen readers).
function Row({ index, color, media, children }) {
  const flip = index % 2 === 1;
  return (
    <li
      data-reveal
      className="relative grid items-center gap-8 pl-12 lg:grid-cols-2 lg:gap-x-28 lg:pl-0"
    >
      <Node color={color} />
      <div className={`min-w-0 ${flip ? "lg:order-2" : ""}`}>{media}</div>
      <div className={`grid min-w-0 justify-items-start gap-4 ${flip ? "lg:order-1 lg:text-right lg:justify-items-end" : ""}`}>
        {children}
      </div>
    </li>
  );
}

// "Purpose" (why it exists) and "Solution" (what it does about it), with an accent bar
// on the side that faces the timeline.
function PurposeSolution({ purpose, solution, color, flip }) {
  const items = [
    ["Purpose", purpose],
    ["Solution", solution],
  ].filter(([, text]) => text);
  return (
    <dl
      style={{ "--c": color }}
      className={`grid max-w-[48ch] gap-3.5 border-[color-mix(in_oklab,var(--c)_60%,transparent)] py-1 ${
        flip ? "border-l-2 pl-4 lg:border-r-2 lg:border-l-0 lg:pr-4 lg:pl-0" : "border-l-2 pl-4"
      }`}
    >
      {items.map(([label, text]) => (
        <div key={label} className="grid gap-1">
          <dt className="text-[0.72rem] font-semibold tracking-[0.14em] text-[var(--c)] uppercase">{label}</dt>
          <dd className="text-[0.98rem] leading-relaxed text-ink/90">{text}</dd>
        </div>
      ))}
    </dl>
  );
}

// The project's own button plus a nudge for visitors who want something similar.
function Actions({ flip, children }) {
  return (
    <div className={`mt-2 flex flex-wrap items-center gap-x-5 gap-y-3 ${flip ? "lg:flex-row-reverse" : ""}`}>
      {children}
      <a href="#contact" className="group inline-flex min-h-11 items-center gap-2 text-[0.95rem] font-semibold text-muted transition-colors hover:text-ink">
        Want one like this? Let&apos;s talk
        <FaArrowRight aria-hidden="true" className="text-[0.8rem] transition-transform duration-300 ease-out-expo group-hover:translate-x-1" />
      </a>
    </div>
  );
}

function ProjectRow({ project, index }) {
  const number = String(index + 1).padStart(2, "0");
  return (
    <Row
      index={index}
      color={project.color}
      media={
        <a
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={-1}
          aria-hidden="true"
          style={{ "--c": project.color }}
          className="group relative block rounded-[22px] border border-line bg-[radial-gradient(110%_80%_at_50%_0%,color-mix(in_oklab,var(--c)_32%,transparent),transparent_70%)] p-[clamp(1rem,3vw,2rem)] transition-[border-color,box-shadow] duration-500 ease-out-expo hover:border-[color-mix(in_oklab,var(--c)_55%,transparent)] hover:shadow-[0_40px_90px_-45px_var(--c)]"
        >
          <span className="hero-grid pointer-events-none absolute inset-0 rounded-[inherit] opacity-50" />
          <BrowserFrame
            project={project}
            className="relative rounded-xl group-hover:-translate-y-1.5 group-hover:scale-[1.01]"
          />
        </a>
      }
    >
      <p className={`${eyebrow} flex items-center gap-3`} style={{ color: project.color }}>
        <span className="font-display tabular-nums">{number}</span>
        <span className="h-px w-8 bg-current opacity-50" aria-hidden="true" />
        Website
      </p>
      <h3 className="text-[clamp(1.6rem,3vw,2.25rem)] font-bold">{project.title}</h3>
      <p className="max-w-[48ch] text-[1.05rem] text-muted">{project.summary ?? project.description}</p>
      {(project.purpose || project.solution) && (
        <PurposeSolution purpose={project.purpose} solution={project.solution} color={project.color} flip={index % 2 === 1} />
      )}
      <Actions flip={index % 2 === 1}>
        <a href={project.url} target="_blank" rel="noopener noreferrer" className={`${btn.primary} min-h-11`}>
          {project.cta ?? "Visit live site"} <FaArrowUpRightFromSquare aria-hidden="true" />
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      </Actions>
    </Row>
  );
}

function VideoRow({ index }) {
  if (!videos.length) return null;
  return (
    <Row
      index={index}
      color="#22d3ee"
      media={
        <ul className="grid grid-cols-2 gap-3">
          {videos.map((v) => (
            <li key={v.url}>
              <a
                href={v.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative block aspect-video overflow-hidden rounded-xl border border-line"
              >
                <img src={v.image} alt={v.alt} loading="lazy" decoding="async" className="size-full object-cover transition-transform duration-500 ease-out-expo group-hover:scale-105" />
                <span aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-black/70 via-black/10 to-transparent" />
                <span aria-hidden="true" className="absolute top-1/2 left-1/2 grid size-10 -translate-1/2 place-items-center rounded-full bg-white/15 text-sm ring-1 ring-white/30 backdrop-blur-md transition duration-300 group-hover:scale-110 group-hover:bg-white/25">
                  <FaPlay className="ml-0.5" />
                </span>
                <span className="absolute bottom-2 left-3 text-xs font-semibold">
                  {v.title.split(" — ")[0]}
                  <span className="sr-only"> (opens in a new tab)</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      }
    >
      <p className={`${eyebrow} flex items-center gap-3`} style={{ color: "#22d3ee" }}>
        <span className="font-display tabular-nums">{String(index + 1).padStart(2, "0")}</span>
        <span className="h-px w-8 bg-current opacity-50" aria-hidden="true" />
        Video
      </p>
      <h3 className="text-[clamp(1.6rem,3vw,2.25rem)] font-bold">Video editing</h3>
      <p className="max-w-[44ch] text-[1.05rem] text-muted">Short-form for TikTok and Reels, long-form for YouTube.</p>
      <PurposeSolution
        color="#22d3ee"
        flip={index % 2 === 1}
        purpose="Raw footage doesn't hold attention, and people scroll past in seconds."
        solution="Tight cuts, captions, steady pacing and bold titles that keep viewers watching to the end."
      />
      <Actions flip={index % 2 === 1}>
        <a href={videos[0].url} target="_blank" rel="noopener noreferrer" className={`${btn.primary} min-h-11`}>
          Watch samples <FaArrowUpRightFromSquare aria-hidden="true" />
          <span className="sr-only">(opens in a new tab)</span>
        </a>
      </Actions>
    </Row>
  );
}

export default function Featured() {
  const railRef = useRailProgress();
  return (
    <section id="work" className={section}>
      <div className={container}>
        <header data-reveal className="mb-[clamp(3rem,7vw,5rem)] grid justify-items-start gap-3.5">
          <p className={eyebrow}>Featured work</p>
          <h2 className="text-[clamp(2.5rem,6vw,4rem)] font-bold">Highlights</h2>
          <p className={sectionLead}>A few projects I&apos;m proud of. The rest are on the projects page.</p>
        </header>

        <div ref={railRef} className="relative">
          {/* Rail: a faint track with a gradient that fills as you scroll */}
          <span aria-hidden="true" className={`absolute top-3 bottom-3 w-px bg-line ${railPos}`}>
            <span
              style={{ transform: "scaleY(var(--p, 0))" }}
              className="absolute inset-0 origin-top bg-linear-to-b from-accent-soft via-accent to-accent-2"
            />
          </span>
          <ol className="relative grid gap-[clamp(4rem,9vw,7rem)]">
          {featured.map((p, i) => (
            <ProjectRow key={p.url} project={p} index={i} />
          ))}
          <VideoRow index={featured.length} />
          </ol>
        </div>

        <div data-reveal className="mt-[clamp(3.5rem,7vw,5rem)] flex justify-center">
          <a href="/projects/" className={btn.primary}>
            See all projects <FaArrowRight aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
