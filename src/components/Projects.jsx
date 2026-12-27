import { projects } from "../data/projects.js";
import ProjectCard from "./ProjectCard.jsx";

export default function Projects() {
  return (
    <section id="work" className="section" aria-labelledby="work-heading">
      <div className="section-heading">
        <h2 id="work-heading">Selected work</h2>
        <p>
          Habit is the selected project on the resume: a daily planner with a
          React web app and a Kotlin Android client sharing a Rails API and
          PostgreSQL database.
        </p>
      </div>
      <div className="project-grid">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </section>
  );
}
