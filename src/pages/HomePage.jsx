import { Link } from "react-router-dom";
import ScrollReveal from "../components/ScrollReveal";
import Seo from "../components/Seo";
import projectImage1 from "../assets/project-1.jpg";
import {
  homeSequence,
  projectCards,
  seo,
  services,
  signatureNotes,
} from "../data/siteContent";

export default function HomePage() {
  const featuredProject = projectCards[0];

  return (
    <>
      <Seo {...seo.home} />

      <section className="cinema-hero" aria-label="Ishaara Events introduction">
        <video
          autoPlay
          className="cinema-video"
          loop
          muted
          playsInline
          src="/hero-video.mp4"
        />
      </section>

      <section className="home-introduction">
        <ScrollReveal className="introduction-copy introduction-copy-full">
          <h1>Welcome to Ishaara Events</h1>
          <p>
            The earlier site spoke about turnkey support across destination
            curation, event management, planning, budgeting, consulting, and
            bespoke decoration. This new direction holds the same meaning, but
            presents it with more atmosphere, restraint, and luxury.
          </p>
          <div className="hero-actions">
            <Link className="button button-solid" to="/contact">
              Begin your celebration
            </Link>
            <Link className="button button-ghost" to="/projects">
              Explore the portfolio
            </Link>
          </div>
        </ScrollReveal>
      </section>

      <section className="sequence-wrap">
        {homeSequence.map((item, index) => (
          <ScrollReveal className="sequence-row" key={item.title}>
            <span className="sequence-number">
              {String(index + 1).padStart(2, "0")}
            </span>
            <h2>{item.title}</h2>
            <p>{item.copy}</p>
          </ScrollReveal>
        ))}
      </section>

      <section className="immersive-band">
        <ScrollReveal className="immersive-copy">
          <p className="eyebrow">Signature experiences</p>
          <h2>Celebrations come in all sizes.</h2>
          {signatureNotes.map((note) => (
            <p key={note}>{note}</p>
          ))}
        </ScrollReveal>

        <div className="immersive-art" aria-hidden="true" />
      </section>

      <section className="project-ribbon">
        <div className="section-heading project-heading">
          <p className="eyebrow">Selected projects</p>
          <h2>Selected Projects</h2>
        </div>

        <ScrollReveal className="portfolio-feature-card">
          <Link
            className="portfolio-feature-link"
            to={`/projects/${featuredProject.slug}`}
            style={{ backgroundImage: `url(${projectImage1})` }}
          >
            <div className="portfolio-feature-overlay">
              <h3>{featuredProject.title}</h3>
              <p>{featuredProject.description}</p>
              <span className="portfolio-feature-cta">VIEW PROJECT</span>
            </div>
          </Link>
        </ScrollReveal>
      </section>

      <section className="services-theater">
        <ScrollReveal className="services-theater-copy">
          <p className="eyebrow">What we offer</p>
          <h2>Planning, curation, design, and graceful execution.</h2>
        </ScrollReveal>

        <div className="service-theater-list">
          {services.slice(0, 4).map((service) => (
            <ScrollReveal className="service-theater-item" key={service.title}>
              <h3>{service.title}</h3>
              <p>{service.points[0]}</p>
            </ScrollReveal>
          ))}
        </div>
      </section>
    </>
  );
}
