import { useEffect } from "react";

// When the page opens with a #section in the address (e.g. coming from /projects/ to /#about),
// scroll to that section once React has drawn it. The browser can't do it by itself because
// the sections don't exist yet when it looks for them.
export default function useHashScroll() {
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1));
    if (!id) return;
    if ("scrollRestoration" in history) history.scrollRestoration = "manual";

    let cancelled = false;
    const go = () => {
      const el = document.getElementById(id);
      if (cancelled || !el) return;
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      el.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
    };
    // Wait for the web fonts so the page doesn't shift after we've scrolled.
    const fontsReady = document.fonts?.ready ?? Promise.resolve();
    Promise.race([fontsReady, new Promise((r) => setTimeout(r, 600))]).then(() =>
      requestAnimationFrame(go)
    );
    return () => {
      cancelled = true;
    };
  }, []);
}
