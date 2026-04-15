import PageHero from "../components/PageHero";
import ScrollReveal from "../components/ScrollReveal";
import Seo from "../components/Seo";
import { seo, services } from "../data/siteContent";

export default function ServicesPage() {
  return (
    <>
      <Seo {...seo.services} />
      <PageHero
        eyebrow="Services"
        title="A planning framework designed for elegant, high-touch events."
        copy="Turnkey support remains the heart of the offer. The difference in this version is tone: less brochure, more editorial hospitality."
      />

      <section className="services-editorial">
        {services.map((service) => (
          <ScrollReveal className="service-editorial-row" key={service.title}>
            <h2>{service.title}</h2>
            <div>
              {service.points.map((point) => (
                <p key={point}>{point}</p>
              ))}
            </div>
          </ScrollReveal>
        ))}
      </section>
    </>
  );
}
