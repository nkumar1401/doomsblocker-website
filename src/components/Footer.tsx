import { Link } from 'react-router-dom';
import { Logo } from './Logo';
import { SITE_CONFIG } from '../config/site';

export interface FooterProps {
  readonly minimal?: boolean;
}

export function Footer({ minimal = false }: Readonly<FooterProps>) {
  if (minimal) {
    return (
      <footer className="border-t border-outline-variant/40 bg-surface-low py-8">
        <div className="mx-auto flex max-w-[1200px] flex-col items-center justify-between gap-4 px-6 text-sm text-on-surface-variant sm:flex-row">
          <p>
            © {SITE_CONFIG.copyrightYear} {SITE_CONFIG.brandName}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <Link to="/privacy" className="hover:text-primary">
              Privacy Policy
            </Link>
            <Link to="/terms" className="hover:text-primary">
              Terms of Service
            </Link>
            <Link to="/support" className="hover:text-primary">
              Support
            </Link>
          </div>
        </div>
      </footer>
    );
  }

  return (
    <footer className="border-t border-outline-variant/40 bg-surface-low">
      <div className="mx-auto max-w-[1200px] px-6 py-14">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <Logo />
            <p className="text-sm leading-relaxed text-on-surface-variant">
              {SITE_CONFIG.tagline} Built for people who want their time and focus back.
            </p>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold text-on-surface">
              Product
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-on-surface-variant">
              <li>
                <Link to="/#features" className="hover:text-primary">
                  Features
                </Link>
              </li>
              <li>
                <Link to="/#how-it-works" className="hover:text-primary">
                  How It Works
                </Link>
              </li>
              <li>
                <Link to="/apps" className="hover:text-primary">
                  {SITE_CONFIG.labsName}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold text-on-surface">
              Ad Campaigns
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-on-surface-variant">
              <li>
                <Link to="/campaigns/reels-blocker" className="hover:text-primary">
                  Reels & Shorts Blocker
                </Link>
              </li>
              <li>
                <Link to="/campaigns/study-focus" className="hover:text-primary">
                  Study & Deep Work Shield
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-semibold text-on-surface">
              Legal & Support
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-on-surface-variant">
              <li>
                <Link to="/privacy" className="hover:text-primary">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms" className="hover:text-primary">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link to="/support" className="hover:text-primary">
                  Contact Support
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-outline-variant/40 pt-6 text-xs text-on-surface-variant sm:flex-row">
          <p>
            © {SITE_CONFIG.copyrightYear} {SITE_CONFIG.brandName} / {SITE_CONFIG.labsName}. All rights reserved.
          </p>
          <p>100% On-Device Privacy • Built for Android</p>
        </div>
      </div>
    </footer>
  );
}
