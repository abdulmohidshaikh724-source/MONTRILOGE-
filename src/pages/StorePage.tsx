import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Search } from 'lucide-react';
import { PRODUCT_CATEGORIES, PRODUCTS, type ProductCategory } from '../data/products';
import { ProductVisual } from '../components/ProductVisual';
import { CurrencySelector } from '../components/CurrencySelector';
import { CURRENCY_RATE_SOURCE, CURRENCY_RATE_UPDATED, resolveProductPrice } from '../lib/currency';
import { useCurrency } from '../contexts/CurrencyContext';
import { useSeo } from '../hooks/useSeo';

export function StorePage() {
  useSeo({
    title: 'Digital Products Store',
    description:
      'Browse sample digital templates, UI kits, icons, social decks, guides, app templates, scripts, and planners. Manual WhatsApp ordering.',
  });

  const { currency } = useCurrency();
  const [selectedCategory, setSelectedCategory] = useState<'All' | ProductCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const filtered = PRODUCTS.filter((product) => {
    const matchesCat = selectedCategory === 'All' || product.category === selectedCategory;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      product.name.toLowerCase().includes(q) ||
      product.sku.toLowerCase().includes(q) ||
      product.category.toLowerCase().includes(q) ||
      product.shortDescription.toLowerCase().includes(q);
    return matchesCat && matchesSearch;
  });

  return (
    <div className="max-w-[1280px] mx-auto px-6 py-16 lg:py-24">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
        <div className="max-w-2xl">
          <p className="text-xs text-[#9996A2] mb-3">Digital Products Marketplace · Sample Catalog</p>
          <h1 className="text-4xl sm:text-5xl font-semibold text-white mb-4">
            Digital Products Store
          </h1>
          <p className="text-sm sm:text-base text-[#9996A2] leading-relaxed">
            Currently digital products only. All entries below are clearly marked sample/demo
            listings until verified deliverables, licences, and live pricing are published.
          </p>
        </div>
        <CurrencySelector />
      </div>

      {/* Disclosure bar */}
      <div className="mb-8 px-4 py-3 border border-white/10 bg-[#121419] text-xs text-[#9996A2] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
        <span>
          Currency display: <strong className="text-[#D0D1D0] font-medium">{CURRENCY_RATE_SOURCE}</strong> ({CURRENCY_RATE_UPDATED}).
        </span>
        <span>Final payment currency & amount confirmed manually via WhatsApp.</span>
      </div>

      {/* Search + Categories */}
      <div className="space-y-4 mb-10">
        <div className="relative max-w-md">
          <Search className="w-4 h-4 text-[#9996A2] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" aria-hidden="true" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search by title, SKU, or category..."
            aria-label="Search digital products"
            className="w-full pl-10 pr-4 py-2.5 text-sm bg-[#121419] border border-white/15 text-white placeholder:text-[#55565F] focus:border-[#287BFF]"
          />
        </div>

        <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter store by category">
          <button
            type="button"
            role="tab"
            aria-selected={selectedCategory === 'All'}
            onClick={() => setSelectedCategory('All')}
            className={`px-3 py-1.5 text-xs border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              selectedCategory === 'All'
                ? 'bg-[#287BFF] border-[#287BFF] text-white'
                : 'border-white/15 text-[#9996A2] hover:text-white hover:border-white/30'
            }`}
          >
            All Categories
          </button>
          {PRODUCT_CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={selectedCategory === category}
              onClick={() => setSelectedCategory(category)}
              className={`px-3 py-1.5 text-xs border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                selectedCategory === category
                  ? 'bg-[#287BFF] border-[#287BFF] text-white'
                  : 'border-white/15 text-[#9996A2] hover:text-white hover:border-white/30'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="p-12 border border-white/10 bg-[#121419] text-center">
          <p className="text-base text-white mb-2">No products match your search</p>
          <p className="text-sm text-[#9996A2] mb-5">Try clearing filters or searching another category.</p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('All');
              setSearchQuery('');
            }}
            className="px-4 py-2 text-xs font-medium bg-[#287BFF] text-white cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((product) => {
            const price = resolveProductPrice(product.basePriceUsd, currency, product.manualPrices);
            return (
              <Link
                key={product.id}
                to={`/store/${product.slug}`}
                className="group flex flex-col border border-white/10 bg-[#121419] hover:border-[#287BFF]/60 transition-colors"
              >
                <ProductVisual product={product} />
                <div className="p-6 flex flex-col flex-1 justify-between gap-5">
                  <div>
                    <p className="text-xs text-[#9996A2] mb-2">
                      {product.category} · {product.availabilityStatus}
                    </p>
                    <h2 className="text-lg font-semibold text-white group-hover:text-[#287BFF] transition-colors mb-2">
                      {product.name}
                    </h2>
                    <p className="text-sm text-[#9996A2] leading-relaxed">
                      {product.shortDescription}
                    </p>
                  </div>
                  <div className="flex items-center justify-between pt-4 border-t border-white/10">
                    <span className="text-sm font-mono text-white tabular-nums">
                      {price.formatted}
                    </span>
                    <span className="text-xs text-[#9996A2]">
                      {price.isManual ? 'Manual list price' : 'Indicative rate'}
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      )}
    </div>
  );
}
