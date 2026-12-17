import { MouseEvent, useMemo } from 'react';
import { ArrowRight, RotateCcw, Search } from 'lucide-react';
import { BRANDS } from '../data/brands';
import { SHOES } from '../data/shoes';
import {
  BrandId,
  CatalogFilters,
  IndianClimateTag,
  ShoeCategory,
  ShoeSKU,
} from '../types/footwear';
import { Breadcrumbs } from './Breadcrumbs';
import { ShoeCard } from './ShoeCard';

interface CatalogViewProps {
  filters: CatalogFilters;
  compareIds: string[];
  onUpdateFilters: (next: CatalogFilters) => void;
  onToggleCompare: (id: string) => void;
  onInspectShoe: (shoe: ShoeSKU) => void;
  onNavigateHome: () => void;
  onNavigateCompare: () => void;
  onNavigateGaitFinder: () => void;
}

const CATEGORIES: (ShoeCategory | 'All')[] = [
  'All',
  'Running',
  'Training',
  'Casual',
  'Outdoor',
  'Comfort',
];

const CLIMATES: (IndianClimateTag | 'All')[] = [
  'All',
  'Hot & Humid Mesh',
  'Monsoon High-Grip',
  'All-Weather Asphalt',
  'Dusty Track & Turf',
  'Rocky Trail & Mud',
];

const SIZES = [6, 7, 8, 9, 10, 11, 12];

