import { FaClipboardCheck, FaFilm } from "react-icons/fa6";
import { profile } from "../data/content.js";
import { card, container, eyebrow, section } from "./ui.js";

const experienceIcons = { qa: FaClipboardCheck, video: FaFilm };

export default function About() {
  return (
    <section id="about" className={section}>
      <div className={`${container} grid items-center gap-[clamp(2.5rem,7vw,6rem)] lg:grid-cols-[0.9fr_1.1fr]`}>
        <div
          data-reveal
          className="relative max-w-[400px] lg:max-w-[460px] before:absolute before:inset-[8%_-6%_-6%_8%] before:-z-10 before:rounded-[28px] before:border before:border-line-strong"
        >
          <img
            src={profile.aboutPhoto}
            alt={profile.name}
            width="720"
            height="900"
            loading="lazy"
            decoding="async"
            className="aspect-[4/5] h-auto w-full rounded-[28px] object-cover"
          />
        </div>

        <div className="grid gap-5">
          <header data-reveal className="mb-2 grid justify-items-start gap-3.5">
            <p className={eyebrow}>About me</p>
            <h2 className="text-[clamp(1.9rem,3.8vw,2.75rem)] font-bold">
              Building things that look good and work well.
            </h2>
          </header>
          {profile.about.map((para, i) => (
            <p key={i} data-reveal style={{ "--d": i + 1 }} className="max-w-[60ch] text-[1.075rem] text-muted">
              {para}
            </p>
          ))}
          <dl
            data-reveal
            style={{ "--d": 3 }}
            className="mt-4 grid gap-px overflow-hidden rounded-[18px] border border-line bg-line sm:grid-cols-2"
          >
            {profile.facts.map((f) => (
              <div key={f.label} className={`bg-surface px-[1.15rem] py-4 ${f.wide ? "sm:col-span-2" : ""}`}>
                <dt className="text-[0.78rem] font-medium tracking-[0.06em] text-muted uppercase">{f.label}</dt>
                <dd className="mt-1 leading-snug font-semibold">{f.value}</dd>
              </div>
            ))}
          </dl>

          {profile.experience?.length > 0 && (
            <div data-reveal style={{ "--d": 4 }} className="mt-4 grid gap-3">
              <h3 className={eyebrow}>Experience</h3>
              <ul className="grid gap-3 sm:grid-cols-2">
                {profile.experience.map((job) => {
                  const Icon = experienceIcons[job.icon] ?? FaClipboardCheck;
                  return (
                    <li key={job.role} className={`${card} flex items-center gap-4 p-4`}>
                      <span
                        aria-hidden="true"
                        className="grid size-11 shrink-0 place-items-center rounded-xl border border-accent-soft/25 bg-linear-140 from-accent/20 to-accent-2/20 text-accent-soft"
                      >
                        <Icon />
                      </span>
                      <div className="min-w-0">
                        <p className="leading-snug font-semibold">{job.role}</p>
                        <p className="text-sm text-muted">{job.company}</p>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
