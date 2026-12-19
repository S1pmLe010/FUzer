import { Link } from 'react-router-dom';

export default function EmptyState({
  icon: Icon,
  eyebrow = 'Curated Collection',
  title,
  description,
  actionLabel,
  actionTo = '/shop',
  onAction,
}) {
  return (
    <div className="border border-[#252B27] bg-[#111512] px-6 py-16 text-center sm:px-12">
      {Icon && (
        <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center border border-[#252B27] bg-[#090B0A]">
          <Icon className="h-6 w-6 text-[#D4AF62]" strokeWidth={1.5} aria-hidden="true" />
        </div>
      )}
      <p className="text-[11px] uppercase tracking-[0.24em] text-[#D4AF62]">{eyebrow}</p>
      <h2 className="mt-3 font-serif text-3xl font-normal text-[#F5F5F0] sm:text-4xl">
        {title}
      </h2>
      <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-[#969C96]">
        {description}
      </p>
      {actionLabel && (
        <div className="mt-8">
          {onAction ? (
            <button type="button" onClick={onAction} className="btn-primary">
              {actionLabel}
            </button>
          ) : (
            <Link to={actionTo} className="btn-primary">
              {actionLabel}
            </Link>
          )}
        </div>
      )}
    </div>
  );
}
