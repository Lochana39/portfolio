import SectionTitle from "./SectionTitle.jsx";
import { EDUCATION } from "../data.js";
export default function Education() {
  return (
    <section id="education" className="sec s-edu">
      <div className="wrap">
        <SectionTitle n="05" t="Education" />
        <div className="timeline">
          {EDUCATION.map((e) => (
            <article className="tl reveal" key={e.title}>
              <p className="date">{e.date}</p>
              <h3>{e.title}</h3>
              <p className="org">{e.org}</p>
              <p className="note">{e.detail}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
