import { createFileRoute } from "@tanstack/react-router";

import Navbar from "@/components/portfolio/Navbar/Navbar";
import Hero from "@/components/portfolio/Hero/Hero";
import About from "@/components/portfolio/About/About";
import Gallery from "@/components/portfolio/Gallery/Gallery";
import Services from "@/components/portfolio/Services/Services";
import Testimonials from "@/components/portfolio/Testimonials/Testimonials";
import Contact from "@/components/portfolio/Contact/Contact";
import Footer from "@/components/portfolio/Footer/Footer";

import "@/styles/portfolio.css";

const title = "Tusar Chandra — Photographer | Portraits, Weddings & Street";
const description =
  "Portfolio of Tusar Chandra, a Dhaka-based photographer capturing portraits, weddings, nature and street stories in natural light.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

/** Single-page portfolio: all sections stacked with smooth-scroll nav. */
function Index() {
  return (
    <div className="portfolio">
      <Navbar />
      <main>
        <Hero />
        <Gallery />
        <About />
        <Services />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
