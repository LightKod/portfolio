import timeline from "../data/timelineData";

const entries = timeline.filter((item) => !item.isArrow).reverse();

export default function Experience() {
  return (
    <section className="section" id="experience" aria-labelledby="experience-title">
      <header className="section__head" data-reveal>
        <p className="section__index">02</p>
        <h2 id="experience-title">Experience</h2>
      </header>

      <ol className="timeline">
        {entries.map((item, i) => {
          const [title, place] = item.text.split(" @ ");
          return (
            <li key={item.text} className="timeline__item" data-reveal style={{ "--delay": `${i * 60}ms` }}>
              <p className="timeline__date">{item.date}</p>
              <div className="timeline__body">
                <span className={`badge badge--${item.type.toLowerCase()}`}>{item.type === "CAREER" ? "Work" : "Education"}</span>
                <h3>
                  {title}
                  {place && <span className="timeline__place"> @ {place}</span>}
                </h3>
                <p>{item.description}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
