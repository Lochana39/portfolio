import { useState } from "react";
import { CONFIG } from "../data.js";
import { GithubIcon, LinkedinIcon, MailIcon, PhoneIcon } from "./Icons.jsx";
const ext = { target: "_blank", rel: "noopener noreferrer" };
const rules = {
  name: (v) => v.trim().length >= 2 || "Enter your name (at least 2 characters).",
  email: (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) || "Enter a valid email address, like name@example.com.",
  subject: (v) => v.trim().length >= 3 || "Enter a subject (at least 3 characters).",
  message: (v) => v.trim().length >= 10 || "Write a message of at least 10 characters."
};
const empty = { name: "", email: "", subject: "", message: "" };

export default function Contact() {
  const [vals, setVals] = useState(empty);
  const [errs, setErrs] = useState({});
  const [status, setStatus] = useState(null); // {type, text}
  const validate = (k, v = vals[k]) => { const r = rules[k](v); setErrs((e) => ({ ...e, [k]: r === true ? "" : r })); return r === true; };
  const change = (k) => (e) => { setVals({ ...vals, [k]: e.target.value }); if (errs[k]) validate(k, e.target.value); };

  const submit = async (e) => {
    e.preventDefault();
    const ok = Object.keys(rules).map((k) => validate(k)).every(Boolean);
    if (!ok) { setStatus({ type: "bad", text: "Fix the highlighted fields and send again." }); return; }
    if (CONFIG.FORM_ENDPOINT) {
      try {
        const r = await fetch(CONFIG.FORM_ENDPOINT, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(vals) });
        if (!r.ok) throw new Error();
        setStatus({ type: "good", text: "Message sent. Thank you, I'll reply soon." }); setVals(empty);
      } catch { setStatus({ type: "bad", text: `Message not sent. Please email ${CONFIG.EMAIL_ADDRESS} directly.` }); }
    } else {
      // No backend connected yet: open the visitor's email app with the message filled in.
      window.location.href = `mailto:${CONFIG.EMAIL_ADDRESS}?subject=${encodeURIComponent(vals.subject)}&body=${encodeURIComponent(`${vals.message}\n\n${vals.name} (${vals.email})`)}`;
      setStatus({ type: "good", text: "Your email app should open with the message ready to send." });
    }
  };

  const field = (k, label, props = {}) => (
    <div className="field">
      <label htmlFor={`f-${k}`}>{label}</label>
      {k === "message"
        ? <textarea id="f-message" rows={5} value={vals[k]} onChange={change(k)} onBlur={() => validate(k)} aria-invalid={!!errs[k]} aria-describedby="e-message" />
        : <input id={`f-${k}`} value={vals[k]} onChange={change(k)} onBlur={() => validate(k)} aria-invalid={!!errs[k]} aria-describedby={`e-${k}`} {...props} />}
      <small className="err" id={`e-${k}`}>{errs[k]}</small>
    </div>
  );

  return (
    <section id="contact" className="sec s-contact">
      <div className="wrap contact-grid">
        <div className="reveal">
          <span className="eyebrow">07 / Contact</span>
          <h2>Let's Build Something Together.</h2>
          <p className="lead">I'm open to opportunities where I can learn, contribute, and grow as a software developer.</p>
          <ul className="contact-list">
            <li><MailIcon /><a href={`mailto:${CONFIG.EMAIL_ADDRESS}`}>{CONFIG.EMAIL_ADDRESS}</a></li>
            <li><PhoneIcon /><a href={`tel:${CONFIG.PHONE.replace(/\s/g, "")}`}>{CONFIG.PHONE}</a></li>
            <li><LinkedinIcon /><a href={CONFIG.LINKEDIN_URL} {...ext}>LinkedIn</a></li>
            <li><GithubIcon /><a href={CONFIG.GITHUB_URL} {...ext}>GitHub</a></li>
          </ul>
        </div>
        <form className="form reveal" onSubmit={submit} noValidate>
          {field("name", "Name", { autoComplete: "name" })}
          {field("email", "Email", { type: "email", autoComplete: "email" })}
          {field("subject", "Subject")}
          {field("message", "Message")}
          <button className="btn" type="submit">Send Message</button>
          <p className={`status ${status?.type || ""}`} role="status" aria-live="polite">{status?.text}</p>
        </form>
      </div>
    </section>
  );
}
