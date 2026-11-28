import { useEffect, useMemo, useRef, useState } from "react";
import Icon from "./Icon";
import { iconFor } from "../lib/iconFor";
import projects from "../data/projects";
import { asset, isWeb, splitSub } from "../lib/asset";

const priority = { video: 0, gif: 1, image: 2 };
const typeOf = (preview) =>
  preview.type || (/\.mp4(?:$|\?)/i.test(preview.src) ? "video" : /\.gif(?:$|\?)/i.test(preview.src) ? "gif" : "image");

function Gallery({ project }) {
  const media = useMemo(
    () =>
      project.previews
        .map((p) => ({ ...p, type: typeOf(p) }))
        .sort((a, b) => priority[a.type] - priority[b.type]),
    [project.previews],
  );
  const [active, setActive] = useState(0);
  const item = media[active] ?? { type: "image", src: project.capsule };
  const step = (dir) => setActive((i) => (i + dir + media.length) % media.length);

  return (
    <div className="gallery">
      <div className="gallery__stage">
        {item.type === "video" ? (
          <video key={item.src} src={asset(item.src)} poster={asset(project.capsule)} controls muted playsInline preload="metadata" />
        ) : (
          <img key={item.src} src={asset(item.src)} alt={`${project.name} preview ${active + 1}`} />
        )}
        {media.length > 1 && (
          <>
            <button className="gallery__nav gallery__nav--prev" type="button" onClick={() => step(-1)} aria-label="Previous media"><Icon name="left" /></button>
            <button className="gallery__nav gallery__nav--next" type="button" onClick={() => step(1)} aria-label="Next media"><Icon name="right" /></button>
            <span className="gallery__count">{active + 1} / {media.length}</span>
          </>
        )}
      </div>
      {media.length > 1 && (
        <div className="gallery__thumbs" aria-label="Media">
          {media.map((m, i) => (
            <button key={m.src} type="button" aria-pressed={i === active} aria-label={`Show ${m.type} ${i + 1}`} onClick={() => setActive(i)}>
              <img src={m.type === "video" ? asset(project.capsule) : asset(m.src)} alt="" loading="lazy" />
              {m.type === "video" && <span className="thumb-badge">▶</span>}
              {m.type === "gif" && <span className="thumb-badge">GIF</span>}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default function ProjectDialog({ index, onClose, onNavigate }) {
  const ref = useRef(null);
  const project = index == null ? null : projects[index];

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (project && !dialog.open) dialog.showModal();
    if (!project && dialog.open) dialog.close();
    document.documentElement.classList.toggle("is-locked", Boolean(project));
  }, [project]);

  useEffect(() => {
    if (!project) return;
    const onKey = (e) => {
      if (e.target.closest?.(".gallery")) return;
      if (e.key === "ArrowRight") onNavigate(index + 1);
      if (e.key === "ArrowLeft") onNavigate(index - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [project, index, onNavigate]);

  const { kind, genre } = project ? splitSub(project.sub) : {};

  return (
    <dialog
      ref={ref}
      className="dialog"
      aria-labelledby="dialog-title"
      onClose={onClose}
      onClick={(e) => e.target === ref.current && onClose()}
    >
      {project && (
        <div className="dialog__inner">
          <div className="dialog__top">
            <p className="meta">
              <span>{String(index + 1).padStart(2, "0")} / {String(projects.length).padStart(2, "0")}</span>
              <span>{kind}{genre && ` / ${genre}`}</span>
            </p>
            <div className="dialog__controls">
              <button className="icon-button" type="button" onClick={() => onNavigate(index - 1)} aria-label="Previous project"><Icon name="left" /></button>
              <button className="icon-button" type="button" onClick={() => onNavigate(index + 1)} aria-label="Next project"><Icon name="right" /></button>
              <button className="icon-button" type="button" onClick={onClose} aria-label="Close" autoFocus><Icon name="close" /></button>
            </div>
          </div>

          <div className="dialog__grid">
            <Gallery key={project.name} project={project} />

            <article className="dialog__info">
              <img className="dialog__icon" src={asset(project.icon)} alt="" />
              <h2 id="dialog-title">{project.name}</h2>
              {project.time && <p className="dialog__time">{project.time}</p>}
              <p className="dialog__desc">{project.description}</p>

              {project.tags.length > 0 && (
                <div className="dialog__group">
                  <h3>Tags</h3>
                  <ul className="chips">{project.tags.map((t) => <li key={t}>{t}</li>)}</ul>
                </div>
              )}
              {project.tech.length > 0 && (
                <div className="dialog__group">
                  <h3>{isWeb(project) ? "Stack" : "Built with"}</h3>
                  <ul className="chips chips--quiet">{project.tech.map((t) => <li key={t}>{t}</li>)}</ul>
                </div>
              )}

              <div className="dialog__links">
                {project.buttons.map((b, i) => (
                  <a key={b.text} className={`button${i === 0 ? " button--primary" : ""}`} href={b.href} target="_blank" rel="noreferrer">
                    <Icon name={iconFor(b.text)} />
                    {b.text === "Steam" ? "View on Steam" : b.text}
                  </a>
                ))}
              </div>
            </article>
          </div>
        </div>
      )}
    </dialog>
  );
}
