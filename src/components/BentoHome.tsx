import { MouseEvent, useState, useEffect } from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Compass,
  Footprints,
  IndianRupee,
  Scale,
  Timer,
} from 'lucide-react';
import { BRANDS } from '../data/brands';
import { BLOG_ARTICLES } from '../data/blog';
import { SHOES, SHOE_MAP } from '../data/shoes';
import { BrandId, CatalogFilters, ShoeSKU } from '../types/footwear';
import { getBlogPath, getBrandPath, getViewPath } from '../utils/seo';
import { ShoeCard } from './ShoeCard';

interface BentoHomeProps {
  compareIds: string[];
  onToggleCompare: (id: string) => void;
  onInspectShoe: (shoe: ShoeSKU) => void;
  onSelectBrand: (brandId: BrandId) => void;
  onOpenCatalogWithFilter: (partial: Partial<CatalogFilters>) => void;
  onLaunchComparePreset: (ids: string[]) => void;
  onOpenGaitFinder: () => void;
  onOpenBlogArticle: (articleId: string | null) => void;
}

interface SpotlightSlide {
  id: string;
  brandId: BrandId;
  shoeId: string;
  kicker: string;
  headline: string;
  summary: string;
  image: string;
  alt: string;
  width: number;
  height: number;
  priceLabel: string;
}

const SPOTLIGHT_SLIDES: SpotlightSlide[] = [
  {
    id: 'slide-nike',
    brandId: 'nike',
    shoeId: 'nike-alphafly-3',
    kicker: 'Marathon Race Day · Nike ZoomX',
    headline: 'Carbon-Plated Propulsion for Sub-3-Hour Roads',
    summary:
      'Dual Air Zoom pods meet full-length ZoomX foam and ventilated Atomknit built for humid coastal Indian marathons.',
    image: '/src/assets/images/nike-alphafly-volt-running-shoe.jpg',
    alt: 'Nike Alphafly 3 volt marathon supershoe with ZoomX carbon plate on dark road',
    width: 960,
    height: 536,
    priceLabel: '₹22,795',
  },
  {
    id: 'slide-asics',
    brandId: 'asics',
    shoeId: 'asics-gel-kayano-31',
    kicker: 'Biomechanical Stability · Asics PureGEL',
    headline: 'Knees Protected Across 42.2 km of Concrete',
    summary:
      '4D Guidance technology adapts dynamically as arches fatigue late in Tata Mumbai or Bengaluru marathon builds.',
    image: '/src/assets/images/asics-gel-kayano-running-shoe.jpg',
    alt: 'Asics GEL-KAYANO 31 stability running shoe engineered for marathon concrete support',
    width: 800,
    height: 598,
    priceLabel: '₹15,999',
  },
  {
    id: 'slide-reebok',
    brandId: 'reebok',
    shoeId: 'reebok-nano-x4',
    kicker: 'Strength & CrossFit · Reebok Lift Chassis',
    headline: 'Zero-Compression Heel for Heavy Barbell Sets',
    summary:
      'Ventilated Flexweave mesh and a structured TPU heel dome transition smoothly from squats to short sled sprints.',
    image: '/src/assets/images/reebok-crossfit-gym-training-shoe.jpg',
    alt: 'Reebok Nano X4 cross-training gym shoe built for heavy lifting and HIIT',
    width: 800,
    height: 598,
    priceLabel: '₹11,999',
  },
  {
    id: 'slide-woodland',
    brandId: 'woodland',
    shoeId: 'woodland-olive-trail-mid',
    kicker: 'Western Ghats Monsoon · Woodland Nubuck',
    headline: '6mm Self-Cleaning Lugs Built for Wet Basalt',
    summary:
      'Oiled full-grain nubuck and rust-proof brass eyelets shield ankles across Sahyadri monsoon trails and Ladakh highways.',
    image: '/src/assets/images/woodland-olive-nubuck-trekking-boot.jpg',
    alt: 'Woodland olive oiled nubuck trekking boot with deep monsoon grip lugs',
    width: 800,
    height: 598,
    priceLabel: '₹4,795',
  },
];

