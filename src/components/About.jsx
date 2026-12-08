import SectionTitle from "./SectionTitle.jsx";
import { ABOUT, HIGHLIGHTS } from "../data.js";
export default function About() {
  return (
    <section id="about" className="sec s-about">
      <div className="wrap">
        <SectionTitle n="01" t="About" />
        <div className="about-grid">
          <div className="photo reveal">
            {/* Add your photo as public/profile.jpg and replace this block with <img src="profile.jpg" alt="Lochana R" /> */}
            <div className="ph"><small><img src="profile.jpeg" alt="Lochana R" /></small></div>
          </div>
          <div className="reveal">
            {ABOUT.map((p, i) => <p key={i} className="about-p">{p}</p>)}
            <div className="cards4">
              {HIGHLIGHTS.map((h) => (<div className="hl" key={h.title}><h3>{h.title}</h3><p>{h.text}</p></div>))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
