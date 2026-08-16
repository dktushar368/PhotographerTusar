import { useMemo, useState } from "react";
import { categories, galleryData } from "@/data/galleryData";
import { useReveal } from "../hooks/useReveal";
import GalleryItem from "./GalleryItem";
import Lightbox from "./Lightbox";
import "./Gallery.css";

const FILTERS = ["All", ...categories];

/** Filterable masonry grid + lightbox, driven entirely by useState. */
export default function Gallery() {
  const [filter, setFilter] = useState("All");
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const { ref, visible } = useReveal(0.05);

  // Visible images for the active filter.
  const images = useMemo(
    () => (filter === "All" ? galleryData : galleryData.filter((i) => i.category === filter)),
    [filter],
  );

  const close = () => setLightboxIndex(null);
  const prev = () =>
    setLightboxIndex((i) => (i === null ? i : (i - 1 + images.length) % images.length));
  const next = () => setLightboxIndex((i) => (i === null ? i : (i + 1) % images.length));

  return (
    <section className="pf-section gal" id="work">
      <div
        ref={ref}
        className={`pf-container pf-reveal ${visible ? "is-visible" : ""}`}
      >
        <header className="gal__head">
          <div>
            <p className="pf-eyebrow">Selected Work</p>
            <h2 className="pf-title">Portfolio</h2>
          </div>

          {/* Category filters */}
          <div className="gal__filters" role="tablist" aria-label="Filter portfolio">
            {FILTERS.map((f) => (
              <button
                key={f}
                type="button"
                role="tab"
                aria-selected={filter === f}
                className={`gal__filter ${filter === f ? "is-active" : ""}`}
                onClick={() => {
                  setFilter(f);
                  setLightboxIndex(null);
                }}
              >
                {f}
              </button>
            ))}
          </div>
        </header>

        <div className="gal__grid">
          {images.map((image, i) => (
            <GalleryItem key={image.id} image={image} onOpen={() => setLightboxIndex(i)} />
          ))}
        </div>
      </div>

      {lightboxIndex !== null && (
        <Lightbox
          images={images}
          index={lightboxIndex}
          onClose={close}
          onPrev={prev}
          onNext={next}
        />
      )}
    </section>
  );
}
