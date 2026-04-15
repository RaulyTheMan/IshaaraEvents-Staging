import PageHero from "../components/PageHero";
import ScrollReveal from "../components/ScrollReveal";
import Seo from "../components/Seo";
import { contactDetails, seo } from "../data/siteContent";

export default function ContactPage() {
  return (
    <>
      <Seo {...seo.contact} />
      <PageHero
        eyebrow="Contact"
        title="Let’s begin shaping a celebration that feels entirely your own."
        copy="Share the city, scale, timeline, and mood you imagine. From there, Ishaara Events can begin building the planning and design direction around you."
      />

      <section className="contact-editorial">
        <ScrollReveal className="contact-panel">
          <p className="eyebrow">Direct</p>
          <a href={`mailto:${contactDetails.email}`}>{contactDetails.email}</a>
          <a href={`tel:${contactDetails.phone.replace(/\s+/g, "")}`}>
            {contactDetails.phone}
          </a>
          <a href={contactDetails.instagram} rel="noreferrer" target="_blank">
            Instagram
          </a>
        </ScrollReveal>

        <ScrollReveal className="contact-panel contact-panel-soft">
          <p className="eyebrow">What to include</p>
          <h2>Wedding date, destination, guest count, and the feeling you want to create.</h2>
          <p>
            This first version keeps the contact page elegant and direct. We can
            add a bespoke enquiry form, WhatsApp CTA, or consultation workflow
            in the next pass.
          </p>
        </ScrollReveal>
      </section>
    </>
  );
}
