import { FaGithub, FaInstagram, FaLinkedin, FaTiktok } from "react-icons/fa6";
import { socials } from "../data/content.js";
import { iconBtn } from "./ui.js";

const icons = { github: FaGithub, linkedin: FaLinkedin, tiktok: FaTiktok, instagram: FaInstagram };

export default function SocialLinks() {
  return (
    <ul className="flex gap-2.5">
      {socials
        .filter((s) => s.url)
        .map((s) => {
          const Icon = icons[s.icon];
          return (
            <li key={s.name}>
              <a href={s.url} target="_blank" rel="noopener noreferrer" aria-label={s.name} className={iconBtn}>
                <Icon aria-hidden="true" />
              </a>
            </li>
          );
        })}
    </ul>
  );
}
