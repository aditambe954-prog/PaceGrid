import { MouseEvent, useState, useEffect, useCallback } from 'react';
import { BRANDS } from './data/brands';
import { SHOE_MAP } from './data/shoes';
import { AppView, BrandId, CatalogFilters, ShoeSKU } from './types/footwear';
import {
  applyPageSEO,
  getBrandPath,
  getViewPath,
  parseRouteFromLocation,
} from './utils/seo';
import { Header } from './components/Header';
import { BentoHome } from './components/BentoHome';
import { BrandShowcase } from './components/BrandShowcase';
import { CatalogView } from './components/CatalogView';
import { CompareView } from './components/CompareView';
import { GaitFinder } from './components/GaitFinder';
import { BlogView } from './components/BlogView';
import { NotFoundView } from './components/NotFoundView';
import { SearchModal } from './components/SearchModal';
import { ShoeDetailModal } from './components/ShoeDetailModal';

const COMPARE_STORAGE_KEY = 'pacegrid_compare_ids_v1';

const DEFAULT_COMPARE = ['nike-pegasus-41', 'adidas-adizero-sl2', 'asics-novablast-4'];

const INITIAL_FILTERS: CatalogFilters = {
  category: 'All',
  brandId: 'All',
  budget: 'all',
  sizeUK: 'All',
  climate: 'All',
  cushioningQuery: '',
  sortBy: 'featured',
};

