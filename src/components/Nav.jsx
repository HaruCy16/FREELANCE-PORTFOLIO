import { useEffect, useRef, useState } from "react";
import { FaBars, FaXmark } from "react-icons/fa6";
import { profile } from "../data/content.js";
import { btn, container } from "./ui.js";

const links = [
  { id: "work", label: "Work" },
  { id: "projects", label: "Projects", href: "/projects/" },
  { id: "about", label: "About" },
  { id: "services", label: "Services" },
  { id: "contact", label: "Contact" },
];

const cx = (...c) => c.filter(Boolean).join(" ");

// page: "home" links to sections with #id; other pages link back to /#id.
export default function Nav({ page = "home" }) {
  const onHome = page === "home";
  const to = (id) => (onHome ? `#${id}` : `/#${id}`);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("");
  const navRef = useRef(null);

  // Hide while scrolling down, show again when scrolling up.
  useEffect(() => {
    let prev = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setHidden(y > prev && y > 120);
      setScrolled(y > 8);
      prev = y;
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Highlight the link for the section in the middle of the screen.
  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    ["hero", ...links.map((l) => l.id)].forEach((id) => {
      const el = document.getElementById(id);
      if (el) io.observe(el);
    });
    return () => io.disconnect();
  }, []);

  // Mobile menu: close on Escape or a tap outside, and stop the page scrolling behind it.
  useEffect(() => {
    if (!open) return;
    const onPointer = (e) => !navRef.current?.contains(e.target) && setOpen(false);
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      ref={navRef}
      className={cx(
        "nav fixed inset-x-0 top-0 z-50 h-16 border-b transition-[transform,background-color,border-color] duration-300 ease-out-expo md:h-[72px]",
        scrolled ? "border-line bg-canvas/70 backdrop-blur-md backdrop-saturate-150" : "border-transparent",
        hidden && !open && "-translate-y-full",
        open && "max-md:bg-canvas/95"
      )}
    >
      <nav className={cx(container, "flex h-full items-center justify-between")} aria-label="Main">
        <a href={onHome ? "#hero" : "/"} className="group flex items-center gap-3" aria-label={onHome ? "Cyrus Wilson, back to top" : "Cyrus Wilson, home"}>
          <img
            src={profile.logo}
            alt=""
            width="36"
            height="36"
            className="size-9 transition-transform duration-700 ease-out-expo group-hover:rotate-[60deg]"
          />
          <span className="font-display text-lg font-bold tracking-tight">{profile.name}</span>
        </a>

        <div
          id="nav-links"
          className={cx(
            "nav__links flex items-center gap-1",
            "max-md:fixed max-md:inset-x-0 max-md:top-16 max-md:flex-col max-md:items-stretch max-md:border-b max-md:border-line max-md:bg-canvas/95 max-md:px-5 max-md:pt-4 max-md:pb-6 max-md:backdrop-blur-md max-md:transition-[opacity,transform] max-md:duration-300",
            open ? "max-md:visible max-md:opacity-100" : "max-md:invisible max-md:-translate-y-2 max-md:opacity-0"
          )}
        >
          {links.map((l) => {
            const isActive = l.id === "projects" ? !onHome : onHome && active === l.id;
            return (
              <a
                key={l.id}
                href={l.href ?? to(l.id)}
                aria-current={isActive ? (l.id === "projects" ? "page" : "true") : undefined}
                onClick={() => setOpen(false)}
                className={cx(
                  "relative px-3.5 py-2.5 text-[0.95rem] font-medium transition-colors hover:text-ink",
                  "after:absolute after:inset-x-3.5 after:bottom-1 after:h-0.5 after:origin-left after:rounded after:bg-linear-to-r after:from-accent after:to-accent-2 after:transition-transform after:duration-300 after:ease-out-expo",
                  "max-md:border-b max-md:border-line max-md:px-2 max-md:py-3.5 max-md:text-lg max-md:after:hidden",
                  isActive ? "text-ink after:scale-x-100 max-md:text-accent-soft" : "text-muted after:scale-x-0"
                )}
              >
                {l.label}
              </a>
            );
          })}
          <a
            href={to("contact")}
            onClick={() => setOpen(false)}
            className={cx(btn.primary, "min-h-10 px-[1.1rem] text-sm md:ml-3 max-md:mt-4")}
          >
            Let&apos;s talk
          </a>
        </div>

        <button
          type="button"
          className="nav__burger grid size-11 place-items-center rounded-xl border border-line bg-white/[0.03] text-lg md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="nav-links"
          onClick={() => setOpen((o) => !o)}
        >
          {open ? <FaXmark aria-hidden="true" /> : <FaBars aria-hidden="true" />}
        </button>
      </nav>
    </header>
  );
}
