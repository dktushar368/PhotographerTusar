/**
 * Site content
 * -------------------------------------------------------------
 * All editable copy lives here: hero, about, services, testimonials,
 * contact details and social links. Change text in one place.
 */

export const site = {
  name: "Tusar Chandra",
  role: "Photographer",
  tagline: "Capturing Moments, Framing Stories",
  /** Paste your hero background image link here */
  heroImage: "https://i.ibb.co.com/GvkcrJCM/IMG-6663-jpg.jpg",
  /** Paste your portrait image link here */
  portraitImage: "https://i.ibb.co.com/8ndcmvPK/DSC00406-jpg.jpg",
};

export const about = {
  heading: "About",
  lead: "I photograph people the way they actually are — unguarded, in motion, in the light they happen to be standing in.",
  paragraphs: [
    "Based in Dhaka and working wherever the story leads, I have spent the last decade making photographs of weddings, portraits, streets and quiet landscapes. My approach is simple: stay patient, stay close, and wait for the moment that means something.",
    "I shoot mostly natural light, favour deep shadows over flat brightness, and edit with restraint. The goal is never a perfect picture — it is a true one you will still want to look at in twenty years.",
  ],
  philosophy: "Light first. Emotion always. Everything else is technique.",
  stats: [
    { value: "10+", label: "Years behind the lens" },
    { value: "400+", label: "Stories delivered" },
    { value: "12", label: "Published features" },
  ],
};

export const services = [
  {
    title: "Portrait Sessions",
    description:
      "Editorial and personal portraits, shot on location or in studio. One to two hours, fully guided if posing is not your thing.",
    detail: "Studio / On location",
  },
  {
    title: "Weddings",
    description:
      "Full-day documentary coverage from the getting-ready quiet to the last dance. Candid first, formals when they matter.",
    detail: "Full day / Half day",
  },
  {
    title: "Nature & Travel",
    description:
      "Landscape and travel commissions for brands, publications and print collectors. Available for multi-day expeditions.",
    detail: "Commission / Prints",
  },
  {
    title: "Street & Documentary",
    description:
      "Long-form visual storytelling for magazines, NGOs and personal projects. Observational, unstaged, honest.",
    detail: "Editorial / Personal",
  },
];

export const testimonials = [
  {
    quote:
      "Tusar disappeared into our wedding day and came back with photographs that felt like memories, not poses. We still find new details in them.",
    name: "Ananya & Rifat",
    role: "Wedding, Sylhet",
  },
  {
    quote:
      "I hate being photographed. Two hours later I had a set of portraits I actually use everywhere. He makes the camera stop mattering.",
    name: "Maria Haque",
    role: "Portrait Session",
  },
  {
    quote:
      "He delivered a documentary series on a tight deadline that our editors ran almost frame for frame. Rare eye, rarer reliability.",
    name: "Daniel Okoye",
    role: "Photo Editor, Northline",
  },
];

export const contact = {
  email: "hello@tusarchandra.com",
  phone: "+880 1700 000000",
  location: "Dhaka, Bangladesh — available worldwide",
  note: "Currently booking sessions and commissions. Tell me the date, the place and the story.",
};

export const socials = [
  { label: "Instagram", href: "https://instagram.com" },
  { label: "Behance", href: "https://behance.net" },
  { label: "500px", href: "https://500px.com" },
  { label: "LinkedIn", href: "https://linkedin.com" },
];

/** Sections used by the navbar for smooth-scroll navigation */
export const navLinks = [
  { id: "work", label: "Work" },
  { id: "about", label: "About" },
  { id: "services", label: "Services" },
  { id: "testimonials", label: "Words" },
  { id: "contact", label: "Contact" },
];
