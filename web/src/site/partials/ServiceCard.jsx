/**
 * Reusable service card for homepage grids and service catalogues.
 * Use unique Unsplash (or local) images + meaningful alt text.
 */
export default function ServiceCard({
  href,
  title,
  description,
  imageSrc,
  imageAlt = "",
  badge = null,
}) {
  return (
    <a className="svc-card group" href={href}>
      <div className="svc-card-media relative overflow-hidden">
        <img
          src={imageSrc}
          alt={imageAlt || title}
          loading="lazy"
          width="900"
          height="600"
          className="w-full h-44 object-cover transition duration-300 group-hover:scale-[1.03]"
        />
        {badge ? (
          <span className="absolute top-3 left-3 rounded-full bg-white/90 px-2.5 py-0.5 text-xs font-semibold text-navy shadow-sm">
            {badge}
          </span>
        ) : null}
      </div>
      <div className="p-4">
        <h3 className="text-navy font-bold text-base leading-snug mb-1.5 group-hover:text-brand transition-colors">
          {title}
        </h3>
        <p className="text-sm text-slate-600 leading-relaxed m-0 line-clamp-3">
          {description}
        </p>
      </div>
    </a>
  );
}
