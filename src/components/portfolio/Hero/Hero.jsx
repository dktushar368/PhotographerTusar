import { site } from "@/data/siteData";
import "./Hero.css";

/** Full-screen intro with name, tagline and scroll indicator. */
export default function Hero() {
  const scrollToWork = () =>
    document.getElementById("work")?.scrollIntoView({ behavior: "smooth" });

  return (
    <section className="hero" id="top">
      {/* Background image — paste your link into site.heroImage */}
      <div className="hero__media">
        {site.heroImage ? (
          <img src={site.heroImage} alt="" className="hero__img" />
        ) : (
          <div className="pf-placeholder">Hero image — add link in siteData</div>
        )}
        <div className="hero__scrim" />
      </div>

      <div className="hero__content">
        <p className="hero__eyebrow">{site.role} · Dhaka</p>
        <h1 className="hero__name">{site.name}</h1>
        <p className="hero__tagline">{site.tagline}</p>
      </div>

      <button type="button" className="hero__scroll" onClick={scrollToWork}>
        <span>Scroll</span>
        <span className="hero__scroll-line" />
      </button>
    </section>
  );
}
