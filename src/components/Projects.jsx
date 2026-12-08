import SectionTitle from "./SectionTitle.jsx";
import { PROJECTS } from "../data.js";
import Slider from "./Slider.jsx";
import ProjectCard from "./ProjectCard.jsx";
export default function Projects() {
  return (
    <section id="projects" className="sec s-proj">
      <div className="wrap">
        <SectionTitle n="04" t="Projects" />
        <Slider label="Projects" per={2}>{PROJECTS.map((p, i) => <ProjectCard key={p.title} p={p} index={i} />)}</Slider>
      </div>
    </section>
  );
}
