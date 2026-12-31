/**
 * Consistent hero for dedicated service pages.
 * imageSrc should be a high-quality Unsplash (or local) URL with proper alt.
 */
export default function ServicePageHero({
  eyebrow = "Home & recovery support",
  title,
  description,
  primaryHref,
  primaryLabel = "Request this service",
  secondaryHref = "/contact/",
  secondaryLabel = "Ask our team",
  assurance = "We confirm location coverage, availability and charges before booking.",
  imageSrc,
  imageAlt,
}) {
  return (
    <section className="hero home svc-hero">
      <div className="wrap grid grid-cols-1 min-[761px]:grid-cols-[1.1fr_1fr] gap-10 items-center">
        <div>
          <span className="eyebrow">{eyebrow}</span>
          <h1>{title}</h1>
          <p>{description}</p>
          <div className="actions">
            <a className="btn" href={primaryHref}>
              {primaryLabel}
            </a>
            <a className="btn secondary" href={secondaryHref}>
              {secondaryLabel}
            </a>
          </div>
          {assurance ? <p className="hero-assurance">{assurance}</p> : null}
        </div>
        {imageSrc ? (
          <img
            className="w-full h-auto aspect-4/3 object-cover rounded-2xl shadow-sm"
            src={imageSrc}
            alt={imageAlt || title}
            width="900"
            height="675"
            loading="eager"
          />
        ) : null}
      </div>
    </section>
  );
}
