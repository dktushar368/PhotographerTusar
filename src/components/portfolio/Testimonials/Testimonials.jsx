import { testimonials } from "@/data/siteData";
import { useReveal } from "../hooks/useReveal";
import "./Testimonials.css";

/** Three client quotes. */
export default function Testimonials() {
  const { ref, visible } = useReveal();

  return (
    <section className="pf-section tst" id="testimonials">
      <div ref={ref} className={`pf-container pf-reveal ${visible ? "is-visible" : ""}`}>
        <p className="pf-eyebrow">Kind Words</p>
        <h2 className="pf-title">From the people in the frame</h2>

        <div className="tst__grid">
          {testimonials.map((t) => (
            <figure key={t.name} className="tst__card">
              <span className="tst__mark">&ldquo;</span>
              <blockquote className="tst__quote">{t.quote}</blockquote>
              <figcaption className="tst__by">
                <span className="tst__name">{t.name}</span>
                <span className="tst__role">{t.role}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
