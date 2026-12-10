import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { Logo } from './Logo';
import { PlayStoreButton } from './PlayStoreButton';
import { SITE_CONFIG } from '../config/site';

export interface NavbarProps {
  readonly minimal?: boolean;
}

const NAV_LINKS = [
  { label: 'Features', to: '/#features' },
  { label: 'Ad Campaigns', to: '/campaigns/reels-blocker' },
  { label: 'Upcoming Apps', to: '/apps' },
  { label: 'Support', to: '/support' },
] as const;

export function Navbar({ minimal = false }: Readonly<NavbarProps>) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();

  if (minimal) {
    return (
      <header className="sticky top-0 z-40 border-b border-outline-variant/40 bg-surface/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-[1200px] items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <Logo />
            <span className="hidden rounded-full bg-surface-low px-3 py-1 font-display text-xs font-medium text-secondary border border-outline-variant/50 sm:inline-flex">
              {SITE_CONFIG.isPlayStoreLive
                ? 'Official Google Play App'
                : 'Closed Testing • Coming Soon'}
            </span>
          </div>
          <PlayStoreButton
            label="Install Free"
            campaignTag="ad_landing_header"
            className="px-4 py-2 text-sm"
          />
        </div>
      </header>
    );
  }

  return (
    <header className="sticky top-0 z-40 border-b border-outline-variant/40 bg-surface/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between px-6 py-4">
        <Logo />

        <nav className="hidden items-center gap-7 md:flex" aria-label="Main navigation">
          {NAV_LINKS.map((item) => {
            const isActive = pathname === item.to;
            return (
              <Link
                key={item.to}
                to={item.to}
                className={`font-display text-sm font-medium transition-colors ${
                  isActive
                    ? 'text-primary font-semibold'
                    : 'text-on-surface-variant hover:text-primary'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden md:block">
          <PlayStoreButton
            label="Get on Google Play"
            campaignTag="header_cta"
            className="px-4 py-2.5 text-sm"
          />
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-outline-variant/60 bg-surface-low text-on-surface md:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {mobileOpen && (
        <div className="border-t border-outline-variant/40 bg-surface px-6 py-4 md:hidden">
          <nav className="flex flex-col gap-3" aria-label="Mobile navigation">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setMobileOpen(false)}
                className="rounded-lg px-3 py-2 font-display text-sm font-medium text-on-surface-variant hover:bg-surface-low hover:text-primary"
              >
                {item.label}
              </Link>
            ))}
            <div className="pt-2">
              <PlayStoreButton
                label="Get on Google Play"
                campaignTag="mobile_menu_cta"
                className="w-full"
              />
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