const TRENDING_IDS = [
  'nike-pegasus-41',
  'asics-novablast-4',
  'puma-deviate-nitro-3',
  'campus-hurricane',
  'skechers-go-walk-arch-fit-2',
  'sparx-sm-677',
  'redtape-athleisure-flow',
  'woodland-camel-gc-186',
];

const HOME_FAQS = [
  {
    question: 'Which sports shoe brand is best in India under ₹2,000?',
    answer:
      'Campus and Sparx lead the Indian under-₹2,000 category for daily running and morning walking thanks to wide forefoot lasts and Air Capsule or dual-density Phylon cushioning. Red Tape stands out under ₹2,200 for clean smart-casual office sneakers.',
  },
  {
    question: 'Which running shoes offer the best monsoon wet-road grip in India?',
    answer:
      'Adidas shoes equipped with Continental rubber and Puma trainers featuring PUMAGRIP provide the strongest braking traction on wet Indian asphalt and painted zebra crossings. For muddy Western Ghats or Himalayan trails, Woodland 6mm lugged boots excel.',
  },
  {
    question: 'What running shoes are best for flat feet and knee pain on concrete?',
    answer:
      'Runners with flat feet or overpronation get the most reliable concrete knee support from adaptive stability models like the Asics GEL-KAYANO 31 and GT-2000 12. For all-day walking and standing work shifts, Skechers Arch Fit offers podiatrist-certified arch contouring.',
  },
];

