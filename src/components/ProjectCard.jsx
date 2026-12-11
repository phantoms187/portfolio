export default function ProjectCard({ project }) {
  return (
    <article
      className={`project-card${project.featured ? " project-card--featured" : ""}`}
      data-project={project.id}
    >
      {project.featured ? <p className="project-kicker">Featured</p> : null}
      <h3>{project.title}</h3>
      <p className="project-description">{project.description}</p>
      <ul className="project-links">
        {project.links.map((link) => (
          <li key={link.href}>
            <a href={link.href} target="_blank" rel="noreferrer">
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </article>
  );
}
