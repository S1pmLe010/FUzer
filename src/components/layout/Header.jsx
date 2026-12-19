import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { Heart, Menu, Search, ShoppingBag, User, ChevronDown } from 'lucide-react';
import BrandLogo from '../common/BrandLogo';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { CATEGORIES } from '../../data/categories';
import MobileDrawer from './MobileDrawer';
import SearchOverlay from './SearchOverlay';

const PRIMARY_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'Shop', to: '/shop' },
  { label: 'Categories', to: '/categories', hasMenu: true },
  { label: 'About', to: '/about' },
];

export default function Header() {
  const { itemCount } = useCart();
  const { wishlistCount } = useWishlist();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [categoriesHover, setCategoriesHover] = useState(false);

  useEffect(() => {
    setMobileOpen(false);
    setCategoriesHover(false);
  }, [location.pathname, location.search]);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[#252B27] bg-[#090B0A]/92 backdrop-blur-md">
        <div className="fuzer-container flex h-16 items-center justify-between gap-4 lg:h-20">
          {/* Left: Mobile Menu + Brand */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="inline-flex h-10 w-10 items-center justify-center border border-[#252B27] bg-[#111512] text-[#F5F5F0] transition-colors hover:border-[#D4AF62] lg:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>

            <Link to="/" aria-label="FUZER Home" className="py-1">
              <BrandLogo size="md" className="hidden sm:inline-flex" />
              <BrandLogo size="sm" className="inline-flex sm:hidden" />
            </Link>
          </div>

          {/* Center: Desktop Navigation */}
          <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-9">
            {PRIMARY_LINKS.map((link) =>
              link.hasMenu ? (
                <div
                  key={link.to}
                  className="relative"
                  onMouseEnter={() => setCategoriesHover(true)}
                  onMouseLeave={() => setCategoriesHover(false)}
                >
                  <NavLink
                    to={link.to}
                    className={({ isActive }) =>
                      `inline-flex items-center gap-1 py-2 text-xs font-medium uppercase tracking-[0.18em] transition-colors ${
                        isActive
                          ? 'text-[#D4AF62]'
                          : 'text-[#F5F5F0]/85 hover:text-[#D4AF62]'
                      }`
                    }
                  >
                    {link.label}
                    <ChevronDown className="h-3.5 w-3.5 opacity-70" aria-hidden="true" />
                  </NavLink>

                  {categoriesHover && (
                    <div className="absolute left-1/2 top-full w-[540px] -translate-x-1/2 pt-2">
                      <div className="border border-[#252B27] bg-[#111512] p-5 shadow-2xl">
                        <div className="mb-3 flex items-center justify-between border-b border-[#252B27] pb-2.5">
                          <span className="text-[10px] uppercase tracking-[0.24em] text-[#D4AF62]">
                            Curated Departments
                          </span>
                          <Link
                            to="/categories"
                            className="text-[11px] uppercase tracking-[0.14em] text-[#969C96] hover:text-[#F5F5F0]"
                          >
                            View All
                          </Link>
                        </div>
                        <div className="grid grid-cols-2 gap-3">
                          {CATEGORIES.map((cat) => (
                            <Link
                              key={cat.slug}
                              to={`/shop?category=${cat.slug}`}
                              className="group flex items-center gap-3 border border-transparent p-2 transition-colors hover:border-[#252B27] hover:bg-[#090B0A]"
                            >
                              <img
                                src={cat.image}
                                alt={cat.name}
                                className="h-12 w-10 shrink-0 object-cover border border-[#252B27]"
                              />
                              <div className="min-w-0">
                                <p className="text-xs font-medium uppercase tracking-[0.14em] text-[#F5F5F0] group-hover:text-[#D4AF62]">
                                  {cat.name}
                                </p>
                                <p className="mt-0.5 truncate text-[11px] text-[#969C96]">
                                  {cat.tagline}
                                </p>
                              </div>
                            </Link>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === '/'}
                  className={({ isActive }) =>
                    `py-2 text-xs font-medium uppercase tracking-[0.18em] transition-colors ${
                      isActive
                        ? 'text-[#D4AF62]'
                        : 'text-[#F5F5F0]/85 hover:text-[#D4AF62]'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              )
            )}
          </nav>

          {/* Right: Utility Actions */}
          <div className="flex items-center gap-1.5 sm:gap-2.5">
            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              aria-label="Search marketplace"
              className="inline-flex h-10 items-center gap-2 border border-[#252B27] bg-[#111512] px-3 text-[#F5F5F0] transition-colors hover:border-[#D4AF62] hover:text-[#D4AF62]"
            >
              <Search className="h-4 w-4" aria-hidden="true" />
              <span className="hidden xl:inline text-[11px] uppercase tracking-[0.16em] text-[#969C96]">
                Search
              </span>
            </button>

            <Link
              to="/wishlist"
              aria-label={`Wishlist (${wishlistCount} saved items)`}
              className="relative inline-flex h-10 w-10 items-center justify-center border border-[#252B27] bg-[#111512] text-[#F5F5F0] transition-colors hover:border-[#D4AF62] hover:text-[#D4AF62]"
            >
              <Heart className="h-4 w-4" aria-hidden="true" />
              {wishlistCount > 0 && (
                <span className="absolute -right-1 -top-1 flex h-4 min-w-[16px] items-center justify-center bg-[#D4AF62] px-1 text-[10px] font-semibold text-[#090B0A]">
                  {wishlistCount}
                </span>
              )}
            </Link>

            <Link
              to="/cart"
              aria-label={`Shopping bag (${itemCount} items)`}
              className="relative inline-flex h-10 items-center gap-2 border border-[#252B27] bg-[#111512] px-3 text-[#F5F5F0] transition-colors hover:border-[#087F5B]"
            >
              <ShoppingBag className="h-4 w-4 text-[#D4AF62]" aria-hidden="true" />
              <span className="hidden sm:inline text-[11px] uppercase tracking-[0.14em]">
                Bag
              </span>
              <span className="flex h-5 min-w-[20px] items-center justify-center bg-[#087F5B] px-1.5 text-[10px] font-semibold text-[#F5F5F0]">
                {itemCount}
              </span>
            </Link>

            <Link
              to="/account"
              aria-label="Client account"
              className="hidden sm:inline-flex h-10 w-10 items-center justify-center border border-[#252B27] bg-[#111512] text-[#F5F5F0] transition-colors hover:border-[#D4AF62] hover:text-[#D4AF62]"
            >
              <User className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </header>

      <MobileDrawer
        isOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
        onOpenSearch={() => {
          setMobileOpen(false);
          setSearchOpen(true);
        }}
      />

      <SearchOverlay isOpen={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
