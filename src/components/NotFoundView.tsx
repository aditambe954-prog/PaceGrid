import { MouseEvent } from 'react';
import { ArrowRight, BookOpen, Compass, Home, LayoutGrid, Scale, Search } from 'lucide-react';
import { BRANDS } from '../data/brands';
import { AppView, BrandId } from '../types/footwear';
import { getBrandPath } from '../utils/seo';
import { Breadcrumbs } from './Breadcrumbs';

interface NotFoundViewProps {
  attemptedPath: string;
  onNavigate: (view: AppView) => void;
  onSelectBrand: (brandId: BrandId) => void;
  onOpenSearch: () => void;
}

export function NotFoundView({
  attemptedPath,
  onNavigate,
  onSelectBrand,
  onOpenSearch,
}: NotFoundViewProps) {
  const handleLink = (e: MouseEvent<HTMLAnchorElement>, fn: () => void) => {
    if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
      e.preventDefault();
      fn();
    }
  };

  const mainLinks: {
    view: AppView;
    href: string;
    title: string;
    desc: string;
    icon: typeof Home;
  }[] = [
    {
      view: 'home',
      href: '/',
      title: 'Home Overview',
      desc: 'Top 10 Indian sports shoe brands, spotlights, and buyer FAQs.',
      icon: Home,
    },
    {
      view: 'catalog',
      href: '/catalog',
      title: '80-SKU Footwear Catalog',
      desc: 'Filter shoes by running, gym, walking, UK size, and ₹ budget.',
      icon: LayoutGrid,
    },
    {
      view: 'compare',
      href: '/compare',
      title: 'Side-by-Side Comparison',
      desc: 'Compare weight, heel drop, cushioning, and live India prices.',
      icon: Scale,
    },
    {
      view: 'gait-finder',
      href: '/gait-finder',
      title: '60-Second Gait Finder',
      desc: 'Match shoes to your foot arch and local Indian weather surface.',
      icon: Compass,
    },
    {
      view: 'blog',
      href: '/blog',
      title: 'Footwear Buying Guides',
      desc: 'In-depth reports on superfoams, sub-₹2,000 shoes, and monsoons.',
      icon: BookOpen,
    },
  ];

  return (
    <main className="mx-auto max-w-[1160px] px-4 py-8 sm:px-6 lg:px-8 space-y-10">
      <Breadcrumbs
        items={[
          { label: 'Home', href: '/', onNavigate: () => onNavigate('home') },
          { label: '404 Page Not Found' },
        ]}
      />

      {/* Friendly 404 Hero Card */}
      <section className="rounded-2xl border border-white/10 bg-[#111115] p-6 sm:p-10 space-y-6">
        <div className="space-y-3 max-w-2xl">
          <p className="font-mono text-xs font-bold uppercase tracking-wider text-[#CCFF00]">
            Error 404 · Route Not Found
          </p>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[0.98]">
            Looks Like You Strayed Off the Track
          </h1>
          <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
            The page{' '}
            <code className="rounded bg-[#18181E] px-2 py-0.5 font-mono text-xs text-[#CCFF00] break-all">
              {attemptedPath}
            </code>{' '}
            doesn&apos;t exist or may have moved. Pick any main PaceGrid section below or search all 80+ sports shoe models directly.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href="/"
            onClick={(e) => handleLink(e, () => onNavigate('home'))}
            className="inline-flex items-center gap-2 rounded-lg bg-[#CCFF00] px-5 py-3 text-sm font-bold text-[#050505] hover:bg-[#d8ff33] transition-colors min-h-[44px]"
          >
            <Home className="w-4 h-4" />
            <span>Back to PaceGrid Home</span>
          </a>
          <button
            type="button"
            onClick={onOpenSearch}
            className="inline-flex items-center gap-2 rounded-lg border border-white/20 bg-[#18181E] px-5 py-3 text-sm font-semibold text-white hover:border-[#CCFF00] transition-colors min-h-[44px]"
          >
            <Search className="w-4 h-4 text-[#CCFF00]" />
            <span>Search 80+ Shoes</span>
          </button>
        </div>
      </section>

      {/* Main Pages Directory */}
      <section aria-labelledby="not-found-main-pages" className="space-y-4">
        <h2 id="not-found-main-pages" className="font-display text-2xl sm:text-3xl font-bold text-white">
          Explore Main Pages
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {mainLinks.map((item) => {
            const Icon = item.icon;
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleLink(e, () => onNavigate(item.view))}
                className="group rounded-xl border border-white/10 bg-[#111115] p-5 flex flex-col justify-between gap-4 hover:border-[#CCFF00]/60 transition-colors min-h-[124px]"
              >
                <div className="flex items-center justify-between">
                  <Icon className="w-5 h-5 text-[#CCFF00]" />
                  <ArrowRight className="w-4 h-4 text-zinc-400 group-hover:text-[#CCFF00] transition-transform group-hover:translate-x-0.5" />
                </div>
                <div className="space-y-1">
                  <h3 className="font-display text-xl font-bold text-white group-hover:text-[#CCFF00] transition-colors">
                    {item.title}
                  </h3>
                  <p className="text-xs text-zinc-400 leading-relaxed">{item.desc}</p>
                </div>
              </a>
            );
          })}
        </div>
      </section>

      {/* Top 10 Brand Shortcuts */}
      <section aria-labelledby="not-found-brands" className="rounded-2xl border border-white/10 bg-[#111115] p-6 space-y-4">
        <h2 id="not-found-brands" className="font-display text-2xl font-bold text-white">
          Browse by Sports Shoe Brand in India
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
          {BRANDS.map((brand) => (
            <a
              key={brand.id}
              href={getBrandPath(brand.id)}
              onClick={(e) => handleLink(e, () => onSelectBrand(brand.id))}
              className="rounded-lg border border-white/10 bg-[#18181E] px-3.5 py-2.5 text-xs font-semibold text-zinc-200 hover:border-[#CCFF00]/60 hover:text-[#CCFF00] transition-colors flex items-center justify-between min-h-[44px]"
            >
              <span>{brand.name}</span>
              <ArrowRight className="w-3.5 h-3.5 shrink-0 opacity-70" />
            </a>
          ))}
        </div>
      </section>
    </main>
  );
}
