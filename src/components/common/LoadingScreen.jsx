import { useEffect, useState } from 'react';
import BrandLogo from './BrandLogo';

export default function LoadingScreen({ onComplete }) {
  const [fading, setFading] = useState(false);

  useEffect(() => {
    const fadeTimer = setTimeout(() => setFading(true), 420);
    const doneTimer = setTimeout(() => {
      if (onComplete) onComplete();
    }, 760);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(doneTimer);
    };
  }, [onComplete]);

  return (
    <div
      role="status"
      aria-label="Loading FUZER marketplace"
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#090B0A] transition-opacity duration-300 ${
        fading ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      <BrandLogo size="xl" subtitle="International Marketplace" />
      <div className="mt-8 h-px w-36 overflow-hidden bg-[#252B27]">
        <div className="h-full w-1/2 animate-pulse bg-[#D4AF62]" />
      </div>
    </div>
  );
}
