export default function PageHero({ eyebrow, title, copy, align = "left" }) {
  return (
    <section className={`page-hero page-hero-${align}`}>
      <p className="eyebrow">{eyebrow}</p>
      <h1>{title}</h1>
      <p className="page-hero-copy">{copy}</p>
    </section>
  );
}
