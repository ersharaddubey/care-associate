/**
 * Simple section wrapper used across service pages for consistent spacing.
 */
export default function ServiceSection({
  eyebrow,
  title,
  description,
  white = false,
  children,
}) {
  return (
    <section className={white ? "section white" : "section"}>
      <div className="wrap">
        {(eyebrow || title || description) && (
          <div className="section-head">
            {eyebrow ? <span className="eyebrow">{eyebrow}</span> : null}
            {title ? <h2>{title}</h2> : null}
            {description ? <p>{description}</p> : null}
          </div>
        )}
        {children}
      </div>
    </section>
  );
}
