export default function SectionTitle({ n, t }) {
  return (
    <div className="stitle reveal">
      <span className="eyebrow">{n} / {t}</span>
      <h2>{t}</h2>
    </div>
  );
}
