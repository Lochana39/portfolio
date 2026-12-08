import { useRef } from "react";
import { CONFIG, HERO_DESC } from "../data.js";
import Socials from "./Socials.jsx";
import Marquee from "./Marquee.jsx";
export default function Hero() {
  const card = useRef(null);
  const tilt = (e) => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || !card.current) return;
    const r = card.current.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
    card.current.style.transform = `perspective(900px) rotateY(${x * 10}deg) rotateX(${-y * 10}deg)`;
  };
  const reset = () => card.current && (card.current.style.transform = "");
  return (
    <section id="home" className="hero">
      <i className="orb o1" /><i className="orb o2" /><i className="orb o3" />
      <div className="wrap hero-grid">
        <div className="hero-copy">
          <p className="hi"><span className="pulse" />Hi, I'm Lochana R</p>
          <h1>Java Full Stack <span className="grad">Developer</span></h1>
          <p className="h-sub">Frontend Developer | AEM Developer</p>
          <p className="lead">{HERO_DESC}</p>
          <div className="btns">
            <a className="btn" href="#projects">View Projects</a>
            <a className="btn btn-ghost" href="#contact">Contact Me</a>
            <a className="btn btn-ghost" href={CONFIG.RESUME_PATH} download="Lochana_R_Resume.pdf">Download Resume</a>
          </div>
          <Socials />
        </div>
        <div className="code-wrap" onMouseMove={tilt} onMouseLeave={reset}>
          <div className="code-card" ref={card} aria-hidden="true">
            <div className="dots"><i /><i /><i /></div>
            <pre><code><span className="c">{"// sample snippet"}</span>{"\n"}<span className="k">@RestController</span>{"\n"}<span className="k">class</span> <span className="f">StudentController</span> {"{"}{"\n  "}<span className="k">@GetMapping</span>(<span className="s">"/students"</span>){"\n  List<Student> "}<span className="f">all</span>(){" {\n    "}<span className="k">return</span> repo.<span className="f">findAll</span>();{"\n  }\n}"}<span className="cursor" /></code></pre>
          </div>
          <span className="chip c1">Spring Boot</span><span className="chip c2">React</span><span className="chip c3">AEM</span>
        </div>
      </div>
      <Marquee />
    </section>
  );
}
