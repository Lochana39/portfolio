import Tags from "./Tags.jsx";
const ext = { target: "_blank", rel: "noopener noreferrer" };
export default function ProjectCard({ p, index }) {
  return (
    <article className="proj">
      <div className={`pimg art${index}`}>
        <img src={p.image} alt={`${p.title} preview`} loading="lazy" onError={(e) => (e.currentTarget.style.display = "none")} />
        <span>{p.title.split(/[:|]/)[0]}</span>
      </div>
      <div className="pbody">
        <p className="cat">{p.category}</p>
        <h3>{p.title}</h3>
        <p>{p.text}</p>
        <ul className="bul">{p.features.map((f) => <li key={f}>{f}</li>)}</ul>
        <Tags items={p.tech} />
        <div className="btns">
          {p.github
            ? <a className="btn btn-sm btn-ghost" href={p.github} {...ext}>GitHub</a>
            : <span className="btn btn-sm btn-off" aria-disabled="true">GitHub (soon)</span>}
          {p.liveDemo
            ? <a className="btn btn-sm" href={p.liveDemo} {...ext}>Live Demo</a>
            : <span className="btn btn-sm btn-off" aria-disabled="true" title="Live demo link coming soon">Live Demo (soon)</span>}
        </div>
      </div>
    </article>
  );
}
