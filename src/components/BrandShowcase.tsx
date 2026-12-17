import { MouseEvent, useState, useMemo } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  RotateCw,
  SlidersHorizontal,
  ShieldCheck,
} from 'lucide-react';
import { BRANDS, BRAND_MAP } from '../data/brands';
import { SHOES } from '../data/shoes';
import { BrandId, CatalogFilters, ShoeCategory, ShoeSKU } from '../types/footwear';
import { getBlogPath, getBrandPath, getViewPath } from '../utils/seo';
import { Breadcrumbs } from './Breadcrumbs';
import { ShoeCard } from './ShoeCard';
import { ShoeImage } from './ShoeImage';

interface BrandShowcaseProps {
  brandId: BrandId;
  compareIds: string[];
  onSelectBrand: (id: BrandId) => void;
  onToggleCompare: (id: string) => void;
  onInspectShoe: (shoe: ShoeSKU) => void;
  onBackHome: () => void;
  onLaunchBrandCompare: (ids: string[]) => void;
  onOpenCatalogWithFilter: (partial: Partial<CatalogFilters>) => void;
  onOpenBlogArticle: (articleId: string | null) => void;
}

export function BrandShowcase({
  brandId,
  compareIds,
  onSelectBrand,
  onToggleCompare,
  onInspectShoe,
  onBackHome,
  onLaunchBrandCompare,
  onOpenCatalogWithFilter,
  onOpenBlogArticle,
}: BrandShowcaseProps) {
  const brand = BRAND_MAP[brandId];
  const { theme } = brand;

  const [categoryFilter, setCategoryFilter] = useState<ShoeCategory | 'All'>('All');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc' | 'weight-asc'>('featured');
  const [viewerAngle, setViewerAngle] = useState<number>(0);
  const [asicsRunnerWeightKg, setAsicsRunnerWeightKg] = useState<number>(72);
  const [asicsWeeklyKm, setAsicsWeeklyKm] = useState<number>(35);
  const [woodlandSurface, setWoodlandSurface] = useState<'wet-basalt' | 'scree' | 'monsoon-city'>('wet-basalt');
  const [activeTechIndex, setActiveTechIndex] = useState<number>(0);

  const handleLink = (e: MouseEvent<HTMLAnchorElement>, fn: () => void) => {
    if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
      e.preventDefault();
      fn();
    }
  };

  const brandShoes = useMemo(() => {
    const base = SHOES.filter((s) => s.brandId === brandId);
    const filtered =
      categoryFilter === 'All' ? base : base.filter((s) => s.category === categoryFilter);
    return [...filtered].sort((a, b) => {
      if (sortBy === 'price-asc') return a.priceINR - b.priceINR;
      if (sortBy === 'price-desc') return b.priceINR - a.priceINR;
      if (sortBy === 'weight-asc') return a.weightGrams - b.weightGrams;
      return 0;
    });
  }, [brandId, categoryFilter, sortBy]);

  const flagshipShoe = useMemo(
    () => SHOES.find((s) => s.brandId === brandId) || SHOES[0],
    [brandId]
  );

  const availableCategories = useMemo(() => {
    const cats = new Set(SHOES.filter((s) => s.brandId === brandId).map((s) => s.category));
    return ['All', ...Array.from(cats)] as (ShoeCategory | 'All')[];
  }, [brandId]);

  const primaryCategory = flagshipShoe.category;
  const relatedBlogId =
    brandId === 'campus' || brandId === 'sparx' || brandId === 'redtape'
      ? 'sub-2000-indian-shoe-blueprint'
      : brandId === 'woodland' || brandId === 'skechers' || brandId === 'asics'
      ? 'monsoon-asphalt-flat-arches-indian-guide'
      : 'carbon-plates-vs-superfoams-india';

  const gelDeflection = Math.min(98, Math.round(asicsRunnerWeightKg * 0.72 + asicsWeeklyKm * 0.45));
  const recommendedAsics =
    asicsRunnerWeightKg >= 78 || asicsWeeklyKm >= 40
      ? 'Asics GEL-KAYANO 31 / GEL-NIMBUS 26'
      : 'Asics NOVABLAST 4 / GT-2000 12';

  const woodlandSpecs = {
    'wet-basalt': {
      title: 'Western Ghats Wet Basalt',
      lugDepth: '6.0 mm self-cleaning chevron lugs',
      gripScore: '9.6 / 10 wet stone bite',
      note: 'Wide mud-evacuation channels stop moss buildup on steep Sahyadri descents.',
    },
    scree: {
      title: 'Himalayan Loose Scree & Gravel',
      lugDepth: 'Full-perimeter toe bumper + steel shank',
      gripScore: '9.4 / 10 torsional ankle hold',
      note: 'Stiffened midsole resists sharp rock bruising while carrying a 12 kg pack.',
    },
    'monsoon-city': {
      title: 'Monsoon City Tarmac & Puddles',
      lugDepth: 'Oiled full-grain nubuck water shedding',
      gripScore: '9.1 / 10 puddle & drainage guard',
      note: 'Sealed welt stitching keeps office socks dry through sudden downpours.',
    },
  };

  const isWideHero = brand.heroImage.includes('nike-alphafly-volt-running-shoe');

  return (
    <div
      style={{ backgroundColor: theme.pageBg, color: theme.textPrimary }}
      className="min-h-screen transition-colors duration-300"
    >
      {/* Brand Switcher Strip */}
      <div
        style={{ borderColor: theme.borderSubtle, backgroundColor: theme.surfaceBg }}
        className="border-b"
      >
        <div className="mx-auto max-w-[1360px] px-4 sm:px-6 lg:px-8 py-3 flex items-center gap-3 overflow-x-auto">
          <a
            href="/"
            onClick={(e) => handleLink(e, onBackHome)}
            style={{ color: theme.textMuted }}
            className="inline-flex items-center gap-1.5 text-xs font-medium whitespace-nowrap shrink-0 hover:underline mr-2"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>All Brands</span>
          </a>

          <nav className="flex items-center gap-1.5" aria-label="Switch brand showcase page">
            {BRANDS.map((b) => {
              const active = b.id === brandId;
              return (
                <a
                  key={b.id}
                  href={getBrandPath(b.id)}
                  aria-current={active ? 'page' : undefined}
                  onClick={(e) =>
                    handleLink(e, () => {
                      onSelectBrand(b.id);
                      setCategoryFilter('All');
                      setViewerAngle(0);
                      setActiveTechIndex(0);
                    })
                  }
                  style={
                    active
                      ? { backgroundColor: theme.accentBg, color: theme.accentText }
                      : { color: theme.textMuted }
                  }
                  className="rounded-md px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors hover:opacity-90 min-h-[40px] inline-flex items-center"
                >
                  {b.name}
                </a>
              );
            })}
          </nav>
        </div>
      </div>

      <main className="mx-auto max-w-[1360px] px-4 py-8 sm:px-6 lg:px-8 space-y-12">
        <Breadcrumbs
          mutedColor={theme.textMuted}
          activeColor={theme.textPrimary}
          items={[
            { label: 'Home', href: '/', onNavigate: onBackHome },
            { label: 'Brands', href: '/catalog', onNavigate: () => onOpenCatalogWithFilter({ brandId: 'All' }) },
            { label: `${brand.name} India` },
          ]}
        />

        {/* 1. Brand Hero Section */}
        <section
          style={{ backgroundColor: theme.surfaceBg, borderColor: theme.borderSubtle }}
          className="rounded-2xl border overflow-hidden grid grid-cols-1 lg:grid-cols-12 items-stretch"
        >
          <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between gap-8">
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2 text-xs" style={{ color: theme.textMuted }}>
                <span>{brand.origin}</span>
                <span aria-hidden="true">·</span>
                <span>{brand.tierLabel}</span>
                <span aria-hidden="true">·</span>
                <span className="font-mono tabular-nums" style={{ color: theme.accentHighlightText }}>
                  {brand.priceRangeLabel}
                </span>
              </div>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-[0.98]">
                {brand.name} Sports Shoes in India: {brand.tagline}
              </h1>

              <p className="text-sm sm:text-base leading-relaxed max-w-2xl" style={{ color: theme.textMuted }}>
                {brand.indianPositioning}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={brand.officialUrl}
                target="_blank"
                rel="noopener noreferrer"
                style={{ backgroundColor: theme.accentBg, color: theme.accentText }}
                className="inline-flex items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-bold whitespace-nowrap min-h-[44px] hover:opacity-90 transition-opacity"
              >
                <span>Shop Official {brand.name} India</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <button
                type="button"
                onClick={() =>
                  onLaunchBrandCompare(
                    SHOES.filter((s) => s.brandId === brandId)
                      .slice(0, 3)
                      .map((s) => s.id)
                  )
                }
                style={{ borderColor: theme.borderSubtle, color: theme.textPrimary }}
                className="inline-flex items-center gap-2 rounded-lg border px-5 py-2.5 text-sm font-semibold whitespace-nowrap min-h-[44px] hover:opacity-80 transition-opacity"
              >
                <span>Compare Top 3 {brand.name} Models</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 relative min-h-[280px] lg:min-h-full">
            <img
              src={brand.heroImage}
              alt={`${brand.name} flagship sports shoe in India`}
              width={isWideHero ? 960 : 800}
              height={isWideHero ? 536 : 598}
              loading="eager"
              decoding="async"
              fetchPriority="high"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-center"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent"
            />
            <div className="absolute bottom-5 left-5 right-5 text-white">
              <div className="text-xs text-zinc-200">{brand.visualNote}</div>
            </div>
          </div>
        </section>

        {/* 2. Audience Callout ("Who It's For") & Brand Story + Tech Matrix */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div
            style={{ backgroundColor: theme.surfaceBg, borderColor: theme.borderSubtle }}
            className="lg:col-span-5 rounded-2xl border p-6 sm:p-8 flex flex-col justify-between gap-6"
          >
            <div className="space-y-4">
              <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: theme.accentHighlightText }}>
                Who {brand.name} Shoes Are Built For
              </p>
              <h2 className="font-display text-3xl font-bold tracking-tight">
                {brand.targetAudience}
              </h2>
              <ul className="space-y-3 pt-1">
                {brand.whoItsFor.map((point, idx) => (
                  <li key={point} className="flex items-start gap-3 text-sm leading-relaxed">
                    <span
                      className="font-mono text-xs font-bold tabular-nums mt-0.5"
                      style={{ color: theme.accentHighlightText }}
                    >
                      0{idx + 1}.
                    </span>
                    <span style={{ color: theme.textMuted }}>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 border-t space-y-2" style={{ borderColor: theme.borderSubtle }}>
              <h3 className="text-sm font-bold">
                Why Choose {brand.name} in India?
              </h3>
              <p className="text-xs sm:text-sm leading-relaxed" style={{ color: theme.textMuted }}>
                {brand.story} Price range spans {brand.priceRangeLabel} across official retail and marketplaces.
              </p>
            </div>
          </div>

          {/* Interactive Brand-Specific Module + Tech Matrix */}
          <div
            style={{ backgroundColor: theme.surfaceBg, borderColor: theme.borderSubtle }}
            className="lg:col-span-7 rounded-2xl border p-6 sm:p-8 space-y-6"
          >
            {/* Brand-tailored interactive experience */}
            {brandId === 'adidas' && (
              <div
                style={{ backgroundColor: theme.surfaceAltBg, borderColor: theme.borderSubtle }}
                className="rounded-xl border p-5 space-y-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <div className="text-xs font-semibold" style={{ color: theme.accentHighlightText }}>
                      Interactive 360° Geometry Viewer
                    </div>
                    <h3 className="text-base font-bold">{flagshipShoe.name}</h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => setViewerAngle((a) => (a >= 15 ? -15 : a + 15))}
                    style={{ backgroundColor: theme.accentBg, color: theme.accentText }}
                    className="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold min-h-[36px]"
                  >
                    <RotateCw className="w-3.5 h-3.5" />
                    <span>Rotate Angle</span>
                  </button>
                </div>

                <div className="aspect-[4/3] max-h-56 mx-auto rounded-xl overflow-hidden flex items-center justify-center bg-black/30">
                  <ShoeImage
                    shoe={flagshipShoe}
                    angle={viewerAngle}
                    mode="photo"
                    className="w-full h-full"
                    imgClassName="w-full h-full object-cover object-center"
                  />
                </div>

                <div className="flex items-center gap-4">
                  <label htmlFor="adidas-angle" className="text-xs whitespace-nowrap" style={{ color: theme.textMuted }}>
                    View Yaw ({viewerAngle}°)
                  </label>
                  <input
                    id="adidas-angle"
                    type="range"
                    min={-15}
                    max={15}
                    value={viewerAngle}
                    onChange={(e) => setViewerAngle(Number(e.target.value))}
                    className="w-full accent-blue-600"
                  />
                </div>
              </div>
            )}

            {brandId === 'asics' && (
              <div
                style={{ backgroundColor: theme.surfaceAltBg, borderColor: theme.borderSubtle }}
                className="rounded-xl border p-5 space-y-4"
              >
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-xs font-semibold" style={{ color: theme.accentHighlightText }}>
                      Asics Biomechanical Gait &amp; GEL Load Lab
                    </div>
                    <h3 className="text-base font-bold">Estimate Concrete Heel Impact Dispersion</h3>
                  </div>
                  <span className="font-mono text-sm font-bold tabular-nums" style={{ color: theme.accentHighlightText }}>
                    {gelDeflection}% Shock Index
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="block space-y-1.5 text-xs">
                    <span className="flex justify-between font-medium">
                      <span>Runner Weight</span>
                      <span className="font-mono tabular-nums">{asicsRunnerWeightKg} kg</span>
                    </span>
                    <input
                      type="range"
                      min={48}
                      max={105}
                      value={asicsRunnerWeightKg}
                      onChange={(e) => setAsicsRunnerWeightKg(Number(e.target.value))}
                      className="w-full accent-[#003DA5]"
                    />
                  </label>

                  <label className="block space-y-1.5 text-xs">
                    <span className="flex justify-between font-medium">
                      <span>Weekly Road Mileage</span>
                      <span className="font-mono tabular-nums">{asicsWeeklyKm} km</span>
                    </span>
                    <input
                      type="range"
                      min={10}
                      max={85}
                      value={asicsWeeklyKm}
                      onChange={(e) => setAsicsWeeklyKm(Number(e.target.value))}
                      className="w-full accent-[#003DA5]"
                    />
                  </label>
                </div>

                <div
                  style={{ backgroundColor: theme.surfaceBg, borderColor: theme.borderSubtle }}
                  className="rounded-lg border p-3.5 flex flex-wrap items-center justify-between gap-2 text-xs"
                >
                  <span style={{ color: theme.textMuted }}>Recommended Kobe Chassis:</span>
                  <span className="font-semibold" style={{ color: theme.accentHighlightText }}>
                    {recommendedAsics}
                  </span>
                </div>
              </div>
            )}

            {brandId === 'woodland' && (
              <div
                style={{ backgroundColor: theme.surfaceAltBg, borderColor: theme.borderSubtle }}
                className="rounded-xl border p-5 space-y-4"
              >
                <h3 className="text-xs font-semibold" style={{ color: theme.accentHighlightText }}>
                  Indian Terrain Lug &amp; Hide Inspector
                </h3>
                <div className="flex flex-wrap gap-2">
                  {(
                    [
                      { id: 'wet-basalt', label: 'Western Ghats Basalt' },
                      { id: 'scree', label: 'Himalayan Scree' },
                      { id: 'monsoon-city', label: 'Monsoon Roads' },
                    ] as const
                  ).map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => setWoodlandSurface(t.id)}
                      style={
                        woodlandSurface === t.id
                          ? { backgroundColor: theme.accentBg, color: theme.accentText }
                          : { borderColor: theme.borderSubtle, color: theme.textPrimary }
                      }
                      className="rounded-lg border px-3 py-1.5 text-xs font-semibold min-h-[36px]"
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
                <div className="space-y-1 text-sm">
                  <div className="font-semibold">{woodlandSpecs[woodlandSurface].title}</div>
                  <div className="font-mono text-xs tabular-nums" style={{ color: theme.accentHighlightText }}>
                    {woodlandSpecs[woodlandSurface].lugDepth} · {woodlandSpecs[woodlandSurface].gripScore}
                  </div>
                  <p className="text-xs pt-1" style={{ color: theme.textMuted }}>
                    {woodlandSpecs[woodlandSurface].note}
                  </p>
                </div>
              </div>
            )}

            {/* Signature Proprietary Tech Matrix */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="font-display text-2xl font-bold tracking-tight">
                  Proprietary {brand.name} Footwear Technology
                </h2>
                <span className="text-xs" style={{ color: theme.textMuted }}>
                  Select tech to inspect
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {brand.signatureTech.map((tech, idx) => {
                  const active = idx === activeTechIndex;
                  return (
                    <button
                      key={tech.name}
                      type="button"
                      onClick={() => setActiveTechIndex(idx)}
                      style={
                        active
                          ? { backgroundColor: theme.accentBg, color: theme.accentText, borderColor: theme.accentBg }
                          : { backgroundColor: theme.surfaceAltBg, color: theme.textPrimary, borderColor: theme.borderSubtle }
                      }
                      className="rounded-xl border p-3.5 text-left transition-colors min-h-[44px]"
                    >
                      <div className="text-sm font-bold">{tech.name}</div>
                      <div
                        className="text-xs mt-0.5 line-clamp-1"
                        style={{ opacity: active ? 0.85 : 0.7 }}
                      >
                        {tech.mechanism}
                      </div>
                    </button>
                  );
                })}
              </div>

              <div
                style={{ backgroundColor: theme.surfaceAltBg, borderColor: theme.borderSubtle }}
                className="rounded-xl border p-4 flex items-start gap-3"
              >
                <ShieldCheck className="w-5 h-5 shrink-0 mt-0.5" style={{ color: theme.accentHighlightText }} />
                <div className="space-y-1">
                  <h3 className="text-sm font-semibold">
                    {brand.signatureTech[activeTechIndex]?.name} —{' '}
                    <span style={{ color: theme.textMuted }}>
                      {brand.signatureTech[activeTechIndex]?.mechanism}
                    </span>
                  </h3>
                  <p className="text-xs sm:text-sm" style={{ color: theme.textMuted }}>
                    {brand.signatureTech[activeTechIndex]?.benefit}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 3. 8-SKU Brand Product Grid with Category & Sort Controls */}
        <section aria-labelledby="brand-grid-heading" className="space-y-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <p className="text-xs" style={{ color: theme.textMuted }}>
                {brand.name} India Lineup · {brandShoes.length} Models Shown
              </p>
              <h2 id="brand-grid-heading" className="font-display text-3xl font-bold tracking-tight">
                {brand.name} Performance &amp; Lifestyle Catalog
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              {/* Category Segmented Filter */}
              <div
                style={{ backgroundColor: theme.surfaceBg, borderColor: theme.borderSubtle }}
                className="flex flex-wrap items-center gap-1 rounded-lg border p-1"
              >
                {availableCategories.map((cat) => {
                  const active = categoryFilter === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setCategoryFilter(cat)}
                      style={
                        active
                          ? { backgroundColor: theme.accentBg, color: theme.accentText }
                          : { color: theme.textMuted }
                      }
                      className="rounded-md px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors min-h-[36px]"
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>

              {/* Sort Dropdown */}
              <div className="flex items-center gap-2">
                <SlidersHorizontal className="w-4 h-4" style={{ color: theme.textMuted }} />
                <label htmlFor="brand-sort" className="sr-only">
                  Sort models
                </label>
                <select
                  id="brand-sort"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                  style={{
                    backgroundColor: theme.surfaceBg,
                    color: theme.textPrimary,
                    borderColor: theme.borderSubtle,
                  }}
                  className="rounded-lg border px-3 py-2 text-xs font-semibold min-h-[40px]"
                >
                  <option value="featured">Featured Order</option>
                  <option value="price-asc">Price: Low to High (₹)</option>
                  <option value="price-desc">Price: High to Low (₹)</option>
                  <option value="weight-asc">Lightest Weight (g)</option>
                </select>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {brandShoes.map((shoe) => (
              <ShoeCard
                key={shoe.id}
                shoe={shoe}
                isCompared={compareIds.includes(shoe.id)}
                onToggleCompare={onToggleCompare}
                onInspect={onInspectShoe}
                themeOverride={theme}
              />
            ))}
          </div>
        </section>

        {/* Contextual Internal Linking Strip */}
        <section
          style={{ backgroundColor: theme.surfaceBg, borderColor: theme.borderSubtle }}
          className="rounded-2xl border p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
        >
          <div className="space-y-1">
            <h2 className="font-display text-2xl font-bold tracking-tight">
              Continue Exploring {primaryCategory} Shoes &amp; Buyer Guides
            </h2>
            <p className="text-xs sm:text-sm" style={{ color: theme.textMuted }}>
              Cross-shop {brand.name} against competing Indian and global models or read field testing reports.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-xs font-bold">
            <a
              href={getViewPath('catalog', { category: primaryCategory })}
              onClick={(e) => handleLink(e, () => onOpenCatalogWithFilter({ category: primaryCategory }))}
              style={{ color: theme.accentHighlightText }}
              className="inline-flex items-center gap-1 hover:underline"
            >
              <span>Filter All {primaryCategory} Shoes in Catalog</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
            <a
              href={getBlogPath(relatedBlogId)}
              onClick={(e) => handleLink(e, () => onOpenBlogArticle(relatedBlogId))}
              style={{ color: theme.accentHighlightText }}
              className="inline-flex items-center gap-1 hover:underline"
            >
              <span>Read Indian Footwear Engineering Guide</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </section>
      </main>
    </div>
  );
}
