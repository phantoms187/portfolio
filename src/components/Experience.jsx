import { experience } from "../data/experience.js";

export default function Experience() {
  return (
    <section id="experience" className="section" aria-labelledby="experience-heading">
      <div className="section-heading">
        <h2 id="experience-heading">Experience</h2>
        <p>
          Work history from the resume, with Alterra Mountain Company and Amazon
          as the core software roles.
        </p>
      </div>
      <ol className="experience-list">
        {experience.map((job) => (
          <li key={job.id} className="experience-card">
            <div className="experience-card__meta">
              <p className="experience-dates">{job.dates}</p>
              <h3>{job.role}</h3>
              <p className="experience-company">{job.company}</p>
            </div>
            <ul className="experience-highlights">
              {job.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </section>
  );
}
