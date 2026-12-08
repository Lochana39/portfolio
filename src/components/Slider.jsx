import { Children, useCallback, useEffect, useRef, useState } from "react";
const GAP = 28;
export default function Slider({ children, label, per = 2, className = "" }) {
  const ref = useRef(null);
  const [page, setPage] = useState(0);
  const [pages, setPages] = useState(1);
  const count = Children.count(children);

  const update = useCallback(() => {
    const t = ref.current; if (!t || !t.children[0]) return;
    const visible = Math.max(1, Math.round((t.clientWidth + GAP) / (t.children[0].offsetWidth + GAP)));
    const p = Math.max(1, Math.ceil(count / visible));
    const max = t.scrollWidth - t.clientWidth;
    setPages(p);
    setPage(max > 4 ? Math.round((t.scrollLeft / max) * (p - 1)) : 0);
  }, [count]);

  useEffect(() => { update(); window.addEventListener("resize", update); return () => window.removeEventListener("resize", update); }, [update]);

  const goPage = (i) => { const t = ref.current; const max = t.scrollWidth - t.clientWidth; t.scrollTo({ left: pages > 1 ? (max / (pages - 1)) * i : 0, behavior: "smooth" }); };
  const step = (d) => goPage(Math.min(pages - 1, Math.max(0, page + d)));

  return (
    <div className="slider reveal" role="region" aria-roledescription="carousel" aria-label={label}>
      <div className={`track ${className}`} ref={ref} onScroll={update} tabIndex={0} style={{ "--per": per }}>{children}</div>
      <div className={`sl-ctrl${pages <= 1 ? " single" : ""}`}>
        <button className="arrow" aria-label="Previous" onClick={() => step(-1)} disabled={page === 0}>&#8249;</button>
        <div className="pager">
          {Array.from({ length: pages }, (_, i) => <button key={i} aria-label={`Go to slide ${i + 1}`} aria-current={i === page} className={i === page ? "on" : ""} onClick={() => goPage(i)} />)}
        </div>
        <button className="arrow" aria-label="Next" onClick={() => step(1)} disabled={page === pages - 1}>&#8250;</button>
      </div>
    </div>
  );
}
