export default function ProjectCard({ project }) {
  const headingId = `${project.id}-heading`;

  return (
    <article
      className={`project-card${project.featured ? " project-card--featured" : ""}`}
      data-project={project.id}
      aria-labelledby={headingId}
    >
      {project.featured ? (
        <p className="project-kicker">Featured project from the resume</p>
      ) : null}
      <h3 id={headingId}>{project.title}</h3>
      <p className="project-description">{project.description}</p>
      {project.summary ? <p className="project-summary">{project.summary}</p> : null}
      {project.details?.length ? (
        <ul className="project-details">
          {project.details.map((detail) => (
            <li key={detail}>{detail}</li>
          ))}
        </ul>
      ) : null}
      {project.stack?.length ? (
        <ul className="stack-list" aria-label={`${project.title} stack`}>
          {project.stack.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      ) : null}
      <ul className="project-links">
        {project.links.map((link) => (
          <li key={link.href}>
            <a href={link.href} target="_blank" rel="noreferrer">
              {link.label}
            </a>
          </li>
        ))}
      </ul>
      {project.note ? <p className="project-note">{project.note}</p> : null}
    </article>
  );
}
