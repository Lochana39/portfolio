import SectionTitle from "./SectionTitle.jsx";
import { useCallback, useRef, useState } from "react";
import { CERTIFICATES } from "../data.js";
import Slider from "./Slider.jsx";
import CertificateCard from "./CertificateCard.jsx";
import CertificateModal from "./CertificateModal.jsx";
export default function Certifications() {
  const [cert, setCert] = useState(null);
  const trigger = useRef(null);
  const view = (c, btn) => { trigger.current = btn; setCert(c); };
  const close = useCallback(() => { setCert(null); trigger.current?.focus(); }, []);
  return (
    <section id="certifications" className="sec s-cert">
      <div className="wrap">
        <SectionTitle n="06" t="Certifications" />
        <Slider label="Certifications" per={3} className="certs-track">{CERTIFICATES.map((c) => <CertificateCard key={c.file} c={c} onView={view} />)}</Slider>
      </div>
      {cert && <CertificateModal cert={cert} onClose={close} />}
    </section>
  );
}
