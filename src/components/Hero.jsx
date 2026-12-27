import { site } from "../data/site.js";

export default function Hero() {
  return (
    <section id="top" className="hero" aria-labelledby="hero-heading">
      <div className="hero-intro">
        <figure className="portrait-frame">
          <img
            src="/david-w-davis.jpg"
            alt="David W. Davis"
            width="1024"
            height="736"
          />
        </figure>
        <div className="hero-copy">
          <p className="eyebrow">{site.title}</p>
          <h1 id="hero-heading">{site.name}</h1>
          <p className="lede">{site.summary}</p>
          <div className="hero-actions">
            <a className="button button--primary" href="#experience">
              View experience
            </a>
            <a className="button button--ghost" href={site.resumeHref} download={site.resumeFileName}>
              Download resume
            </a>
            <a className="button button--ghost" href="#work">
              Habit project
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
