import { PRODUCTS } from '../data/products';
import { CATEGORIES, CATEGORY_MAP } from '../data/categories';

// Service abstraction layer: mirrors future GET /api/products & GET /api/categories contracts
// while operating cleanly on centralized local catalog data during the frontend MVP phase.

export function getAllCategories() {
  return CATEGORIES.map((cat) => ({
    ...cat,
    productCount: PRODUCTS.filter((p) => p.category === cat.slug).length,
  }));
}

export function getCategoryBySlug(slug) {
  return CATEGORY_MAP[slug] || null;
}

export function getAllProducts() {
  return PRODUCTS;
}

export function getProductById(id) {
  return PRODUCTS.find((product) => product.id === id) || null;
}

export function getFeaturedProducts(limit = 8) {
  return PRODUCTS.filter((p) => p.featured).slice(0, limit);
}

export function getNewArrivals(limit = 4) {
  return PRODUCTS.filter((p) => p.newArrival).slice(0, limit);
}

export function getRelatedProducts(product, limit = 4) {
  if (!product) return [];
  const sameCategory = PRODUCTS.filter(
    (p) => p.category === product.category && p.id !== product.id
  );
  if (sameCategory.length >= limit) return sameCategory.slice(0, limit);
  const others = PRODUCTS.filter(
    (p) => p.category !== product.category && p.id !== product.id && p.featured
  );
  return [...sameCategory, ...others].slice(0, limit);
}

export function filterAndSortProducts({
  category = 'all',
  search = '',
  inStockOnly = false,
  sortBy = 'featured',
} = {}) {
  const normalizedSearch = search.trim().toLowerCase();

  const filtered = PRODUCTS.filter((product) => {
    if (category && category !== 'all' && product.category !== category) {
      return false;
    }
    if (inStockOnly && !product.inStock) {
      return false;
    }
    if (normalizedSearch) {
      const haystack = [
        product.name,
        product.subtitle,
        product.categoryName,
        product.description,
        product.sku,
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(normalizedSearch);
    }
    return true;
  });

  const sorted = [...filtered];
  switch (sortBy) {
    case 'price-asc':
      sorted.sort((a, b) => a.price - b.price);
      break;
    case 'price-desc':
      sorted.sort((a, b) => b.price - a.price);
      break;
    case 'name-asc':
      sorted.sort((a, b) => a.name.localeCompare(b.name));
      break;
    case 'name-desc':
      sorted.sort((a, b) => b.name.localeCompare(a.name));
      break;
    case 'rating-desc':
      sorted.sort((a, b) => b.rating - a.rating);
      break;
    case 'featured':
    default:
      sorted.sort((a, b) => Number(b.featured) - Number(a.featured));
      break;
  }

  return sorted;
}

export function getSearchSuggestions(query, limit = 6) {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  return PRODUCTS.filter(
    (p) =>
      p.name.toLowerCase().includes(q) ||
      p.categoryName.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q)
  ).slice(0, limit);
}
