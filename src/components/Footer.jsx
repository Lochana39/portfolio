import Socials from "./Socials.jsx";
import { SECTIONS } from "./Header.jsx";
export default function Footer() {
  return (
    <footer className="footer">
      <div className="wrap foot-grid">
        <div>
          <p className="logo">Lochana R</p>
          <p className="muted">Java Full Stack Developer | Frontend Developer | AEM Developer</p>
          <Socials />
        </div>
        <nav className="foot-nav" aria-label="Footer">
          {SECTIONS.map((s) => <a key={s} href={`#${s.toLowerCase()}`}>{s}</a>)}
        </nav>
      </div>
      <p className="copy">© 2026 Lochana R. All rights reserved.</p>
    </footer>
  );
}
