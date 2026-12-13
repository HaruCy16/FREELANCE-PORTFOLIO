import Nav from "./components/Nav.jsx";
import Hero from "./components/Hero.jsx";
import Marquee from "./components/Marquee.jsx";
import Featured from "./components/Featured.jsx";
import About from "./components/About.jsx";
import Services from "./components/Services.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import useReveal from "./hooks/useReveal.js";
import useHashScroll from "./hooks/useHashScroll.js";

export default function App() {
  useReveal();
  useHashScroll();
  return (
    <>
      <a
        href="#work"
        className="fixed top-3 left-3 z-[200] -translate-y-[200%] rounded-[10px] bg-ink px-4 py-2.5 font-semibold text-canvas focus:translate-y-0"
      >
        Skip to content
      </a>
      <Nav />
      <main>
        <Hero />
        <Marquee />
        <Featured />
        <About />
        <Services />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
