import { Star } from 'lucide-react';

export default function RatingStars({ rating = 5, reviewCount, showValue = true }) {
  const fullStars = Math.floor(rating);
  const hasHalf = rating - fullStars >= 0.4;

  return (
    <div className="inline-flex items-center gap-2">
      <div className="flex items-center gap-0.5" aria-label={`Rated ${rating} out of 5`}>
        {[0, 1, 2, 3, 4].map((index) => {
          const filled = index < fullStars || (index === fullStars && hasHalf);
          return (
            <Star
              key={index}
              className={`h-3.5 w-3.5 ${
                filled ? 'fill-[#D4AF62] text-[#D4AF62]' : 'text-[#252B27]'
              }`}
              aria-hidden="true"
            />
          );
        })}
      </div>
      {showValue && (
        <span className="text-xs text-[#969C96]">
          <span className="text-[#F5F5F0] font-medium">{rating.toFixed(1)}</span>
          {typeof reviewCount === 'number' ? ` (${reviewCount})` : ''}
        </span>
      )}
    </div>
  );
}
