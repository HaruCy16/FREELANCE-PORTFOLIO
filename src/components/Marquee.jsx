import {
  SiCplusplus,
  SiCss,
  SiHtml5,
  SiJavascript,
  SiMysql,
  SiPhp,
  SiReact,
  SiTailwindcss,
  SiWebstorm,
} from "react-icons/si";
import { TbBrandAdobePhotoshop, TbBrandVscode } from "react-icons/tb";
import { tools } from "../data/content.js";

const icons = {
  html: SiHtml5,
  css: SiCss,
  js: SiJavascript,
  react: SiReact,
  tailwind: SiTailwindcss,
  php: SiPhp,
  mysql: SiMysql,
  cpp: SiCplusplus,
  vscode: TbBrandVscode,
  webstorm: SiWebstorm,
  photoshop: TbBrandAdobePhotoshop,
};

function Row({ hidden }) {
  return (
    <ul
      aria-hidden={hidden || undefined}
      className={`flex shrink-0 motion-reduce:shrink motion-reduce:flex-wrap motion-reduce:justify-center motion-reduce:gap-y-3 ${hidden ? "motion-reduce:hidden" : ""}`}
    >
      {tools.map((t) => {
        const Icon = icons[t.icon];
        return (
          <li
            key={t.name}
            className="inline-flex items-center gap-2.5 px-7 font-display text-lg font-medium whitespace-nowrap text-muted [&_svg]:text-[1.35rem]"
          >
            {Icon && <Icon aria-hidden="true" />}
            {t.name}
          </li>
        );
      })}
    </ul>
  );
}

// The list is rendered twice so the loop scrolls without a gap. Hover to pause.
export default function Marquee() {
  return (
    <section
      aria-label="Tools I use"
      className="group relative overflow-hidden border-y border-line py-6 [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]"
    >
      <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused] motion-reduce:w-auto motion-reduce:animate-none">
        <Row />
        <Row hidden />
      </div>
    </section>
  );
}
