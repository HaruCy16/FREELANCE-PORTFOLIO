import { FaArrowUp } from "react-icons/fa6";
import { profile } from "../data/content.js";
import SocialLinks from "./SocialLinks.jsx";
import { container } from "./ui.js";

export default function Footer() {
  return (
    <footer className="border-t border-line py-8 text-sm text-muted">
      <div className={`${container} flex flex-col items-center justify-between gap-4 text-center md:flex-row md:text-left`}>
        <p>
          &copy;{new Date().getFullYear()} {profile.name}. All rights reserved.
        </p>
        <SocialLinks />
        <a href="#hero" className="inline-flex min-h-11 items-center gap-2 transition-colors hover:text-ink">
          Back to top <FaArrowUp aria-hidden="true" />
        </a>
      </div>
    </footer>
  );
}
