import { useEffect } from "react";

/** Simple modal viewer — plain React state, keyboard + scroll lock. */
export default function Lightbox({ images, index, onClose, onPrev, onNext }) {
  const image = images[index];

  // Keyboard controls: Esc closes, arrows navigate.
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") onPrev();
      if (e.key === "ArrowRight") onNext();
    };
    window.addEventListener("keydown", onKey);

    // Lock page scroll while the modal is open.
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose, onPrev, onNext]);

  if (!image) return null;

  return (
    <div className="lb" role="dialog" aria-modal="true" aria-label={image.title} onClick={onClose}>
      <button type="button" className="lb__close" onClick={onClose} aria-label="Close">
        ×
      </button>

      <button
        type="button"
        className="lb__nav lb__nav--prev"
        onClick={(e) => {
          e.stopPropagation();
          onPrev();
        }}
        aria-label="Previous image"
      >
        ‹
      </button>

      <figure className="lb__figure" onClick={(e) => e.stopPropagation()}>
        <div className="lb__media">
          {image.src ? (
            <img src={image.src} alt={image.alt} />
          ) : (
            <div className="pf-placeholder">{image.title} — add link</div>
          )}
        </div>
        <figcaption className="lb__caption">
          <span className="lb__cat">{image.category}</span>
          <span className="lb__title">{image.title}</span>
          <span className="lb__count">
            {index + 1} / {images.length}
          </span>
        </figcaption>
      </figure>

      <button
        type="button"
        className="lb__nav lb__nav--next"
        onClick={(e) => {
          e.stopPropagation();
          onNext();
        }}
        aria-label="Next image"
      >
        ›
      </button>
    </div>
  );
}
