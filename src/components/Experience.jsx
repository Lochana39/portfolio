import SectionTitle from "./SectionTitle.jsx";
import { EXPERIENCE } from "../data.js";
import Tags from "./Tags.jsx";
export default function Experience() {
  return (
    <section id="experience" className="sec s-exp">
      <div className="wrap">
        <SectionTitle n="03" t="Experience" />
        <div className="timeline">
          {EXPERIENCE.map((e) => (
            <article className="tl reveal" key={e.role}>
              <p className="date">{e.date}</p>
              <h3>{e.role}</h3>
              <p className="org">{e.org}</p>
              <p>{e.text}</p>
              <ul className="bul">{e.points.map((p) => <li key={p}>{p}</li>)}</ul>
              <p className="note">{e.note}</p>
              <Tags items={e.tags} />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
