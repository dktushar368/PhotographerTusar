# Tusar Chandra — Photographer Portfolio (Single Page)

A dark, moody, image-first one-page portfolio. Pure frontend: no backend, no form submissions.

## Sections (in order)

1. **Navbar** — fixed, transparent over hero, turns to solid charcoal on scroll. Logo wordmark "Tusar Chandra", smooth-scroll links (Work, About, Services, Contact), mobile hamburger menu.
2. **Hero** — full-screen background image placeholder, serif name, tagline "Capturing Moments, Framing Stories", animated scroll-down indicator.
3. **About** — portrait placeholder on one side, short bio + philosophy on the other, plus small stats (years shooting, shoots delivered, awards).
4. **Gallery** — category filter buttons (All / Portrait / Wedding / Nature / Street / Events), masonry-style grid, hover caption overlay, click opens lightbox.
5. **Lightbox** — modal with prev/next, close, keyboard support (Esc / arrows), caption + category.
6. **Services** — 4 service cards (Portrait, Wedding, Nature/Travel, Street/Documentary) with short descriptions.
7. **Testimonials** — 3 quote cards with client name/role.
8. **Contact** — email (mailto), phone (tel), location, social links. Display only, no form.
9. **Footer** — copyright, social links, back-to-top.

## Extras worth adding (beyond your list)

- Scroll-reveal fade-in animation via a small reusable `useReveal` hook (IntersectionObserver).
- Keyboard + body-scroll-lock handling in the lightbox.
- Image placeholders that render a graceful "add your image" state when the src is empty, so the layout never breaks before you paste links.
- All content (bio text, services, testimonials, contact details, socials) centralized in `src/data/` so you can edit copy in one place.

## Technical notes

The project runs on TanStack Start (React 19 + Vite), so there is no `public/index.html`, `index.jsx`, or `App.jsx` — the page mounts through the existing route file. Everything else follows your structure:

```text
src/
  routes/index.tsx            -> renders <Portfolio /> + page <head> SEO
  styles/portfolio.css        -> global CSS variables (colors, fonts, spacing)
  components/portfolio/
    Navbar/{Navbar.jsx,Navbar.css}
    Hero/{Hero.jsx,Hero.css}
    About/{About.jsx,About.css}
    Gallery/{Gallery.jsx,GalleryItem.jsx,Lightbox.jsx,Gallery.css}
    Services/{Services.jsx,Services.css}
    Testimonials/{Testimonials.jsx,Testimonials.css}
    Contact/{Contact.jsx,Contact.css}
    Footer/{Footer.jsx,Footer.css}
    hooks/useReveal.js
  data/
    galleryData.js            -> { id, src: "", category, title, alt }
    siteData.js               -> bio, services, testimonials, contact, socials
```

- Plain CSS files imported per component (no Tailwind classes in these components), theme driven by CSS variables: `--bg`, `--surface`, `--text`, `--muted`, `--accent`, `--font-serif`, `--font-sans`.
- Fonts (Playfair Display + Inter) loaded via a `<link>` in the root route head, not a CSS `@import`.
- React function components with hooks only: `useState` for filter/lightbox/menu, `useEffect` for scroll + keyboard listeners.
- Every `src` in `galleryData.js` ships as an empty string with a comment showing where to paste your link.
- Code commented in clear English throughout.
