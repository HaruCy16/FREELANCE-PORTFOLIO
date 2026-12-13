import { useEffect, useState } from "react";
import { FaArrowDown, FaCode, FaPause, FaPlay } from "react-icons/fa6";
import { profile } from "../data/content.js";
import { btn, container, iconBtn } from "./ui.js";

const ROLE_MS = 2600;

const floatChip =
  "absolute inline-flex items-center gap-2 rounded-full border border-white/12 bg-surface/75 px-4 py-2.5 text-sm font-semibold shadow-[0_12px_30px_-12px_rgb(0_0_0/0.8)] backdrop-blur-md animate-float [&_svg]:text-accent-soft";

export default function Hero() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(
    () => window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setIndex((i) => (i + 1) % profile.roles.length), ROLE_MS);
    return () => clearInterval(t);
  }, [paused]);

  return (
    <section id="hero" className="relative isolate flex min-h-svh items-center overflow-hidden pt-28 pb-16">
      {/* Background: two drifting glows and a faint grid */}
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <div className="absolute -top-36 -right-16 size-[520px] animate-drift-a rounded-full bg-[radial-gradient(circle,rgb(59_130_246/0.9),transparent_65%)] opacity-55 blur-[90px]" />
        <div className="absolute -bottom-44 -left-28 size-[460px] animate-drift-b rounded-full bg-[radial-gradient(circle,rgb(139_92_246/0.75),transparent_65%)] opacity-55 blur-[90px]" />
        <div className="hero-grid absolute inset-0" />
      </div>

      <div className={`${container} grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20`}>
        <div className="grid justify-items-start gap-6">
          {profile.availability && (
            <p
              data-reveal
              className="inline-flex items-center gap-2.5 rounded-full border border-line bg-white/[0.03] py-1.5 pr-3.5 pl-3 text-[0.85rem] font-medium text-muted"
            >
              <span className="relative size-2 rounded-full bg-success" aria-hidden="true">
                <span className="absolute inset-0 animate-ping-slow rounded-full bg-success" />
              </span>
              {profile.availability}
            </p>
          )}

          <h1
            data-reveal
            style={{ "--d": 1 }}
            className="text-[clamp(3rem,8.5vw,6.25rem)] leading-[0.98] font-bold tracking-[-0.045em]"
          >
            {profile.name}
          </h1>

          <div
            data-reveal
            style={{ "--d": 2 }}
            className="flex min-h-11 items-center gap-4 font-display text-[clamp(1.35rem,3vw,2rem)] font-semibold"
          >
            <span className="sr-only">{profile.roles.join(", ")}</span>
            <span key={index} aria-hidden="true" className="hero-role animate-role-in text-accent-soft">
              {profile.roles[index]}
            </span>
            <button
              type="button"
              className={`${iconBtn} size-9 text-xs`}
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? "Play rotating titles" : "Pause rotating titles"}
              aria-pressed={paused}
            >
              {paused ? <FaPlay aria-hidden="true" /> : <FaPause aria-hidden="true" />}
            </button>
          </div>

          <p data-reveal style={{ "--d": 3 }} className="max-w-[46ch] text-[clamp(1.05rem,1.6vw,1.2rem)] text-muted">
            {profile.intro}
          </p>

          <div data-reveal style={{ "--d": 4 }} className="mt-2 flex flex-wrap items-center gap-3">
            <a href="#work" className={btn.primary}>
              View my work <FaArrowDown aria-hidden="true" />
            </a>
            <a href="#contact" className={btn.ghost}>
              Get in touch
            </a>
          </div>
        </div>

        <div
          data-reveal
          style={{ "--d": 2 }}
          className="relative order-first w-full max-w-[300px] justify-self-center lg:order-none lg:max-w-[420px]"
        >
          <img
            src={profile.logo}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute top-1/2 left-1/2 -z-10 w-[150%] max-w-none -translate-x-1/2 -translate-y-1/2 animate-spin-slow opacity-[0.07]"
          />
          {/* Morphing blob: the ring and the photo share one animated border-radius */}
          <div className="aspect-square animate-blob bg-linear-150 from-accent-soft/80 via-white/[0.08] to-accent-2/70 p-[3px] shadow-[0_40px_80px_-30px_rgb(59_130_246/0.55)] [border-radius:62%_38%_46%_54%/55%_44%_56%_45%]">
            <img
              src={profile.portrait}
              alt={`Portrait of ${profile.name}`}
              width="893"
              height="893"
              fetchPriority="high"
              className="size-full object-cover object-[62%_35%] [border-radius:inherit]"
            />
          </div>
          <div className={`${floatChip} top-[10%] -left-[6%] lg:-left-[10%]`} aria-hidden="true">
            <FaCode /> Web Dev
          </div>
          <div className={`${floatChip} -right-[6%] bottom-[8%] [animation-delay:-3s] lg:-right-[10%]`} aria-hidden="true">
            <FaPlay /> Video Editing
          </div>
        </div>
      </div>
    </section>
  );
}
