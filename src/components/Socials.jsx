import { CONFIG } from "../data.js";
import { GithubIcon, LinkedinIcon, MailIcon } from "./Icons.jsx";
const ext = { target: "_blank", rel: "noopener noreferrer" };
export default function Socials() {
  return (
    <div className="socials">
      <a href={CONFIG.GITHUB_URL} {...ext} aria-label="GitHub"><GithubIcon /></a>
      <a href={CONFIG.LINKEDIN_URL} {...ext} aria-label="LinkedIn"><LinkedinIcon /></a>
      <a href={`mailto:${CONFIG.EMAIL_ADDRESS}`} aria-label="Email"><MailIcon /></a>
    </div>
  );
}
