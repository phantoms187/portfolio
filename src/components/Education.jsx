import { education } from "../data/experience.js";

export default function Education() {
  return (
    <section id="education" className="section" aria-labelledby="education-heading">
      <div className="section-heading">
        <h2 id="education-heading">Education</h2>
      </div>
      <ul className="education-list">
        {education.map((item) => (
          <li key={item.id} className="education-card">
            <p className="experience-dates">{item.year}</p>
            <h3>{item.degree}</h3>
            <p>{item.school}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
