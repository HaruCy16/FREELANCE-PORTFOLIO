import { useState } from "react";
import { FaArrowRight, FaPlay } from "react-icons/fa6";
import { projects } from "../data/content.js";
import { card, container, eyebrow, section, sectionLead } from "./ui.js";

const filters = [
  { id: "all", label: "All" },
  { id: "web", label: "Websites" },
  { id: "video", label: "Videos" },
];

const categoryLabel = { web: "Web Development", video: "Video Editing" };

// Bento sizes apply on large screens only; smaller screens use an even grid.
const sizeClass = { wide: "lg:col-span-2", tall: "lg:row-span-2" };

const hostOf = (url) => {
  try {
    return new URL(url).hostname;
  } catch {
    return url;
  }
};

// Moves a soft light under the cursor (the ::before layer reads --mx / --my).
function trackSpotlight(e) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
}

/* ---------- Device frames ---------- */

// Default placement is for project cards; pass className to place it elsewhere.
export function BrowserFrame({ project, className = "absolute inset-x-[8%] top-14 rounded-t-xl group-hover:-translate-y-2" }) {
  return (
    <div className={`${className} overflow-hidden border border-white/10 bg-[#15151a] shadow-[0_30px_60px_-20px_rgb(0_0_0/0.9)] transition-transform duration-500 ease-out-expo`}>
      <div className="flex items-center gap-1.5 border-b border-white/10 px-3 py-2" aria-hidden="true">
        <span className="size-2.5 rounded-full bg-[#ff5f57]" />
        <span className="size-2.5 rounded-full bg-[#febc2e]" />
        <span className="size-2.5 rounded-full bg-[#28c840]" />
        <span className="ml-2 min-w-0 truncate rounded-md bg-white/5 px-2.5 py-0.5 text-[0.7rem] text-muted">
          {hostOf(project.url)}
        </span>
      </div>
      <img
        src={project.image}
        alt={project.alt}
        loading="lazy"
        decoding="async"
        style={project.crop ? { objectPosition: project.crop } : undefined}
        className="aspect-[16/10] w-full object-cover object-top"
      />
    </div>
  );
}

function PhoneFrame({ project }) {
  // In a tall card the phone is centred and sized from the card's height; otherwise it
  // peeks up from the bottom like the browser frames.
  const tall = project.size === "tall";
  return (
    <div
      className={[
        "absolute left-1/2 aspect-[9/19] -translate-x-1/2 rounded-[2.2rem] border-[7px] border-[#1d1d23] bg-black shadow-[0_30px_60px_-20px_rgb(0_0_0/0.9)] ring-1 ring-white/10 transition-transform duration-500 ease-out-expo group-hover:scale-[1.03]",
        "top-14 w-[min(46%,230px)]",
        tall ? "lg:top-1/2 lg:h-[84%] lg:w-auto lg:-translate-y-[46%]" : "",
      ].join(" ")}
    >
      <span aria-hidden="true" className="absolute top-2 left-1/2 z-10 h-4 w-14 -translate-x-1/2 rounded-full bg-black" />
      <img
        src={project.image}
        alt={project.alt}
        loading="lazy"
        decoding="async"
        style={project.crop ? { objectPosition: project.crop } : undefined}
        className="size-full rounded-[1.7rem] object-cover"
      />
    </div>
  );
}

function VideoFrame({ project }) {
  return (
    <div className="absolute top-1/2 left-1/2 aspect-video h-[calc(100%-5rem)] max-w-[88%] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-xl border border-white/10 shadow-[0_30px_60px_-20px_rgb(0_0_0/0.9)] transition-transform duration-500 ease-out-expo group-hover:scale-[1.03]">
      <img src={project.image} alt={project.alt} loading="lazy" decoding="async" className="size-full object-cover" />
      <div aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-black/55 via-black/5 to-transparent" />
      <span aria-hidden="true" className="absolute inset-0 grid place-items-center">
        <span className="grid size-14 place-items-center rounded-full bg-white/15 text-lg ring-1 ring-white/30 backdrop-blur-md transition duration-300 ease-out-expo group-hover:scale-110 group-hover:bg-white/25">
          <FaPlay className="ml-0.5" />
        </span>
      </span>
    </div>
  );
}

const frames = { browser: BrowserFrame, phone: PhoneFrame, video: VideoFrame };

/* ---------- Card ---------- */

