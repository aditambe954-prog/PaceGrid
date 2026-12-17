import { MouseEvent, useState } from 'react';
import { Menu, Search, X } from 'lucide-react';
import { AppView } from '../types/footwear';
import { getViewPath } from '../utils/seo';

interface HeaderProps {
  activeView: AppView;
  compareCount: number;
  onNavigate: (view: AppView) => void;
  onOpenSearch: () => void;
}

export function Header({
  activeView,
  compareCount,
  onNavigate,
  onOpenSearch,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: { id: AppView; label: string; href: string }[] = [
    { id: 'brand', label: 'Brands', href: getViewPath('brand', { brandId: 'nike' }) },
    { id: 'catalog', label: 'Catalog', href: getViewPath('catalog') },
    {
      id: 'compare',
      label: compareCount > 0 ? `Compare (${compareCount})` : 'Compare',
      href: getViewPath('compare'),
    },
    { id: 'gait-finder', label: 'Gait Finder', href: getViewPath('gait-finder') },
    { id: 'blog', label: 'Blog', href: getViewPath('blog') },
  ];

  const handleNav = (e: MouseEvent<HTMLAnchorElement>, view: AppView) => {
    if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
      e.preventDefault();
      onNavigate(view);
      setMobileMenuOpen(false);
    }
  };

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#050505]/95 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-[1360px] items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="/"
          onClick={(e) => handleNav(e, 'home')}
          className="font-display text-2xl font-bold tracking-tight text-white whitespace-nowrap shrink-0 hover:text-[#CCFF00] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#CCFF00]"
        >
          PaceGrid
        </a>

        {/* Zone 2: 5 concise single-line text nav links */}
        <nav className="hidden md:flex items-center gap-7" aria-label="Primary navigation">
          {navItems.map((item) => {
            const isActive = activeView === item.id;
            return (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => handleNav(e, item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#CCFF00] ${
                  isActive ? 'text-[#CCFF00]' : 'text-zinc-300 hover:text-white'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-0 -bottom-0.5 h-0.5 bg-[#CCFF00]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenSearch}
            className="inline-flex items-center gap-2 rounded-lg bg-[#CCFF00] px-4 py-2 text-xs font-bold text-[#050505] whitespace-nowrap shrink-0 transition-transform duration-150 hover:bg-[#d8ff33] active:scale-[0.98] min-h-[40px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#CCFF00]"
          >
            <Search className="w-3.5 h-3.5" />
            <span>Search Shoes</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            className="md:hidden inline-flex items-center justify-center rounded-lg border border-white/15 p-2 text-zinc-200 min-h-[40px] min-w-[40px] hover:bg-white/10"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-white/10 bg-[#0A0A0D] px-4 py-3">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            <a
              href="/"
              onClick={(e) => handleNav(e, 'home')}
              className={`flex items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm font-medium min-h-[44px] ${
                activeView === 'home'
                  ? 'bg-[#CCFF00]/15 text-[#CCFF00]'
                  : 'text-zinc-300 hover:bg-white/5 hover:text-white'
              }`}
            >
              <span>Overview</span>
            </a>
            {navItems.map((item) => {
              const isActive = activeView === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => handleNav(e, item.id)}
                  className={`flex items-center justify-between rounded-lg px-3 py-2.5 text-left text-sm font-medium min-h-[44px] ${
                    isActive
                      ? 'bg-[#CCFF00]/15 text-[#CCFF00]'
                      : 'text-zinc-300 hover:bg-white/5 hover:text-white'
                  }`}
                >
                  <span>{item.label}</span>
                </a>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
