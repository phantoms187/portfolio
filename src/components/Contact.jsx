import { site } from "../data/site.js";

export default function Contact() {
  return (
    <section id="contact" className="section" aria-labelledby="contact-heading">
      <div className="section-heading">
        <h2 id="contact-heading">Contact</h2>
      </div>
      <div className="contact-panel">
        <p className="contact-secondary">
          Email:{" "}
          <a className="contact-email" href={`mailto:${site.email}`}>
            {site.email}
          </a>
        </p>
        <p className="contact-secondary">
          Mobile:{" "}
          <a href={site.phoneHref}>{site.phone}</a>
        </p>
        <p className="contact-secondary">
          GitHub:{" "}
          <a href={site.github} target="_blank" rel="noreferrer">
            github.com/{site.githubHandle}
          </a>
        </p>
        <p className="contact-secondary">
          Portfolio:{" "}
          <a href={site.website} target="_blank" rel="noreferrer">
            {site.websiteLabel}
          </a>
        </p>
        <p className="contact-secondary">
          LinkedIn:{" "}
          <a href={site.linkedin} target="_blank" rel="noreferrer">
            linkedin.com/in/{site.linkedinHandle}
          </a>
        </p>
        <p className="contact-secondary">
          <a href={site.resumeHref} download={site.resumeFileName}>
            Download resume
          </a>
        </p>
      </div>
    </section>
  );
}
