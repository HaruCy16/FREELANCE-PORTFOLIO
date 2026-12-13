import { FaCode, FaFilm, FaWandMagicSparkles } from "react-icons/fa6";
import { services } from "../data/content.js";
import { card, chip, container, eyebrow, section, sectionHead, sectionLead, sectionTitle } from "./ui.js";

const icons = { web: FaCode, video: FaFilm, content: FaWandMagicSparkles };

export default function Services() {
  return (
    <section id="services" className={section}>
      <div className={container}>
        <header data-reveal className={sectionHead}>
          <p className={eyebrow}>What I do</p>
          <h2 className={sectionTitle}>Services</h2>
          <p className={sectionLead}>One person for your site, your edits and your content.</p>
        </header>
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => {
            const Icon = icons[s.id];
            return (
              <li key={s.id} data-reveal style={{ "--d": i }} className="flex">
                <div
                  className={`${card} flex w-full flex-col gap-4 px-7 py-8 transition-[transform,border-color] duration-300 ease-out-expo hover:-translate-y-1.5 hover:border-line-strong`}
                >
                <span
                  aria-hidden="true"
                  className="grid size-13 place-items-center rounded-[14px] border border-accent-soft/25 bg-linear-140 from-accent/20 to-accent-2/20 text-xl text-accent-soft"
                >
                  <Icon />
                </span>
                <h3 className="text-[1.35rem] font-semibold">{s.title}</h3>
                <p className="flex-1 text-muted">{s.text}</p>
                <ul className="flex flex-wrap gap-2" aria-label={`${s.title} tools`}>
                  {s.tools.map((t) => (
                    <li key={t} className={chip}>
                      {t}
                    </li>
                  ))}
                </ul>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
