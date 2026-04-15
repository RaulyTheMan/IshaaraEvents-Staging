import { Link } from "react-router-dom";
import PageHero from "../components/PageHero";
import ScrollReveal from "../components/ScrollReveal";
import Seo from "../components/Seo";
import { projectCards, seo } from "../data/siteContent";
import projectImage1 from "../assets/project-1.jpg";
import projectImage2 from "../assets/project-2.jpg";
import projectImage3 from "../assets/project-3.jpg";
import projectImage4 from "../assets/project-4.jpg";
import projectImage5 from "../assets/project-5.jpg";
import projectImage6 from "../assets/project-6.jpg";

const projectImages = [
  projectImage1,
  projectImage2,
  projectImage3,
  projectImage4,
  projectImage5,
  projectImage6,
];

export default function ProjectsPage() {
  return (
    <>
      <Seo {...seo.projects} />
      <PageHero eyebrow="Projects" title="Portfolio" copy="" />

      <section className="project-ribbon project-page-ribbon">
        <div className="project-ribbon-list">
          {projectCards.map((project, index) => (
            <ScrollReveal key={project.title}>
              <Link
                className="portfolio-feature-link project-list-banner"
                to={`/projects/${project.slug}`}
                style={{
                  backgroundImage: `url(${projectImages[index % projectImages.length]})`,
                }}
              >
                <div className="portfolio-feature-overlay">
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  <span className="portfolio-feature-cta">VIEW PROJECT</span>
                </div>
              </Link>
            </ScrollReveal>
          ))}
        </div>
      </section>
    </>
  );
}
