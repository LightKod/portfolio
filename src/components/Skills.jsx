import skills from "../data/skillsData";

export default function Skills() {
  return (
    <section className="section" id="skills" aria-labelledby="skills-title">
      <header className="section__head" data-reveal>
        <p className="section__index">03</p>
        <h2 id="skills-title">Skills</h2>
      </header>

      <div className="skills" data-reveal>
        {Object.entries(skills).map(([group, items]) => (
          <div key={group} className="skills__group">
            <h3>{group}</h3>
            <ul>
              {items.map((skill) => <li key={skill}>{skill}</li>)}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