export function CatalogView({
  filters,
  compareIds,
  onUpdateFilters,
  onToggleCompare,
  onInspectShoe,
  onNavigateHome,
  onNavigateCompare,
  onNavigateGaitFinder,
}: CatalogViewProps) {
  const handleLink = (e: MouseEvent<HTMLAnchorElement>, fn: () => void) => {
    if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
      e.preventDefault();
      fn();
    }
  };

  const filteredShoes = useMemo(() => {
    const q = filters.cushioningQuery.trim().toLowerCase();

    const list = SHOES.filter((shoe) => {
      if (filters.category !== 'All' && shoe.category !== filters.category) return false;
      if (filters.brandId !== 'All' && shoe.brandId !== filters.brandId) return false;
      if (filters.climate !== 'All' && shoe.indianClimate !== filters.climate) return false;
      if (filters.sizeUK !== 'All' && !shoe.sizesUK.includes(filters.sizeUK)) return false;

      if (filters.budget === 'under-2000' && shoe.priceINR >= 2000) return false;
      if (filters.budget === '2000-5000' && (shoe.priceINR < 2000 || shoe.priceINR > 5000))
        return false;
      if (filters.budget === '5000-10000' && (shoe.priceINR < 5000 || shoe.priceINR > 10000))
        return false;
      if (filters.budget === '10000-plus' && shoe.priceINR < 10000) return false;

      if (q) {
        const hay = `${shoe.name} ${shoe.cushioningTech} ${shoe.tagline} ${shoe.brandId}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }

      return true;
    });

    return [...list].sort((a, b) => {
      if (filters.sortBy === 'price-asc') return a.priceINR - b.priceINR;
      if (filters.sortBy === 'price-desc') return b.priceINR - a.priceINR;
      if (filters.sortBy === 'weight-asc') return a.weightGrams - b.weightGrams;
      if (filters.sortBy === 'durability-desc') return b.durabilityScore - a.durabilityScore;
      return 0;
    });
  }, [filters]);

  const resetAll = () => {
    onUpdateFilters({
      category: 'All',
      brandId: 'All',
      budget: 'all',
      sizeUK: 'All',
      climate: 'All',
      cushioningQuery: '',
      sortBy: 'featured',
    });
  };

  return (
    <main className="mx-auto max-w-[1360px] px-4 py-8 sm:px-6 lg:px-8 space-y-8">
      <Breadcrumbs
        items={[
          { label: 'Home', href: '/', onNavigate: onNavigateHome },
          { label: 'India Footwear Catalog' },
        ]}
      />

      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs text-zinc-400">
            All 10 Brands · {filteredShoes.length} of {SHOES.length} Models Matching
          </p>
          <h1 className="font-display text-4xl sm:text-5xl font-bold text-white tracking-tight">
            India Sports Footwear Catalog: Filter 80+ Models
          </h1>
        </div>
        <button
          type="button"
          onClick={resetAll}
          className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-3.5 py-2 text-xs font-semibold text-zinc-300 hover:text-white hover:border-white/35 min-h-[40px] self-start sm:self-auto"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset Filters</span>
        </button>
      </div>

      {/* Filter Panel */}
      <section
        aria-label="Filter footwear catalog"
        className="rounded-2xl border border-white/10 bg-[#111115] p-5 space-y-4"
      >
        {/* Row 1: Category Tabs */}
        <div className="flex flex-nowrap sm:flex-wrap overflow-x-auto items-center gap-1.5 pb-1 sm:pb-0" role="group" aria-label="Category filter">
          {CATEGORIES.map((cat) => {
            const active = filters.category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => onUpdateFilters({ ...filters, category: cat })}
                className={`rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors min-h-[40px] ${
                  active
                    ? 'bg-[#CCFF00] text-[#050505]'
                    : 'bg-[#18181E] text-zinc-300 hover:text-white'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Row 2: Multi-Axis Controls */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-3">
          {/* Search / Foam Query */}
          <div className="lg:col-span-2 relative">
            <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={filters.cushioningQuery}
              onChange={(e) => onUpdateFilters({ ...filters, cushioningQuery: e.target.value })}
              placeholder="Search model or foam (e.g. ZoomX, GEL, NITRO)"
              aria-label="Search model or cushioning foam"
              className="w-full rounded-lg border border-white/10 bg-[#18181E] pl-9 pr-3 py-2 text-base sm:text-xs text-white placeholder:text-zinc-500 min-h-[44px] sm:min-h-[40px] focus:border-[#CCFF00] focus:outline-none"
            />
          </div>

          {/* Brand Select */}
          <select
            aria-label="Filter by brand"
            value={filters.brandId}
            onChange={(e) => onUpdateFilters({ ...filters, brandId: e.target.value as BrandId | 'All' })}
            className="rounded-lg border border-white/10 bg-[#18181E] px-3 py-2 text-xs text-white min-h-[40px]"
          >
            <option value="All">All 10 Brands</option>
            {BRANDS.map((b) => (
              <option key={b.id} value={b.id}>
                {b.name}
              </option>
            ))}
          </select>

          {/* Budget Select */}
          <select
            aria-label="Filter by price range"
            value={filters.budget}
            onChange={(e) =>
              onUpdateFilters({ ...filters, budget: e.target.value as CatalogFilters['budget'] })
            }
            className="rounded-lg border border-white/10 bg-[#18181E] px-3 py-2 text-xs text-white min-h-[40px]"
          >
            <option value="all">All Budgets (₹)</option>
            <option value="under-2000">Under ₹2,000</option>
            <option value="2000-5000">₹2,000 – ₹5,000</option>
            <option value="5000-10000">₹5,000 – ₹10,000</option>
            <option value="10000-plus">₹10,000+</option>
          </select>

          {/* Climate / Surface Select */}
          <select
            aria-label="Filter by Indian climate and surface"
            value={filters.climate}
            onChange={(e) =>
              onUpdateFilters({ ...filters, climate: e.target.value as IndianClimateTag | 'All' })
            }
            className="rounded-lg border border-white/10 bg-[#18181E] px-3 py-2 text-xs text-white min-h-[40px]"
          >
            {CLIMATES.map((c) => (
              <option key={c} value={c}>
                {c === 'All' ? 'All Indian Conditions' : c}
              </option>
            ))}
          </select>

          {/* Size & Sort */}
          <div className="grid grid-cols-2 gap-2">
            <select
              aria-label="Filter by UK size"
              value={filters.sizeUK}
              onChange={(e) =>
                onUpdateFilters({
                  ...filters,
                  sizeUK: e.target.value === 'All' ? 'All' : Number(e.target.value),
                })
              }
              className="rounded-lg border border-white/10 bg-[#18181E] px-2.5 py-2 text-xs text-white min-h-[40px]"
            >
              <option value="All">UK Size</option>
              {SIZES.map((s) => (
                <option key={s} value={s}>
                  UK {s}
                </option>
              ))}
            </select>

            <select
              aria-label="Sort footwear"
              value={filters.sortBy}
              onChange={(e) =>
                onUpdateFilters({ ...filters, sortBy: e.target.value as CatalogFilters['sortBy'] })
              }
              className="rounded-lg border border-white/10 bg-[#18181E] px-2.5 py-2 text-xs text-white min-h-[40px]"
            >
              <option value="featured">Featured</option>
              <option value="price-asc">₹ Low–High</option>
              <option value="price-desc">₹ High–Low</option>
              <option value="weight-asc">Lightest</option>
              <option value="durability-desc">Durable</option>
            </select>
          </div>
        </div>
      </section>

      {/* Product Grid */}
      <section aria-labelledby="catalog-results-heading" className="space-y-4">
        <h2 id="catalog-results-heading" className="font-display text-2xl font-bold text-white">
          Matching Indian Sports Footwear ({filteredShoes.length} Models)
        </h2>

        {filteredShoes.length === 0 ? (
          <div className="rounded-2xl border border-white/10 bg-[#111115] p-12 text-center space-y-4">
            <h3 className="font-display text-2xl font-bold text-white">
              No matching footwear found
            </h3>
            <p className="text-sm text-zinc-400 max-w-md mx-auto">
              Try widening your budget bracket, clearing the cushioning search, or switching back to all Indian conditions.
            </p>
            <button
              type="button"
              onClick={resetAll}
              className="inline-flex items-center gap-2 rounded-lg bg-[#CCFF00] px-5 py-2.5 text-sm font-bold text-[#050505] min-h-[44px]"
            >
              <span>Show All {SHOES.length} Shoes</span>
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filteredShoes.map((shoe) => (
              <ShoeCard
                key={shoe.id}
                shoe={shoe}
                isCompared={compareIds.includes(shoe.id)}
                onToggleCompare={onToggleCompare}
                onInspect={onInspectShoe}
              />
            ))}
          </div>
        )}
      </section>

      {/* Helpful Cross-Tool Navigation */}
      <section className="rounded-2xl border border-white/10 bg-[#111115] p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <h2 className="font-display text-2xl font-bold text-white">
            Unsure Which Pair Fits Your Foot Arch and Budget?
          </h2>
          <p className="text-xs sm:text-sm text-zinc-400">
            Narrow down your shortlist side-by-side or take our 60-second diagnostic quiz tailored to Indian roads.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-4 text-xs font-bold">
          <a
            href="/compare"
            onClick={(e) => handleLink(e, onNavigateCompare)}
            className="inline-flex items-center gap-1 text-[#CCFF00] hover:underline"
          >
            <span>Open 3-Way Shoe Comparison</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
          <a
            href="/gait-finder"
            onClick={(e) => handleLink(e, onNavigateGaitFinder)}
            className="inline-flex items-center gap-1 text-[#CCFF00] hover:underline"
          >
            <span>Launch 60-Second Gait Finder</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </section>
    </main>
  );
}
