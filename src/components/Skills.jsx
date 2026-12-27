import { skillGroups } from "../data/skills.js";

export default function Skills() {
  return (
    <section id="skills" className="section" aria-labelledby="skills-heading">
      <div className="section-heading">
        <h2 id="skills-heading">Skills</h2>
        <p>Technical skills listed on the resume, grouped the same way.</p>
      </div>
      <dl className="skill-groups">
        {skillGroups.map((group) => (
          <div key={group.id} className="skill-group">
            <dt>{group.label}</dt>
            <dd>
              <ul className="stack-list">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
