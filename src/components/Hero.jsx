import Icon from "./Icon";
import useCountUp from "../lib/useCountUp";
import profile from "../data/profileData";
import projects from "../data/projects";
import timeline from "../data/timelineData";
import { asset } from "../lib/asset";

const current = [...timeline].reverse().find((item) => item.type === "CAREER");
const [currentRole, currentPlace] = current.text.split(" @ ");
// Years since the first CAREER entry started (e.g. "Aug.2023 - Mar.2024" -> Aug 2023).
const months = ["jan", "feb", "mar", "apr", "may", "jun", "jul", "aug", "sep", "oct", "nov", "dec"];
const firstJob = timeline.find((item) => item.type === "CAREER");
const [, mon, yr] = firstJob.date.match(/^(\w{3})\.(\d{4})/) ?? [];
const careerStart = new Date(Number(yr), Math.max(0, months.indexOf(mon?.toLowerCase())));
const yearsExperience = Math.floor((Date.now() - careerStart) / (365.25 * 24 * 3600 * 1000));

/** Splits a word into individually animated letters; `offset` continues the stagger across lines. */
function Letters({ text, offset = 0 }) {
  return [...text].map((ch, i) => (
    <span key={i} className="ch" style={{ "--i": offset + i }}>
      {ch === " " ? " " : ch}
    </span>
  ));
}

export default function Hero() {
  const [first, ...restWords] = profile.name.split(" ");
  const rest = restWords.join(" ");
  const projectCount = useCountUp(projects.length, { delay: 900 });
  const years = useCountUp(yearsExperience, { delay: 1000 });

  return (
    <section className="hero" id="top" aria-labelledby="hero-name">
      <div className="hero__bg" aria-hidden="true">
        <div className="hero__stars" />
        <div className="hero__sun" />
        <div className="hero__grid" />
      </div>
      <div className="hero__copy">
        <p className="eyebrow">
          <span className="dot" aria-hidden="true" />
          {profile.role} · {profile.origin}
        </p>
        <h1 id="hero-name" className="hero__name" aria-label={profile.name}>
          <span className="hero__line" aria-hidden="true"><Letters text={first} /></span>
          <span className="hero__line" aria-hidden="true">
            <Letters text={rest} offset={first.length} />
            <em style={{ "--i": first.length + rest.length }}>.</em>
          </span>
        </h1>
        <dl className="facts" aria-label="Quick facts">
          <div className="fact fact--now">
            <dt>Now</dt>
            <dd>{currentRole} <span>@ {currentPlace}</span></dd>
          </div>
          <div className="fact">
            <dt>Projects</dt>
            <dd>{String(projectCount).padStart(2, "0")}</dd>
          </div>
          <div className="fact">
            <dt>Years of experience</dt>
            <dd>{years}+</dd>
          </div>
        </dl>
        <div className="hero__actions">
          {profile.showResume && (
            <a className="button" href={asset(profile.cvHref)} target="_blank" rel="noreferrer">
              <Icon name="resume" /> View résumé
            </a>
          )}
          <a className="button button--primary" href={`mailto:${profile.email}`}>
            <Icon name="mail" /> Contact me
          </a>
          {profile.socials.map((social) => (
            <a key={social.label} className="button" href={social.href} target="_blank" rel="noreferrer">
              <Icon name={social.label.toLowerCase()} /> {social.label}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