export default function App() {
  const [initialRoute] = useState(() =>
    parseRouteFromLocation(window.location.pathname, window.location.search)
  );

  const [activeView, setActiveView] = useState<AppView>(initialRoute.view);
  const [selectedBrandId, setSelectedBrandId] = useState<BrandId>(initialRoute.brandId);
  const [selectedArticleId, setSelectedArticleId] = useState<string | null>(initialRoute.articleId);
  const [catalogFilters, setCatalogFilters] = useState<CatalogFilters>(() => ({
    ...INITIAL_FILTERS,
    ...(initialRoute.catalogPartial || {}),
  }));
  const [compareIds, setCompareIds] = useState<string[]>(() => {
    try {
      const saved = window.localStorage.getItem(COMPARE_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.every((id) => typeof id === 'string' && SHOE_MAP[id])) {
          return parsed.slice(0, 3);
        }
      }
    } catch {
      // ignore storage errors
    }
    return DEFAULT_COMPARE;
  });

  const [searchOpen, setSearchOpen] = useState(false);
  const [inspectedShoe, setInspectedShoe] = useState<ShoeSKU | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  // Normalize non-canonical paths on mount (e.g. /brands/redtape -> /brands/red-tape)
  useEffect(() => {
    if (initialRoute.needsCanonicalReplace) {
      const targetUrl = `${initialRoute.canonicalPath}${window.location.search}`;
      window.history.replaceState(null, '', targetUrl);
    }
  }, [initialRoute]);

  // Sync browser back/forward navigation
  useEffect(() => {
    const onPopState = () => {
      const next = parseRouteFromLocation(window.location.pathname, window.location.search);
      setActiveView(next.view);
      setSelectedBrandId(next.brandId);
      setSelectedArticleId(next.articleId);
      if (next.catalogPartial) {
        setCatalogFilters({ ...INITIAL_FILTERS, ...next.catalogPartial });
      }
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Apply dynamic per-page SEO title, meta description, canonical, OG tags, and JSON-LD
  useEffect(() => {
    applyPageSEO(activeView, selectedBrandId, selectedArticleId);
  }, [activeView, selectedBrandId, selectedArticleId]);

  useEffect(() => {
    try {
      window.localStorage.setItem(COMPARE_STORAGE_KEY, JSON.stringify(compareIds));
    } catch {
      // ignore storage errors
    }
  }, [compareIds]);

  useEffect(() => {
    if (!notice) return;
    const t = window.setTimeout(() => setNotice(null), 2800);
    return () => window.clearTimeout(t);
  }, [notice]);

  const pushPath = useCallback((path: string) => {
    const current = `${window.location.pathname}${window.location.search}`;
    if (current !== path) {
      window.history.pushState(null, '', path);
    }
  }, []);

  const navigateTo = useCallback(
    (view: AppView) => {
      setActiveView(view);
      if (view === 'blog') {
        setSelectedArticleId(null);
      }
      pushPath(
        getViewPath(view, {
          brandId: view === 'brand' ? selectedBrandId : undefined,
        })
      );
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [pushPath, selectedBrandId]
  );

  const handleOpenBlogArticle = useCallback(
    (articleId: string | null) => {
      setSelectedArticleId(articleId);
      setActiveView('blog');
      pushPath(getViewPath('blog', { articleId }));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [pushPath]
  );

  const handleSelectBrand = useCallback(
    (brandId: BrandId) => {
      setSelectedBrandId(brandId);
      setActiveView('brand');
      pushPath(getBrandPath(brandId));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [pushPath]
  );

  const handleOpenCatalogWithFilter = useCallback(
    (partial: Partial<CatalogFilters>) => {
      const next = { ...INITIAL_FILTERS, ...partial };
      setCatalogFilters(next);
      setActiveView('catalog');
      pushPath(
        getViewPath('catalog', {
          category: next.category !== 'All' ? next.category : undefined,
          budget: next.budget !== 'all' ? next.budget : undefined,
        })
      );
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [pushPath]
  );

  const handleToggleCompare = useCallback((shoeId: string) => {
    setCompareIds((prev) => {
      if (prev.includes(shoeId)) {
        return prev.filter((id) => id !== shoeId);
      }
      if (prev.length >= 3) {
        setNotice('Comparison supports up to 3 shoes at once. Open Compare to swap a slot.');
        return prev;
      }
      const shoe = SHOE_MAP[shoeId];
      if (shoe) setNotice(`Added ${shoe.name} to Compare (${prev.length + 1}/3).`);
      return [...prev, shoeId];
    });
  }, []);

  const handleLaunchComparePreset = useCallback(
    (ids: string[]) => {
      setCompareIds(ids.slice(0, 3));
      navigateTo('compare');
    },
    [navigateTo]
  );

  const handleFooterLink = (e: MouseEvent<HTMLAnchorElement>, action: () => void) => {
    if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
      e.preventDefault();
      action();
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#050505] text-[#F4F4F6]">
      <Header
        activeView={activeView}
        compareCount={compareIds.length}
        onNavigate={navigateTo}
        onOpenSearch={() => setSearchOpen(true)}
      />

      {/* Active View */}
      <div className="flex-1">
        {activeView === 'home' && (
          <BentoHome
            compareIds={compareIds}
            onToggleCompare={handleToggleCompare}
            onInspectShoe={setInspectedShoe}
            onSelectBrand={handleSelectBrand}
            onOpenCatalogWithFilter={handleOpenCatalogWithFilter}
            onLaunchComparePreset={handleLaunchComparePreset}
            onOpenGaitFinder={() => navigateTo('gait-finder')}
            onOpenBlogArticle={handleOpenBlogArticle}
          />
        )}

        {activeView === 'brand' && (
          <BrandShowcase
            brandId={selectedBrandId}
            compareIds={compareIds}
            onSelectBrand={handleSelectBrand}
            onToggleCompare={handleToggleCompare}
            onInspectShoe={setInspectedShoe}
            onBackHome={() => navigateTo('home')}
            onLaunchBrandCompare={handleLaunchComparePreset}
            onOpenCatalogWithFilter={handleOpenCatalogWithFilter}
            onOpenBlogArticle={handleOpenBlogArticle}
          />
        )}

        {activeView === 'catalog' && (
          <CatalogView
            filters={catalogFilters}
            compareIds={compareIds}
            onUpdateFilters={setCatalogFilters}
            onToggleCompare={handleToggleCompare}
            onInspectShoe={setInspectedShoe}
            onNavigateHome={() => navigateTo('home')}
            onNavigateCompare={() => navigateTo('compare')}
            onNavigateGaitFinder={() => navigateTo('gait-finder')}
          />
        )}

        {activeView === 'compare' && (
          <CompareView
            compareIds={compareIds}
            onSetCompareIds={setCompareIds}
            onInspectShoe={setInspectedShoe}
            onNavigateHome={() => navigateTo('home')}
            onNavigateCatalog={() => navigateTo('catalog')}
            onNavigateGaitFinder={() => navigateTo('gait-finder')}
          />
        )}

        {activeView === 'gait-finder' && (
          <GaitFinder
            onInspectShoe={setInspectedShoe}
            onLaunchCompare={handleLaunchComparePreset}
            onNavigateHome={() => navigateTo('home')}
            onNavigateCatalog={() => navigateTo('catalog')}
            onOpenBlogArticle={handleOpenBlogArticle}
          />
        )}

        {activeView === 'blog' && (
          <BlogView
            activeArticleId={selectedArticleId}
            compareIds={compareIds}
            onSelectArticle={handleOpenBlogArticle}
            onToggleCompare={handleToggleCompare}
            onInspectShoe={setInspectedShoe}
            onLaunchComparePreset={handleLaunchComparePreset}
            onNavigateHome={() => navigateTo('home')}
            onSelectBrand={handleSelectBrand}
            onNavigateCatalog={() => navigateTo('catalog')}
            onNavigateGaitFinder={() => navigateTo('gait-finder')}
          />
        )}

        {activeView === 'not-found' && (
          <NotFoundView
            attemptedPath={window.location.pathname}
            onNavigate={navigateTo}
            onSelectBrand={handleSelectBrand}
            onOpenSearch={() => setSearchOpen(true)}
          />
        )}
      </div>

      {/* Quiet Editorial Footer with Crawlable Anchor Links */}
      <footer className="border-t border-white/10 bg-[#050505] mt-16">
        <div className="mx-auto max-w-[1360px] px-4 py-10 sm:px-6 lg:px-8 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            <div className="md:col-span-4 space-y-2">
              <div className="font-display text-2xl font-bold text-white">PaceGrid</div>
              <p className="text-xs text-zinc-400 leading-relaxed max-w-sm">
                India’s sports footwear showcase and comparison platform spanning 10 global and homegrown brands across 80+ models.
              </p>
            </div>

            <div className="md:col-span-5 space-y-2">
              <div className="text-xs font-semibold text-zinc-300">Brand Landing Pages</div>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-xs text-zinc-400">
                {BRANDS.map((b) => (
                  <a
                    key={b.id}
                    href={getBrandPath(b.id)}
                    onClick={(e) => handleFooterLink(e, () => handleSelectBrand(b.id))}
                    className="text-left hover:text-[#CCFF00] transition-colors"
                  >
                    {b.name}
                  </a>
                ))}
              </div>
            </div>

            <div className="md:col-span-3 space-y-2">
              <div className="text-xs font-semibold text-zinc-300">Discovery Tools</div>
              <div className="flex flex-col gap-1.5 text-xs text-zinc-400">
                <a
                  href="/catalog"
                  onClick={(e) => handleFooterLink(e, () => navigateTo('catalog'))}
                  className="text-left hover:text-[#CCFF00]"
                >
                  80-SKU Footwear Catalog
                </a>
                <a
                  href="/compare"
                  onClick={(e) => handleFooterLink(e, () => navigateTo('compare'))}
                  className="text-left hover:text-[#CCFF00]"
                >
                  3-Way Spec Comparison
                </a>
                <a
                  href="/gait-finder"
                  onClick={(e) => handleFooterLink(e, () => navigateTo('gait-finder'))}
                  className="text-left hover:text-[#CCFF00]"
                >
                  60-Second Gait Finder
                </a>
                <a
                  href="/blog"
                  onClick={(e) => handleFooterLink(e, () => handleOpenBlogArticle(null))}
                  className="text-left hover:text-[#CCFF00]"
                >
                  Footwear Blog &amp; Field Guides
                </a>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-6 border-t border-white/10 text-xs text-zinc-500">
            <span>© 2026 PaceGrid India. Pricing shown in INR (₹) as indicative market references.</span>
            <span>Outbound links connect to official D2C &amp; Indian partner marketplaces.</span>
          </div>
        </div>
      </footer>

      {/* Non-intrusive Feedback Toast */}
      {notice && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-40 flex items-center gap-3 rounded-xl border border-[#CCFF00]/40 bg-[#111115] px-4 py-3 text-xs font-medium text-white shadow-xl"
        >
          <span>{notice}</span>
          <a
            href="/compare"
            onClick={(e) => handleFooterLink(e, () => navigateTo('compare'))}
            className="font-bold text-[#CCFF00] hover:underline whitespace-nowrap"
          >
            View Compare
          </a>
        </div>
      )}

      {/* Modals */}
      <SearchModal
        isOpen={searchOpen}
        onClose={() => setSearchOpen(false)}
        onSelectBrand={handleSelectBrand}
        onInspectShoe={setInspectedShoe}
      />

      <ShoeDetailModal
        shoe={inspectedShoe}
        isCompared={inspectedShoe ? compareIds.includes(inspectedShoe.id) : false}
        onClose={() => setInspectedShoe(null)}
        onToggleCompare={handleToggleCompare}
        onSelectBrand={handleSelectBrand}
      />
    </div>
  );
}
