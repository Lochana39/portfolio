import SectionTitle from "./SectionTitle.jsx";
import { SKILLS } from "../data.js";
export default function Skills() {
  return (
    <section id="skills" className="sec s-skills">
      <div className="wrap">
        <SectionTitle n="02" t="Skills" />
        <div className="skills">
          {SKILLS.map((g) => (
            <div className="skill reveal" key={g.cat}>
              <h3>{g.cat}</h3>
              <ul>{g.items.map((i) => <li key={i}>{i}</li>)}</ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
