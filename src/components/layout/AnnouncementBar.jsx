import { useState } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { Link } from 'react-router-dom';

const ANNOUNCEMENTS = [
  {
    text: 'Complimentary White-Glove Express Delivery on Orders Over $1,000',
    linkLabel: 'Explore Collection',
    to: '/shop',
  },
  {
    text: 'The Private Atelier Edit — New Seasonal Arrivals Now Available',
    linkLabel: 'View New Arrivals',
    to: '/shop?sort=featured',
  },
  {
    text: 'Dedicated Concierge Advisory & Lifetime Leather Care Guarantee',
    linkLabel: 'Contact Concierge',
    to: '/contact',
  },
];

export default function AnnouncementBar() {
  const [visible, setVisible] = useState(true);
  const [index, setIndex] = useState(0);

  if (!visible) return null;

  const current = ANNOUNCEMENTS[index];

  const handlePrev = () => {
    setIndex((prev) => (prev - 1 + ANNOUNCEMENTS.length) % ANNOUNCEMENTS.length);
  };

  const handleNext = () => {
    setIndex((prev) => (prev + 1) % ANNOUNCEMENTS.length);
  };

  return (
    <div className="border-b border-[#252B27] bg-[#111512] text-[#F5F5F0]">
      <div className="fuzer-container flex h-9 items-center justify-between gap-2 text-[11px] tracking-[0.14em]">
        <button
          type="button"
          onClick={handlePrev}
          aria-label="Previous announcement"
          className="hidden sm:inline-flex p-1 text-[#969C96] transition-colors hover:text-[#D4AF62]"
        >
          <ChevronLeft className="h-3.5 w-3.5" />
        </button>

        <div className="flex min-w-0 flex-1 items-center justify-center gap-2.5 truncate text-center uppercase">
          <span className="truncate text-[#F5F5F0]/90">{current.text}</span>
          <Link
            to={current.to}
            className="hidden md:inline-block shrink-0 border-b border-[#D4AF62]/60 text-[#D4AF62] transition-colors hover:border-[#D4AF62] hover:text-[#F5F5F0]"
          >
            {current.linkLabel}
          </Link>
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next announcement"
            className="hidden sm:inline-flex p-1 text-[#969C96] transition-colors hover:text-[#D4AF62]"
          >
            <ChevronRight className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setVisible(false)}
            aria-label="Dismiss announcement bar"
            className="p-1 text-[#969C96] transition-colors hover:text-[#F5F5F0]"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
