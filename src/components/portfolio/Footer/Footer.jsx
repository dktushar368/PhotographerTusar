import { site, socials } from "@/data/siteData";
import "./Footer.css";

/** Copyright, social links and back-to-top. */
export default function Footer() {
  const year = new Date().getFullYear();

  const toTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="ftr">
      <div className="pf-container ftr__inner">
        <p className="ftr__copy">
          © {year} {site.name}. All photographs are the property of the artist.
        </p>

        <ul className="ftr__socials">
          {socials.map((s) => (
            <li key={s.label}>
              <a href={s.href} target="_blank" rel="noreferrer noopener">
                {s.label}
              </a>
            </li>
          ))}
        </ul>

        <button type="button" className="ftr__top" onClick={toTop}>
          Back to top ↑
        </button>
      </div>
    </footer>
  );
}
