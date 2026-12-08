import { useEffect, useState } from "react";
import { CONFIG } from "../data.js";
export const SECTIONS = ["Home", "About", "Skills", "Experience", "Projects", "Education", "Certifications", "Contact"];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("home");
  const [prog, setProg] = useState(0);

  useEffect(() => {
    const onScroll = () => { setScrolled(window.scrollY > 20); const h = document.documentElement; setProg(h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight)); };
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    const onClick = (e) => { if (!e.target.closest(".header")) setOpen(false); };
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    document.querySelectorAll("main section").forEach((s) => io.observe(s));
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onClick);
    return () => { io.disconnect(); window.removeEventListener("scroll", onScroll); document.removeEventListener("keydown", onKey); document.removeEventListener("click", onClick); };
  }, []);

  return (
    <header className={`header${scrolled ? " scrolled" : ""}`}>
      <div className="wrap bar">
        <a href="#home" className="logo">LOCHANA R</a>
        <button className="burger" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>
          <span /><span /><span />
        </button>
        <nav id="nav" className={`nav${open ? " open" : ""}`} aria-label="Main">
          {SECTIONS.map((s) => {
            const id = s.toLowerCase();
            return <a key={id} href={`#${id}`} className={active === id ? "active" : ""} aria-current={active === id ? "true" : undefined} onClick={() => setOpen(false)}>{s}</a>;
          })}
        </nav>
        <a className="btn btn-sm" href={CONFIG.RESUME_PATH} download="Lochana_R_Resume.pdf">Download Resume</a>
      </div>
    <span className="progress" style={{ transform: `scaleX(${prog})` }} />
    </header>
  );
}
