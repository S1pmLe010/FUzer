import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Search, X } from 'lucide-react';
import { getSearchSuggestions } from '../../services/productService';
import { formatCurrency } from '../../utils/formatters';

const POPULAR_TERMS = [
  'Cashmere',
  'Chronograph',
  'Headphones',
  'Crystal',
  'Parfum',
  'Weekender',
];

export default function SearchOverlay({ isOpen, onClose }) {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);
  const navigate = useNavigate();

  const suggestions = useMemo(() => getSearchSuggestions(query, 6), [query]);

  useEffect(() => {
    if (!isOpen) return undefined;
    setTimeout(() => inputRef.current?.focus(), 40);
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    const trimmed = query.trim();
    if (!trimmed) return;
    onClose();
    navigate(`/search?q=${encodeURIComponent(trimmed)}`);
  };

  const handleQuickTerm = (term) => {
    setQuery(term);
    onClose();
    navigate(`/search?q=${encodeURIComponent(term)}`);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/80 px-4 pt-16 backdrop-blur-md sm:pt-24"
      role="dialog"
      aria-modal="true"
      aria-label="Search marketplace"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-2xl border border-[#252B27] bg-[#111512] shadow-2xl animate-fade-in">
        <form onSubmit={handleSubmit} className="flex items-center border-b border-[#252B27] px-4 sm:px-6">
          <Search className="h-5 w-5 shrink-0 text-[#D4AF62]" aria-hidden="true" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search pieces, materials, or categories..."
            aria-label="Search products"
            className="w-full bg-transparent px-4 py-5 text-base text-[#F5F5F0] placeholder-[#969C96] focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search query"
              className="mr-2 text-xs uppercase tracking-[0.14em] text-[#969C96] hover:text-[#F5F5F0]"
            >
              Clear
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="flex h-9 w-9 items-center justify-center border border-[#252B27] bg-[#090B0A] text-[#969C96] hover:text-[#F5F5F0]"
          >
            <X className="h-4 w-4" />
          </button>
        </form>

        <div className="max-h-[65vh] overflow-y-auto p-5 sm:p-6">
          {!query.trim() ? (
            <div>
              <p className="mb-3 text-[11px] uppercase tracking-[0.2em] text-[#969C96]">
                Curated Searches
              </p>
              <div className="flex flex-wrap gap-2">
                {POPULAR_TERMS.map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => handleQuickTerm(term)}
                    className="border border-[#252B27] bg-[#090B0A] px-3.5 py-2 text-xs uppercase tracking-[0.14em] text-[#F5F5F0] transition-colors hover:border-[#D4AF62] hover:text-[#D4AF62]"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>
          ) : suggestions.length > 0 ? (
            <div>
              <div className="mb-3 flex items-center justify-between">
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#D4AF62]">
                  Instant Matches ({suggestions.length})
                </p>
                <button
                  type="button"
                  onClick={handleSubmit}
                  className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.14em] text-[#F5F5F0] hover:text-[#D4AF62]"
                >
                  View All Results <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
              <div className="divide-y divide-[#252B27]">
                {suggestions.map((product) => (
                  <Link
                    key={product.id}
                    to={`/product/${product.id}`}
                    onClick={onClose}
                    className="group flex items-center gap-4 py-3 transition-colors hover:bg-[#090B0A]/60 px-2"
                  >
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      className="h-14 w-11 shrink-0 border border-[#252B27] object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-[10px] uppercase tracking-[0.18em] text-[#969C96]">
                        {product.categoryName}
                      </p>
                      <p className="truncate text-sm font-medium text-[#F5F5F0] group-hover:text-[#D4AF62]">
                        {product.name}
                      </p>
                    </div>
                    <span className="shrink-0 text-sm font-medium text-[#D4AF62]">
                      {formatCurrency(product.price)}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          ) : (
            <div className="py-6 text-center">
              <p className="text-sm text-[#F5F5F0]">
                No pieces matched <span className="text-[#D4AF62]">"{query}"</span>.
              </p>
              <p className="mt-1 text-xs text-[#969C96]">
                Try searching for Cashmere, Headphones, Chronograph, Crystal, or Weekender.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
