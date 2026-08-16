import { contact, socials } from "@/data/siteData";
import { useReveal } from "../hooks/useReveal";
import "./Contact.css";

/** Display-only contact block: mailto / tel links + socials. No form. */
export default function Contact() {
  const { ref, visible } = useReveal();

  return (
    <section className="pf-section cnt" id="contact">
      <div ref={ref} className={`pf-container pf-reveal ${visible ? "is-visible" : ""}`}>
        <p className="pf-eyebrow">Contact</p>
        <h2 className="cnt__headline">Let&rsquo;s make something worth keeping.</h2>
        <p className="pf-lead">{contact.note}</p>

        <div className="cnt__grid">
          <a className="cnt__item" href={`mailto:${contact.email}`}>
            <span className="cnt__label">Email</span>
            <span className="cnt__value">{contact.email}</span>
          </a>

          <a className="cnt__item" href={`tel:${contact.phone.replace(/\s/g, "")}`}>
            <span className="cnt__label">Phone</span>
            <span className="cnt__value">{contact.phone}</span>
          </a>

          <div className="cnt__item cnt__item--static">
            <span className="cnt__label">Based in</span>
            <span className="cnt__value">{contact.location}</span>
          </div>
        </div>

        <ul className="cnt__socials">
          {socials.map((s) => (
            <li key={s.label}>
              <a href={s.href} target="_blank" rel="noreferrer noopener">
                {s.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
