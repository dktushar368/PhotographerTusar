import { services } from "@/data/siteData";
import { useReveal } from "../hooks/useReveal";
import "./Services.css";

/** Four service cards describing what is offered. */
export default function Services() {
  const { ref, visible } = useReveal();

  return (
    <section className="pf-section svc" id="services">
      <div ref={ref} className={`pf-container pf-reveal ${visible ? "is-visible" : ""}`}>
        <p className="pf-eyebrow">Services</p>
        <h2 className="pf-title">What I shoot</h2>
        <p className="pf-lead">
          Every commission starts with a conversation about the story you want kept.
        </p>

        <div className="svc__grid">
          {services.map((service, i) => (
            <article key={service.title} className="svc__card">
              <span className="svc__index">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="svc__title">{service.title}</h3>
              <p className="svc__desc">{service.description}</p>
              <span className="svc__detail">{service.detail}</span>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
