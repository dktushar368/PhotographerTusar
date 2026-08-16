import { about, site } from "@/data/siteData";
import { useReveal } from "../hooks/useReveal";
import "./About.css";

/** Bio + portrait placeholder + philosophy line + stats. */
export default function About() {
  const { ref, visible } = useReveal();

  return (
    <section className="pf-section about" id="about">
      <div
        ref={ref}
        className={`pf-container about__grid pf-reveal ${visible ? "is-visible" : ""}`}
      >
        {/* Portrait — paste your link into site.portraitImage */}
        <figure className="about__portrait">
          {site.portraitImage ? (
            <img src={site.portraitImage} alt={`${site.name}, photographer`} />
          ) : (
            <div className="pf-placeholder">Portrait — add link in siteData</div>
          )}
        </figure>

        <div className="about__text">
          <p className="pf-eyebrow">{about.heading}</p>
          <h2 className="pf-title">{about.lead}</h2>

          {about.paragraphs.map((p) => (
            <p key={p.slice(0, 24)} className="about__para">
              {p}
            </p>
          ))}

          <blockquote className="about__philosophy">{about.philosophy}</blockquote>

          <ul className="about__stats">
            {about.stats.map((stat) => (
              <li key={stat.label}>
                <span className="about__stat-value">{stat.value}</span>
                <span className="about__stat-label">{stat.label}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
