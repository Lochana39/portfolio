import { useEffect, useRef, useState } from "react";
import { isImage } from "./CertificateCard.jsx";
export default function CertificateModal({ cert, onClose }) {
  const [shown, setShown] = useState(false);
  const closeRef = useRef(null);
  useEffect(() => {
    const t = requestAnimationFrame(() => setShown(true));
    closeRef.current?.focus();
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { cancelAnimationFrame(t); document.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [onClose]);
  return (
    <div className={`modal${shown ? " show" : ""}`} role="dialog" aria-modal="true" aria-label={`${cert.title} certificate`} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <button ref={closeRef} className="close" aria-label="Close certificate" onClick={onClose}>&times;</button>
      {isImage(cert.file)
        ? <img src={cert.file} alt={`${cert.title} certificate`} />
        : <iframe src={cert.file} title={`${cert.title} certificate`} />}
      {!isImage(cert.file) && <a className="btn btn-sm modal-open" href={cert.file} target="_blank" rel="noopener noreferrer">Open in new tab</a>}
    </div>
  );
}
