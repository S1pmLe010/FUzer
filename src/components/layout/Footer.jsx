import { Link } from 'react-router-dom';
import BrandLogo from '../common/BrandLogo';
import { CATEGORIES } from '../../data/categories';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#252B27] bg-[#090B0A] text-[#F5F5F0]">
      <div className="fuzer-container py-14 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link to="/" aria-label="FUZER Home">
              <BrandLogo size="lg" subtitle="Curated Marketplace" />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-[#969C96]">
              An international destination for architectural fashion, reference acoustics,
              fine horology, sculptural home objects, and haute parfumerie. Every piece is
              vetted for provenance and enduring craft.
            </p>
            <div className="mt-6 flex items-center gap-4 text-xs uppercase tracking-[0.16em] text-[#969C96]">
              <a
                href="#instagram"
                onClick={(e) => e.preventDefault()}
                aria-label="FUZER Instagram"
                className="border-b border-transparent pb-0.5 transition-colors hover:border-[#D4AF62] hover:text-[#D4AF62]"
              >
                Instagram
              </a>
              <a
                href="#editorial"
                onClick={(e) => e.preventDefault()}
                aria-label="FUZER Journal"
                className="border-b border-transparent pb-0.5 transition-colors hover:border-[#D4AF62] hover:text-[#D4AF62]"
              >
                Journal
              </a>
              <a
                href="#linkedin"
                onClick={(e) => e.preventDefault()}
                aria-label="FUZER LinkedIn"
                className="border-b border-transparent pb-0.5 transition-colors hover:border-[#D4AF62] hover:text-[#D4AF62]"
              >
                LinkedIn
              </a>
            </div>
          </div>

          {/* Departments */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-[11px] font-semibold uppercase tracking-[0.22em] text-[#D4AF62]">
              Departments
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#969C96]">
              {CATEGORIES.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    to={`/shop?category=${cat.slug}`}
                    className="transition-colors hover:text-[#F5F5F0]"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-2">
            <h3 className="font-sans text-[11px] font-semibold uppercase tracking-[0.22em] text-[#D4AF62]">
              Marketplace
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#969C96]">
              <li>
                <Link to="/shop" className="transition-colors hover:text-[#F5F5F0]">
                  All Pieces
                </Link>
              </li>
              <li>
                <Link to="/categories" className="transition-colors hover:text-[#F5F5F0]">
                  Categories
                </Link>
              </li>
              <li>
                <Link to="/wishlist" className="transition-colors hover:text-[#F5F5F0]">
                  Wishlist
                </Link>
              </li>
              <li>
                <Link to="/cart" className="transition-colors hover:text-[#F5F5F0]">
                  Shopping Bag
                </Link>
              </li>
              <li>
                <Link to="/account" className="transition-colors hover:text-[#F5F5F0]">
                  Client Account
                </Link>
              </li>
            </ul>
          </div>

          {/* Client Care */}
          <div className="lg:col-span-3">
            <h3 className="font-sans text-[11px] font-semibold uppercase tracking-[0.22em] text-[#D4AF62]">
              Client Concierge
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#969C96]">
              <li>
                <Link to="/about" className="transition-colors hover:text-[#F5F5F0]">
                  About FUZER
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition-colors hover:text-[#F5F5F0]">
                  Private Advisory & Contact
                </Link>
              </li>
              <li>
                <Link to="/checkout" className="transition-colors hover:text-[#F5F5F0]">
                  Shipping & Checkout Preview
                </Link>
              </li>
              <li className="pt-2 text-xs text-[#969C96]/80">
                Atelier Desk: Mon–Sat, 09:00–20:00 EST
              </li>
              <li className="text-xs text-[#D4AF62]">concierge@fuzer-atelier.example</li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal Row */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#252B27] pt-8 text-xs text-[#969C96] sm:flex-row sm:items-center">
          <p>© {year} FUZER International Marketplace. All rights reserved.</p>
          <div className="flex flex-wrap items-center gap-6">
            <Link to="/about" className="hover:text-[#F5F5F0]">
              Provenance Charter
            </Link>
            <Link to="/contact" className="hover:text-[#F5F5F0]">
              Privacy Notice
            </Link>
            <Link to="/contact" className="hover:text-[#F5F5F0]">
              Terms of Sale
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