export function BentoHome({
  compareIds,
  onToggleCompare,
  onInspectShoe,
  onSelectBrand,
  onOpenCatalogWithFilter,
  onLaunchComparePreset,
  onOpenGaitFinder,
  onOpenBlogArticle,
}: BentoHomeProps) {
  const [slideIdx, setSlideIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % SPOTLIGHT_SLIDES.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  const handleLinkClick = (e: MouseEvent<HTMLAnchorElement>, fn: () => void) => {
    if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
      e.preventDefault();
      fn();
    }
  };

  const activeSlide = SPOTLIGHT_SLIDES[slideIdx];
  const trendingShoes = TRENDING_IDS.map((id) => SHOE_MAP[id]).filter(Boolean);

  return (
    <main className="mx-auto max-w-[1360px] px-4 py-6 sm:px-6 lg:px-8 space-y-12">
      {/* Stable Page-Level Primary H1 Introduction */}
      <section aria-labelledby="home-primary-heading" className="flex flex-col md:flex-row md:items-end justify-between gap-3">
        <div>
          <p className="text-xs font-medium text-[#CCFF00] uppercase tracking-wider">
            India Sports Footwear Comparison Platform · ₹799 to ₹24,995
          </p>
          <h1 id="home-primary-heading" className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
            Best Sports Shoes in India: Compare Top 10 Brands
          </h1>
        </div>
        <p className="text-xs sm:text-sm text-zinc-400 max-w-md">
          Evaluate cushioning foams, heel drops, monsoon grip, and live prices across Nike, Adidas, Puma, Asics, Skechers, Campus, Sparx, and Woodland.
        </p>
      </section>

      {/* SECTION 1: 12-Column Bento Hero Grid */}
      <section aria-label="Featured spotlight and comparison tools" className="grid grid-cols-1 lg:grid-cols-12 gap-5">
        {/* Left 8-col Hero Spotlight Bento Cell */}
        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="lg:col-span-8 relative rounded-2xl border border-white/10 bg-[#111115] overflow-hidden min-h-[390px] sm:min-h-[440px] lg:min-h-[500px] flex flex-col justify-between"
        >
          <img
            src={activeSlide.image}
            alt={activeSlide.alt}
            width={activeSlide.width}
            height={activeSlide.height}
            loading="eager"
            decoding="async"
            fetchPriority="high"
            referrerPolicy="no-referrer"
            className="absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-500"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/70 to-[#050505]/25"
          />

          {/* Top Bar inside Hero */}
          <div className="relative z-10 flex items-center justify-between p-5 sm:p-8 gap-2">
            <p className="text-xs font-medium tracking-wider uppercase text-[#CCFF00]">
              {activeSlide.kicker}
            </p>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() =>
                  setSlideIdx((prev) => (prev - 1 + SPOTLIGHT_SLIDES.length) % SPOTLIGHT_SLIDES.length)
                }
                aria-label="Previous brand spotlight"
                className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/20 bg-black/50 text-white hover:bg-black/80 transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setSlideIdx((prev) => (prev + 1) % SPOTLIGHT_SLIDES.length)}
                aria-label="Next brand spotlight"
                className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/20 bg-black/50 text-white hover:bg-black/80 transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Bottom Content inside Hero */}
          <div className="relative z-10 p-5 sm:p-8 space-y-4 sm:space-y-5 max-w-2xl">
            <h2 className="font-display text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[0.98]">
              {activeSlide.headline}
            </h2>
            <p className="text-sm sm:text-base text-zinc-200 leading-relaxed max-w-xl">
              {activeSlide.summary}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => {
                  const s = SHOE_MAP[activeSlide.shoeId];
                  if (s) onInspectShoe(s);
                }}
                className="inline-flex items-center gap-2 rounded-lg bg-[#CCFF00] px-5 py-2.5 text-sm font-bold text-[#050505] hover:bg-[#d8ff33] transition-colors min-h-[44px] whitespace-nowrap"
              >
                <span>Inspect Model · {activeSlide.priceLabel}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <a
                href={getBrandPath(activeSlide.brandId)}
                onClick={(e) => handleLinkClick(e, () => onSelectBrand(activeSlide.brandId))}
                className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-black/60 px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/15 transition-colors min-h-[44px] whitespace-nowrap"
              >
                <span>Explore {activeSlide.brandId.charAt(0).toUpperCase() + activeSlide.brandId.slice(1)} India Lineup</span>
              </a>
            </div>

            {/* Slide Indicator Bars */}
            <div className="flex items-center gap-2 pt-1" role="tablist" aria-label="Spotlight slides">
              {SPOTLIGHT_SLIDES.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  role="tab"
                  aria-selected={idx === slideIdx}
                  aria-label={`Show ${s.brandId} spotlight`}
                  onClick={() => setSlideIdx(idx)}
                  className={`h-1.5 rounded-sm transition-all ${
                    idx === slideIdx ? 'w-10 bg-[#CCFF00]' : 'w-4 bg-white/30 hover:bg-white/55'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Right 4-col Stacked Bento Modules */}
        <div className="lg:col-span-4 flex flex-col gap-5">
          {/* Teaser Card 1: 3-Way Telemetry Comparison Presets */}
          <div className="flex-1 rounded-2xl border border-white/10 bg-[#111115] p-6 flex flex-col justify-between gap-5">
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs text-zinc-400">
                <span>Side-by-Side Comparison</span>
                <span className="font-mono tabular-nums text-[#CCFF00]">80 SKUs</span>
              </div>
              <h2 className="font-display text-2xl font-bold tracking-tight text-white">
                Compare Specs, Foam &amp; Live India Pricing
              </h2>
              <p className="text-xs sm:text-sm text-zinc-400 leading-relaxed">
                Stack up to 3 models across weight, heel drop, monsoon grip, and Amazon/Flipkart/Myntra pricing.
              </p>
            </div>

            <div className="space-y-2.5">
              <a
                href="/compare"
                onClick={(e) =>
                  handleLinkClick(e, () =>
                    onLaunchComparePreset([
                      'nike-pegasus-41',
                      'adidas-adizero-sl2',
                      'asics-novablast-4',
                    ])
                  )
                }
                className="w-full flex items-center justify-between rounded-xl border border-white/10 bg-[#18181E] px-4 py-3 text-left hover:border-[#CCFF00]/60 transition-colors min-h-[44px]"
              >
                <div>
                  <div className="text-xs font-semibold text-white">
                    Daily Road Runners (₹10k–₹14k)
                  </div>
                  <div className="text-xs text-zinc-400">
                    Pegasus 41 · Adizero SL2 · Novablast 4
                  </div>
                </div>
                <Scale className="w-4 h-4 text-[#CCFF00] shrink-0" />
              </a>

              <a
                href="/compare"
                onClick={(e) =>
                  handleLinkClick(e, () =>
                    onLaunchComparePreset([
                      'campus-hurricane',
                      'sparx-sm-677',
                      'redtape-velocity-knit',
                    ])
                  )
                }
                className="w-full flex items-center justify-between rounded-xl border border-white/10 bg-[#18181E] px-4 py-3 text-left hover:border-[#CCFF00]/60 transition-colors min-h-[44px]"
              >
                <div>
                  <div className="text-xs font-semibold text-white">
                    Value Champions (Under ₹2,000)
                  </div>
                  <div className="text-xs text-zinc-400">
                    Campus Hurricane · Sparx SM-677 · Red Tape Knit
                  </div>
                </div>
                <Scale className="w-4 h-4 text-[#CCFF00] shrink-0" />
              </a>
            </div>
          </div>

          {/* Teaser Card 2: 60-Second Gait Finder */}
          <div className="rounded-2xl border border-white/10 bg-[#111115] p-6 flex flex-col justify-between gap-4">
            <div className="space-y-1.5">
              <div className="text-xs text-[#CCFF00] font-medium">60-Second Shoe Match</div>
              <h2 className="font-display text-2xl font-bold tracking-tight text-white">
                Gait Finder &amp; Indian Climate Guide
              </h2>
              <p className="text-xs sm:text-sm text-zinc-400">
                Match your pronation, budget in ₹, and monsoon or summer asphalt terrain.
              </p>
            </div>
            <a
              href="/gait-finder"
              onClick={(e) => handleLinkClick(e, onOpenGaitFinder)}
              className="w-full inline-flex items-center justify-center gap-2 rounded-lg border border-[#CCFF00]/50 bg-[#CCFF00]/10 px-4 py-2.5 text-sm font-semibold text-[#CCFF00] hover:bg-[#CCFF00] hover:text-[#050505] transition-colors min-h-[44px]"
            >
              <Timer className="w-4 h-4" />
              <span>Start 60-Second Gait Finder</span>
            </a>
          </div>
        </div>
      </section>

      {/* SECTION 2: Quick-Filter Entry Points (4 Bento Tiles) */}
      <section aria-labelledby="quick-discovery-heading">
        <h2 id="quick-discovery-heading" className="sr-only">
          Filter Indian Sports Shoes by Sport, Budget, Comfort, and Terrain
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <a
            href={getViewPath('catalog', { category: 'Running' })}
            onClick={(e) =>
              handleLinkClick(e, () => onOpenCatalogWithFilter({ category: 'Running', budget: 'all' }))
            }
            className="group relative rounded-2xl border border-white/10 bg-[#111115] p-5 text-left hover:border-[#CCFF00]/60 transition-colors flex flex-col justify-between gap-4 min-h-[156px]"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs text-zinc-400">By Sport</span>
              <Footprints className="w-5 h-5 text-[#CCFF00]" />
            </div>
            <div>
              <h3 className="font-display text-2xl font-bold text-white group-hover:text-[#CCFF00] transition-colors">
                Running &amp; Training
              </h3>
              <p className="mt-1 text-xs text-zinc-400">
                Carbon racers, road trainers, and CrossFit lifting shoes
              </p>
            </div>
          </a>

          <a
            href={getViewPath('catalog', { budget: 'under-2000' })}
            onClick={(e) =>
              handleLinkClick(e, () => onOpenCatalogWithFilter({ category: 'All', budget: 'under-2000' }))
            }
            className="group relative rounded-2xl border border-white/10 bg-[#111115] p-5 text-left hover:border-[#CCFF00]/60 transition-colors flex flex-col justify-between gap-4 min-h-[156px]"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs text-zinc-400">By Budget</span>
              <IndianRupee className="w-5 h-5 text-[#CCFF00]" />
            </div>
            <div>
              <h3 className="font-display text-2xl font-bold text-white group-hover:text-[#CCFF00] transition-colors">
                Value Under ₹2,000
              </h3>
              <p className="mt-1 text-xs text-zinc-400">
                Campus, Sparx, and Red Tape tested for daily Tier 1–3 roads
              </p>
            </div>
          </a>

          <a
            href={getViewPath('catalog', { category: 'Comfort' })}
            onClick={(e) =>
              handleLinkClick(e, () => onOpenCatalogWithFilter({ category: 'Comfort', budget: 'all' }))
            }
            className="group relative rounded-2xl border border-white/10 bg-[#111115] p-5 text-left hover:border-[#CCFF00]/60 transition-colors flex flex-col justify-between gap-4 min-h-[156px]"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs text-zinc-400">By Comfort</span>
              <Scale className="w-5 h-5 text-[#CCFF00]" />
            </div>
            <div>
              <h3 className="font-display text-2xl font-bold text-white group-hover:text-[#CCFF00] transition-colors">
                Arch Fit &amp; Recovery
              </h3>
              <p className="mt-1 text-xs text-zinc-400">
                All-day walking, plantar relief, and hands-free Slip-ins
              </p>
            </div>
          </a>

          <a
            href={getViewPath('catalog', { category: 'Outdoor' })}
            onClick={(e) =>
              handleLinkClick(e, () => onOpenCatalogWithFilter({ category: 'Outdoor', budget: 'all' }))
            }
            className="group relative rounded-2xl border border-white/10 bg-[#111115] p-5 text-left hover:border-[#CCFF00]/60 transition-colors flex flex-col justify-between gap-4 min-h-[156px]"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs text-zinc-400">By Terrain</span>
              <Compass className="w-5 h-5 text-[#CCFF00]" />
            </div>
            <div>
              <h3 className="font-display text-2xl font-bold text-white group-hover:text-[#CCFF00] transition-colors">
                Monsoon &amp; Trail Grip
              </h3>
              <p className="mt-1 text-xs text-zinc-400">
                Oiled nubuck boots and lugged mountain runners
              </p>
            </div>
          </a>
        </div>
      </section>

      {/* SECTION 3: Top 10 Indian Sports Shoe Brands Matrix */}
      <section aria-labelledby="brands-heading" className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <p className="text-xs text-zinc-400">Brand Experiences · 10 Distinct Design Languages</p>
            <h2 id="brands-heading" className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
              Explore All 10 Footwear Brands in India
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-zinc-400 max-w-md">
            Select any brand to enter its custom showcase page, audience breakdown, proprietary foam tech, and 8-SKU lineup.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {BRANDS.map((brand) => {
            const skuCount = SHOES.filter((s) => s.brandId === brand.id).length;
            const isWide = brand.heroImage.includes('nike-alphafly-volt-running-shoe');
            return (
              <a
                key={brand.id}
                href={getBrandPath(brand.id)}
                onClick={(e) => handleLinkClick(e, () => onSelectBrand(brand.id))}
                className="group rounded-xl border border-white/10 bg-[#111115] overflow-hidden text-left hover:border-white/30 transition-all duration-200 hover:-translate-y-0.5 flex flex-col justify-between"
              >
                <div className="relative w-full aspect-[4/3] bg-[#17171D] overflow-hidden">
                  <img
                    src={brand.heroImage}
                    alt={`${brand.name} sports shoe showcase in India`}
                    width={isWide ? 960 : 800}
                    height={isWide ? 536 : 598}
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.05]"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-[#111115] via-black/20 to-transparent"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute top-3 right-3 h-2 w-7 rounded-sm"
                    style={{ backgroundColor: brand.theme.accentBg }}
                  />
                </div>

                <div className="p-4 flex flex-col justify-between gap-3 flex-1 w-full">
                  <div>
                    <h3
                      className="font-display text-2xl font-bold tracking-tight"
                      style={{ color: brand.theme.isDark ? brand.theme.accentHighlightText : '#FFFFFF' }}
                    >
                      {brand.name}
                    </h3>
                    <div className="text-xs font-medium text-zinc-200 line-clamp-1 mt-0.5">
                      {brand.tierLabel}
                    </div>
                    <div className="font-mono text-xs text-zinc-400 tabular-nums mt-0.5">
                      {brand.priceRangeLabel} · {skuCount} models
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-2.5 border-t border-white/10 text-xs font-semibold text-zinc-300 group-hover:text-[#CCFF00]">
                    <span>Explore {brand.name} Shoes</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                  </div>
                </div>
              </a>
            );
          })}
        </div>
      </section>

      {/* SECTION 4: Featured & Trending Shoes Across India */}
      <section aria-labelledby="trending-heading" className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <p className="text-xs text-zinc-400">Curated India Picks · ₹1,149 to ₹15,999</p>
            <h2 id="trending-heading" className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
              Trending Footwear Across Price Tiers
            </h2>
          </div>
          <a
            href="/catalog"
            onClick={(e) =>
              handleLinkClick(e, () =>
                onOpenCatalogWithFilter({ category: 'All', brandId: 'All', budget: 'all' })
              )
            }
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#CCFF00] hover:underline whitespace-nowrap"
          >
            <span>Browse All {SHOES.length} Sports Shoes in Catalog</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {trendingShoes.map((shoe) => (
            <ShoeCard
              key={shoe.id}
              shoe={shoe}
              isCompared={compareIds.includes(shoe.id)}
              onToggleCompare={onToggleCompare}
              onInspect={onInspectShoe}
            />
          ))}
        </div>
      </section>

      {/* SECTION 5: Editorial Blog & Long-Form Footwear Guides */}
      <section aria-labelledby="journal-heading" className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <p className="text-xs text-zinc-400">PaceGrid Journal · In-Depth Testing &amp; Foam Analysis</p>
            <h2 id="journal-heading" className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
              Long-Form Footwear Guides for India
            </h2>
          </div>
          <a
            href="/blog"
            onClick={(e) => handleLinkClick(e, () => onOpenBlogArticle(null))}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#CCFF00] hover:underline whitespace-nowrap"
          >
            <span>All Footwear Buying Guides</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {BLOG_ARTICLES.map((article) => {
            const articleHref = getBlogPath(article.id);
            const isWide = article.coverImage.includes('nike-alphafly-volt-running-shoe');
            return (
              <article
                key={article.id}
                className="group rounded-2xl border border-white/10 bg-[#111115] overflow-hidden flex flex-col justify-between transition-transform duration-200 hover:-translate-y-0.5 hover:border-white/25"
              >
                <div>
                  <a
                    href={articleHref}
                    onClick={(e) => handleLinkClick(e, () => onOpenBlogArticle(article.id))}
                    className="relative w-full aspect-[16/10] bg-[#17171D] overflow-hidden block text-left"
                  >
                    <img
                      src={article.coverImage}
                      alt={article.coverAlt}
                      width={isWide ? 960 : 800}
                      height={isWide ? 536 : 598}
                      loading="lazy"
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-[1.04]"
                    />
                    <div
                      aria-hidden="true"
                      className="absolute inset-0 bg-gradient-to-t from-[#111115] via-transparent to-transparent"
                    />
                  </a>

                  <div className="p-5 space-y-2.5">
                    <div className="flex flex-wrap items-center gap-2 text-xs text-zinc-400">
                      <span className="font-semibold text-[#CCFF00]">{article.category}</span>
                      <span aria-hidden="true">·</span>
                      <span>{article.readTime}</span>
                    </div>

                    <h3 className="font-display text-2xl font-bold text-white leading-tight">
                      <a
                        href={articleHref}
                        onClick={(e) => handleLinkClick(e, () => onOpenBlogArticle(article.id))}
                        className="text-left hover:text-[#CCFF00] transition-colors"
                      >
                        {article.title}
                      </a>
                    </h3>

                    <p className="text-xs text-zinc-400 leading-relaxed line-clamp-3">
                      {article.subtitle}
                    </p>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-3 border-t border-white/10 flex items-center justify-between text-xs">
                  <span className="text-zinc-400">{article.author}</span>
                  <a
                    href={articleHref}
                    onClick={(e) => handleLinkClick(e, () => onOpenBlogArticle(article.id))}
                    className="inline-flex items-center gap-1 font-bold text-[#CCFF00] hover:underline"
                  >
                    <span>Read Guide</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* SECTION 6: AI Search & Featured Snippet Ready FAQ */}
      <section aria-labelledby="home-faq-heading" className="rounded-2xl border border-white/10 bg-[#111115] p-6 sm:p-8 space-y-6">
        <div className="space-y-1">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#CCFF00]">
            Buyer Quick Answers · Indian Market
          </p>
          <h2 id="home-faq-heading" className="font-display text-3xl font-bold text-white tracking-tight">
            Frequently Asked Questions About Sports Shoes in India
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {HOME_FAQS.map((faq) => (
            <div
              key={faq.question}
              className="rounded-xl border border-white/10 bg-[#18181E] p-5 space-y-2"
            >
              <h3 className="text-base font-bold text-white leading-snug">{faq.question}</h3>
              <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">{faq.answer}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
