import Icon from "./Icon";
import profile from "../data/profileData";
import { asset } from "../lib/asset";

export default function Contact() {
  return (
    <footer className="contact" id="contact" aria-labelledby="contact-title">
      <div className="contact__inner" data-reveal>
        <p className="section__index">04</p>
        <h2 id="contact-title">Contact</h2>
        <div className="contact__links">
          <a href={`mailto:${profile.email}`}><Icon name="mail" /> {profile.email}</a>
          {profile.socials.map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noreferrer"><Icon name={s.label.toLowerCase()} /> {s.label}</a>
          ))}
          {profile.showResume && (
            <a href={asset(profile.cvHref)} target="_blank" rel="noreferrer"><Icon name="resume" /> Résumé (PDF)</a>
          )}
        </div>
      </div>
      <div className="contact__base">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        {/* Privacy policy is not linked from the site; it stays reachable at /portfolio/privacy for app store listings. */}
      </div>
    </footer>
  );
}
