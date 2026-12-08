export const isImage = (f) => /\.(png|jpe?g|webp|gif)$/i.test(f);
export default function CertificateCard({ c, onView }) {
  return (
    <article className="cert">
      <div className="cprev">
        {isImage(c.file)
          ? <img src={c.file} alt={`${c.title} certificate preview`} loading="lazy" />
          : <iframe src={`${c.file}#toolbar=0&navpanes=0&view=FitH`} title={`${c.title} preview`} tabIndex={-1} loading="lazy" />}
      </div>
      <h3>{c.title}</h3>
      <p className="org">{c.org}{c.year ? `, ${c.year}` : ""}</p>
      <button className="btn btn-sm" onClick={(e) => onView(c, e.currentTarget)}>View Certificate</button>
    </article>
  );
}
