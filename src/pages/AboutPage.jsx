import PageHero from "../components/PageHero";
import ScrollReveal from "../components/ScrollReveal";
import Seo from "../components/Seo";
import { aboutMoments, seo } from "../data/siteContent";

export default function AboutPage() {
  return (
    <>
      <Seo {...seo.about} />
      <PageHero
        eyebrow="About"
        title="An events studio built around beauty, clarity, and emotional ease."
        copy="The studio approach is simple: create spaces that feel meaningful, and support them with planning strong enough to make the experience feel effortless."
      />

      <section className="about-editorial">
        <ScrollReveal className="about-monolith">
          <p className="eyebrow">Our philosophy</p>
          <h2>Design should be intentional. Planning should feel effortless.</h2>
        </ScrollReveal>

        <div className="about-columns">
          {aboutMoments.map((moment) => (
            <ScrollReveal className="about-note" key={moment}>
              <p>{moment}</p>
            </ScrollReveal>
          ))}
        </div>
      </section>
    </>
  );
}
