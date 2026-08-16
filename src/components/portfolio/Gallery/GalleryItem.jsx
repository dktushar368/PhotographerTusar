
/** Single gallery card. Renders a placeholder frame when src is empty. */
export default function GalleryItem({ image, onOpen }) {
  return (
    <button
      type="button"
      className={`gal__item gal__item--${image.size ?? "normal"}`}
      onClick={onOpen}
      aria-label={`Open ${image.title}`}
    >
      <div className="gal__frame">
        {image.src ? (
          <img src={image.src} alt={image.alt} loading="lazy" />
        ) : (
          <div className="pf-placeholder">{image.title} — add link</div>
        )}
      </div>

      <div className="gal__overlay">
        <span className="gal__cat">{image.category}</span>
        <span className="gal__name">{image.title}</span>
      </div>
    </button>
  );
}
