# Tusar Chandra Portfolio

Create a single-page photographer portfolio website for "Tusar Chandra" using 

React + HTML + CSS only (no backend, no forms that submit data, pure frontend).

Design direction:

- Aesthetic, minimal, dark & moody theme (photography-focused sites usually work 

  best with black/charcoal backgrounds + high contrast image display)

- Typography: elegant serif for name/headings (e.g. Playfair Display / Cormorant) 

  + clean sans-serif for body text (e.g. Inter / Poppins)

- Generous whitespace, image-first layout, subtle fade-in/scroll animations

- Fully responsive (mobile, tablet, desktop)

Sections needed:

1. Hero Section — Full-screen intro with "Tusar Chandra" name, tagline 

   (e.g. "Capturing Moments, Framing Stories"), background image placeholder, 

   scroll-down indicator

2. About Section — Short bio, photographer's portrait placeholder, philosophy/style

3. Portfolio/Gallery Section — Grid/masonry layout with image placeholders 

   (use empty <img src=""> or placeholder divs so I can paste my own image links later), 

   category filter buttons (Portrait / Wedding / Nature / Street etc.)

4. Services Section (optional) — What kind of photography services offered

5. Testimonials Section (optional)

6. Contact Section — Just display email, phone, social media icons/links 

   (no working form submission, just UI / mailto link)

7. Footer — Copyright, social links

Technical requirements:

- React functional components with hooks (useState for gallery filter/lightbox)

- Component-based structure (separate components per section)

- CSS Modules or plain CSS (no Tailwind unless specified) with CSS variables for 

  theme colors/fonts

- Image lightbox on click (simple modal, no external heavy library — plain React state)

- Smooth scroll navigation with a fixed/sticky navbar

- All image sources left as placeholder variables/empty strings so I can manually 

  insert my own image links

- Clean, well-commented code   tusar-portfolio/

│

├── public/

│   └── index.html

│

├── src/

│   ├── App.jsx

│   ├── index.jsx

│   ├── index.css                 (global styles, CSS variables, fonts)

│   │

│   ├── components/

│   │   ├── Navbar/

│   │   │   ├── Navbar.jsx

│   │   │   └── Navbar.css

│   │   │

│   │   ├── Hero/

│   │   │   ├── Hero.jsx

│   │   │   └── Hero.css

│   │   │

│   │   ├── About/

│   │   │   ├── About.jsx

│   │   │   └── About.css

│   │   │

│   │   ├── Gallery/

│   │   │   ├── Gallery.jsx        (filter buttons + grid)

│   │   │   ├── GalleryItem.jsx    (single image card)

│   │   │   ├── Lightbox.jsx       (modal viewer)

│   │   │   └── Gallery.css

│   │   │

│   │   ├── Services/              (optional)

│   │   │   ├── Services.jsx

│   │   │   └── Services.css

│   │   │

│   │   ├── Testimonials/          (optional)

│   │   │   ├── Testimonials.jsx

│   │   │   └── Testimonials.css

│   │   │

│   │   ├── Contact/

│   │   │   ├── Contact.jsx

│   │   │   └── Contact.css

│   │   │

│   │   └── Footer/

│   │       ├── Footer.jsx

│   │       └── Footer.css

│   │

│   └── data/

│       └── galleryData.js         (image links + category + alt text — 

                                     আরও কি কি যুক্ত করলে ভালো হবে সেভাবেই করে দাও

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/1b7e9d5b-5838-426c-b923-0974269d2257).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
