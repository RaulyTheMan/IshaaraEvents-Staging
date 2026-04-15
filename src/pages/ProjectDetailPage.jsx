import { Link, Navigate, useParams } from "react-router-dom";
import ScrollReveal from "../components/ScrollReveal";
import Seo from "../components/Seo";
import {
  getProjectBySlug,
  projectCards,
  projectDetailSections,
} from "../data/siteContent";

export default function ProjectDetailPage() {
  const { slug } = useParams();
  const project = getProjectBySlug(slug);

  if (!project) {
    return <Navigate to="/projects" replace />;
  }

  const relatedProjects = projectCards
    .filter((item) => item.slug !== project.slug)
    .slice(0, 3);

  return (
    <>
      <Seo
        title={`${project.title} | Ishaara Events Portfolio`}
        description={`${project.title} in ${project.category}. Explore the Ishaara Events project story, gallery moments, and celebration film placeholders.`}
      />

      <section className="project-detail-hero">
        <div className="project-detail-topline">
          <p className="eyebrow">Projects</p>
          <Link className="inline-link" to="/projects">
            Back to portfolio
          </Link>
        </div>

        <h1>{project.title}</h1>
        <p className="project-detail-location">{project.category}</p>
        <p className="project-detail-overview">{project.overview}</p>
      </section>

      <section className="project-media-stage">
        <ScrollReveal className="project-stage-primary">
          <div className="project-stage-art art-1" />
        </ScrollReveal>

        <div className="project-stage-stack">
          <ScrollReveal className="project-stage-secondary">
            <div className="project-stage-art art-2" />
          </ScrollReveal>
          <ScrollReveal className="project-stage-secondary">
            <div className="project-stage-art art-3" />
          </ScrollReveal>
        </div>
      </section>

      <section className="project-story-grid">
        {projectDetailSections.map((section, index) => (
          <ScrollReveal className="project-story-card" key={section.title}>
            <p className="eyebrow">
              {String(index + 1).padStart(2, "0")} {section.title}
            </p>
            <h2>{section.title}</h2>
            <p>{section.description}</p>
          </ScrollReveal>
        ))}
      </section>

      <section className="project-gallery-grid">
        {[1, 2, 3, 4, 5, 6].map((item) => (
          <ScrollReveal className="project-gallery-tile" key={item}>
            <div className={`project-gallery-art art-${((item - 1) % 4) + 1}`} />
          </ScrollReveal>
        ))}
      </section>

      <section className="project-video-panel">
        <ScrollReveal className="project-video-copy">
          <p className="eyebrow">Films</p>
          <h2>Dedicated video area for teaser films, walkthrough edits, and event reels.</h2>
          <p>
            This project page is now structured to hold multiple images and
            videos for each wedding or event. Once you share the actual media,
            we can replace these placeholders with a proper gallery and embedded
            films.
          </p>
        </ScrollReveal>

        <ScrollReveal className="project-video-placeholder">
          <span>Video placeholder</span>
        </ScrollReveal>
      </section>

      <section className="related-projects">
        <div className="section-heading">
          <p className="eyebrow">More from the portfolio</p>
          <h2>Continue exploring</h2>
        </div>

        <div className="related-projects-grid">
          {relatedProjects.map((item, index) => (
            <ScrollReveal className="related-project-card" key={item.slug}>
              <div className={`related-project-art art-${(index % 4) + 1}`} />
              <div className="related-project-copy">
                <p>{item.category}</p>
                <h3>{item.title}</h3>
                <Link className="inline-link" to={`/projects/${item.slug}`}>
                  View project
                </Link>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </section>
    </>
  );
}