function ProjectCard({ project, index }) {
  const Frame = frames[project.frame] ?? BrowserFrame;
  const isVideo = project.category === "video";
  const number = String(index + 1).padStart(2, "0");

  return (
    <li
      style={{ "--i": index, "--c": project.color }}
      onPointerMove={trackSpotlight}
      className={[
        card,
        sizeClass[project.size] ?? "",
        "project group flex animate-card-in flex-col overflow-hidden [animation-delay:calc(var(--i)*70ms)]",
        "transition-[transform,border-color,box-shadow] duration-300 ease-out-expo hover:-translate-y-1.5 hover:border-[color-mix(in_oklab,var(--c)_55%,transparent)] hover:shadow-[0_30px_80px_-40px_var(--c)]",
        // Cursor spotlight tinted with the project colour
        "before:pointer-events-none before:absolute before:inset-0 before:z-10 before:rounded-[inherit] before:bg-[radial-gradient(420px_circle_at_var(--mx,50%)_var(--my,0%),color-mix(in_oklab,var(--c)_16%,transparent),transparent_60%)] before:opacity-0 before:transition-opacity before:duration-300 hover:before:opacity-100",
      ].join(" ")}
    >
      <a href={project.url} target="_blank" rel="noopener noreferrer" className="flex h-full flex-col">
        {/* Media: coloured glow + faint grid + device frame */}
        <div
          className={[
            "relative h-64 overflow-hidden border-b border-line sm:h-72",
            "bg-[radial-gradient(120%_90%_at_50%_0%,color-mix(in_oklab,var(--c)_30%,transparent),transparent_70%)]",
            project.size === "tall" ? "lg:h-auto lg:min-h-72 lg:flex-1" : "",
            project.frame !== "video"
              ? "after:pointer-events-none after:absolute after:inset-x-0 after:bottom-0 after:h-14 after:bg-linear-to-t after:from-surface after:to-transparent"
              : "",
          ].join(" ")}
        >
          <div aria-hidden="true" className="hero-grid absolute inset-0 opacity-60" />
          <span className="absolute top-4 left-4 z-[1] rounded-full border border-white/10 bg-black/40 px-3 py-1 text-xs font-medium text-ink/90 backdrop-blur-md">
            {categoryLabel[project.category]}
          </span>
          <Frame project={project} />
        </div>

        {/* Text */}
        <div className="flex gap-4 p-6">
          <span aria-hidden="true" className="pt-1 font-display text-sm font-semibold text-muted tabular-nums">
            {number}
          </span>
          <div className="grid flex-1 gap-2">
            <h3 className="text-[1.2rem] font-semibold">{project.title}</h3>
            <p className="text-[0.95rem] text-muted">{project.description}</p>
            <span className="mt-1 inline-flex items-center gap-2 text-sm font-semibold">
              {isVideo ? "Watch samples" : "Live site"}
              <FaArrowRight
                aria-hidden="true"
                className="text-[0.8rem] text-[var(--c)] transition-transform duration-300 ease-out-expo group-hover:translate-x-1"
              />
              <span className="sr-only">(opens in a new tab)</span>
            </span>
          </div>
        </div>
      </a>
    </li>
  );
}

/* ---------- Section ---------- */

export default function Projects() {
  const [filter, setFilter] = useState("all");
  const shown = filter === "all" ? projects : projects.filter((p) => p.category === filter);

  return (
    <section id="all-projects" className={`${section} pt-[clamp(8rem,14vw,10rem)]`}>
      <div className={container}>
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <header data-reveal className="grid justify-items-start gap-3.5">
            <p className={eyebrow}>All work</p>
            <h1 className="flex items-start gap-3 text-[clamp(2.75rem,7vw,4.75rem)] font-bold">
              Projects
              <span className="mt-2 rounded-full border border-line px-2.5 py-0.5 font-sans text-sm font-semibold tracking-normal text-muted">
                {String(projects.length).padStart(2, "0")}
              </span>
            </h1>
            <p className={sectionLead}>Every website I&apos;ve built and video I&apos;ve edited, in one place.</p>
          </header>

          <div
            role="group"
            aria-label="Filter projects"
            data-reveal
            style={{ "--d": 1 }}
            className="flex w-fit max-w-full flex-wrap gap-2 rounded-full border border-line bg-surface p-1.5"
          >
            {filters.map((f) => (
              <button
                key={f.id}
                type="button"
                aria-pressed={filter === f.id}
                onClick={() => setFilter(f.id)}
                className="tab min-h-10 rounded-full px-[1.1rem] text-sm font-semibold text-muted transition-colors duration-200 hover:text-ink aria-pressed:bg-ink aria-pressed:text-canvas"
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <ul key={filter} className="grid gap-5 sm:grid-cols-2 lg:grid-flow-dense lg:grid-cols-3">
          {shown.map((p, i) => (
            <ProjectCard key={p.url} project={p} index={i} />
          ))}
        </ul>
      </div>
    </section>
  );
}
