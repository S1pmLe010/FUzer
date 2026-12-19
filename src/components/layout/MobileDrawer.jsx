import { useEffect } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { X, ArrowRight, Search, Heart, ShoppingBag, User } from 'lucide-react';
import BrandLogo from '../common/BrandLogo';
import { CATEGORIES } from '../../data/categories';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';

export default function MobileDrawer({ isOpen, onClose, onOpenSearch }) {
  const { itemCount } = useCart();
  const { wishlistCount } = useWishlist();

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Mobile navigation">
      <div
        className="fixed inset-0 bg-black/75 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      <div className="fixed inset-y-0 left-0 flex w-full max-w-xs flex-col border-r border-[#252B27] bg-[#090B0A] animate-fade-in">
        <div className="flex h-16 items-center justify-between border-b border-[#252B27] px-5">
          <BrandLogo size="sm" />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="flex h-9 w-9 items-center justify-center border border-[#252B27] bg-[#111512] text-[#F5F5F0]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-6">
          <button
            type="button"
            onClick={onOpenSearch}
            className="mb-6 flex w-full items-center gap-3 border border-[#252B27] bg-[#111512] px-4 py-3 text-left text-xs uppercase tracking-[0.16em] text-[#969C96] hover:border-[#D4AF62]"
          >
            <Search className="h-4 w-4 text-[#D4AF62]" />
            <span>Search the Atelier...</span>
          </button>

          <nav aria-label="Mobile primary navigation" className="space-y-1">
            {[
              { label: 'Home', to: '/' },
              { label: 'Shop All', to: '/shop' },
              { label: 'Categories', to: '/categories' },
              { label: 'About FUZER', to: '/about' },
              { label: 'Contact Concierge', to: '/contact' },
            ].map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={onClose}
                className={({ isActive }) =>
                  `flex items-center justify-between border-b border-[#252B27]/60 py-3.5 text-sm uppercase tracking-[0.18em] ${
                    isActive ? 'text-[#D4AF62]' : 'text-[#F5F5F0]'
                  }`
                }
              >
                <span>{item.label}</span>
                <ArrowRight className="h-4 w-4 text-[#969C96]" />
              </NavLink>
            ))}
          </nav>

          <div className="mt-8">
            <p className="mb-3 text-[10px] uppercase tracking-[0.24em] text-[#D4AF62]">
              Departments
            </p>
            <div className="grid grid-cols-2 gap-2">
              {CATEGORIES.map((cat) => (
                <Link
                  key={cat.slug}
                  to={`/shop?category=${cat.slug}`}
                  onClick={onClose}
                  className="border border-[#252B27] bg-[#111512] px-3 py-2.5 text-xs text-[#F5F5F0] transition-colors hover:border-[#D4AF62]"
                >
                  {cat.name}
                </Link>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-[#252B27] bg-[#111512] p-4">
          <div className="grid grid-cols-3 gap-2">
            <Link
              to="/wishlist"
              onClick={onClose}
              className="flex flex-col items-center gap-1 border border-[#252B27] bg-[#090B0A] py-2.5 text-[10px] uppercase tracking-[0.14em] text-[#F5F5F0]"
            >
              <Heart className="h-4 w-4 text-[#D4AF62]" />
              <span>Saved ({wishlistCount})</span>
            </Link>
            <Link
              to="/cart"
              onClick={onClose}
              className="flex flex-col items-center gap-1 border border-[#252B27] bg-[#090B0A] py-2.5 text-[10px] uppercase tracking-[0.14em] text-[#F5F5F0]"
            >
              <ShoppingBag className="h-4 w-4 text-[#087F5B]" />
              <span>Bag ({itemCount})</span>
            </Link>
            <Link
              to="/account"
              onClick={onClose}
              className="flex flex-col items-center gap-1 border border-[#252B27] bg-[#090B0A] py-2.5 text-[10px] uppercase tracking-[0.14em] text-[#F5F5F0]"
            >
              <User className="h-4 w-4 text-[#F5F5F0]" />
              <span>Account</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
