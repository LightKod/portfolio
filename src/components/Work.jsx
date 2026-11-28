import { useMemo, useState } from "react";
import Icon from "./Icon";
import ProjectDialog from "./ProjectDialog";
import projects from "../data/projects";
import { asset, isWeb, splitSub } from "../lib/asset";

const FEATURED = 3;
const filters = [
  ["All", () => true],
  ["Games", (p) => !isWeb(p)],
  ["Mobile", (p) => /mobile/i.test(p.sub)],
  ["Web", (p) => isWeb(p)],
];

const tagsFor = (project) => (isWeb(project) || !project.tags.length ? project.tech : project.tags);

function FeaturedCard({ project, index, onOpen }) {
  const { kind, genre } = splitSub(project.sub);
  return (
    <article className="feature" data-reveal style={{ "--delay": `${index * 80}ms` }}>
      <button className="feature__media" type="button" onClick={onOpen} aria-label={`Open ${project.name}`}>
        <img src={asset(project.capsule)} alt="" loading={index ? "lazy" : "eager"} />
        <span className="feature__open">View project <Icon name="arrow" /></span>
      </button>
      <div className="feature__body">
        <p className="meta">
          <span>{String(index + 1).padStart(2, "0")}</span>
          <span>{kind}{genre && ` / ${genre}`}</span>
          {project.time && <span>{project.time}</span>}
        </p>
        <h3>
          <button type="button" onClick={onOpen}>{project.name}</button>
        </h3>
        <p className="feature__desc">{project.description}</p>
        <ul className="chips" aria-label="Tags">
          {tagsFor(project).slice(0, 5).map((tag) => <li key={tag}>{tag}</li>)}
        </ul>
      </div>
    </article>
  );
}

export default function Work() {
  const [openIndex, setOpenIndex] = useState(null);
  const [filter, setFilter] = useState("All");

  const archive = useMemo(() => {
    const test = filters.find(([name]) => name === filter)[1];
    return projects.map((p, i) => ({ p, i })).slice(FEATURED).filter(({ p }) => test(p));
  }, [filter]);

  return (
    <section className="section" id="work" aria-labelledby="work-title">
      <header className="section__head" data-reveal>
        <p className="section__index">01</p>
        <h2 id="work-title">Selected work</h2>
      </header>

      <div className="features">
        {projects.slice(0, FEATURED).map((project, i) => (
          <FeaturedCard key={project.name} project={project} index={i} onOpen={() => setOpenIndex(i)} />
        ))}
      </div>

      <div className="archive" data-reveal>
        <div className="archive__bar">
          <h3>Archive</h3>
          <div className="segmented" role="group" aria-label="Filter projects">
            {filters.map(([name]) => (
              <button key={name} type="button" aria-pressed={filter === name} onClick={() => setFilter(name)}>
                {name}
              </button>
            ))}
          </div>
        </div>

        <ul className="archive__list">
          {archive.map(({ p, i }) => {
            const { kind, genre } = splitSub(p.sub);
            return (
              <li key={p.name}>
                <button type="button" className="row" onClick={() => setOpenIndex(i)}>
                  <img className="row__icon" src={asset(p.icon)} alt="" loading="lazy" />
                  <span className="row__name">{p.name}</span>
                  <span className="row__kind">{genre || kind}</span>
                  <span className="row__stack">{(p.tech.length ? p.tech : p.tags).slice(0, 3).join(" · ")}</span>
                  <span className="row__year">{p.time ?? "—"}</span>
                  <span className="row__go"><Icon name="arrow" /></span>
                  <img className="row__peek" src={asset(p.capsule)} alt="" loading="lazy" />
                </button>
              </li>
            );
          })}
          {!archive.length && <li className="archive__empty">Nothing here for this filter yet.</li>}
        </ul>
      </div>

      <ProjectDialog
        index={openIndex}
        onClose={() => setOpenIndex(null)}
        onNavigate={(next) => setOpenIndex((next + projects.length) % projects.length)}
      />
    </section>
  );
}
