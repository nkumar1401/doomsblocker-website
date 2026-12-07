import { Link } from 'react-router-dom';
import { ArrowRight, Layers, ShieldCheck } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { PlayStoreButton } from '../components/PlayStoreButton';
import { UPCOMING_APPS, CAMPAIGNS } from '../data/siteData';
import { SITE_CONFIG } from '../config/site';

export interface AppsPageProps {
  readonly showCampaignLinks?: boolean;
}

export function AppsPage({ showCampaignLinks = true }: Readonly<AppsPageProps>) {
  return (
    <div className="min-h-screen bg-surface text-on-surface flex flex-col">
      <Navbar />

      <main className="flex-1 mx-auto w-full max-w-[1200px] px-6 py-16">
        <div className="max-w-2xl space-y-4">
          <span className="inline-flex items-center gap-2 rounded-full bg-secondary-container px-3.5 py-1 font-display text-xs font-semibold text-primary">
            <Layers className="h-3.5 w-3.5" />
            {SITE_CONFIG.labsName}
          </span>
          <h1 className="font-display text-4xl font-bold tracking-tight text-on-surface">
            Our Apps & Future Growth
          </h1>
          <p className="text-base leading-relaxed text-on-surface-variant">
            {SITE_CONFIG.appName} (<code>{SITE_CONFIG.packageId}</code>,{' '}
            {SITE_CONFIG.appVersion}) is our flagship Android application—and
            the foundation for a growing suite of ad-free, privacy-first digital
            wellbeing utilities.
          </p>
        </div>

        {/* Flagship App Mode Breakdown */}
        <section className="mt-10 rounded-3xl border border-outline-variant/50 bg-surface-low p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-container text-white">
                <ShieldCheck className="h-5 w-5" />
              </span>
              <div>
                <h2 className="font-display text-xl font-semibold text-on-surface">
                  {SITE_CONFIG.appName} — Included Modes
                </h2>
                <p className="text-xs text-on-surface-variant">
                  Zero ads • Zero third-party analytics • Light & 2026 Silhouette-inspired Dark themes
                </p>
              </div>
            </div>
            <PlayStoreButton label="Get on Google Play" campaignTag="apps_flagship" />
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-3">
            <div className="rounded-2xl border border-outline-variant/40 bg-surface p-5">
              <p className="font-display text-xs font-semibold text-primary">
                100% FREE • PIN-FREE
              </p>
              <h3 className="mt-1 font-display text-base font-semibold text-on-surface">
                Study Mode
              </h3>
              <p className="mt-1.5 text-sm text-on-surface-variant">
                Self Study (15m–24h timer) & Library Check-In (permanent desk QR
                scan). Blocks Social Media, OTT (JioHotstar, Prime Video, Netflix,
                SonyLIV, ZEE5, JioCinema, MX Player), Games & Shorts while keeping
                educational YouTube open.
              </p>
            </div>

            <div className="rounded-2xl border border-outline-variant/40 bg-surface p-5">
              <p className="font-display text-xs font-semibold text-primary">
                9-DAY TRIAL • {SITE_CONFIG.kidsModePricing.annualPriceInr} PREPAID
              </p>
              <h3 className="mt-1 font-display text-base font-semibold text-on-surface">
                Kids Mode (Parental Control)
              </h3>
              <p className="mt-1.5 text-sm text-on-surface-variant">
                Hard daily limits on Games & YouTube, 24/7 Social Media & OTT
                blocking, 4-digit Parent PIN with 2-tier recovery, and Device
                Admin Uninstall Protection. Zero AutoPay mandate (SKU:{' '}
                <code>{SITE_CONFIG.kidsModePricing.sku}</code>).
              </p>
            </div>

            <div className="rounded-2xl border border-outline-variant/40 bg-surface p-5">
              <p className="font-display text-xs font-semibold text-primary">
                100% FREE • BANKING/UPI IMMUNE
              </p>
              <h3 className="mt-1 font-display text-base font-semibold text-on-surface">
                Adult Focus Mode
              </h3>
              <p className="mt-1.5 text-sm text-on-surface-variant">
                Limits short-form scrolling while keeping educational long-form
                videos and OTT apps unrestricted. Strictly ignores Google Pay,
                PhonePe, Paytm, and BHIM.
              </p>
            </div>
          </div>
        </section>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {UPCOMING_APPS.map((app) => (
            <article
              key={app.id}
              className="flex flex-col justify-between rounded-2xl border border-outline-variant/50 bg-surface-low p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="font-display text-xs font-semibold uppercase tracking-wider text-secondary">
                    {app.category}
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 font-display text-xs font-semibold ${
                      app.status === 'Live on Google Play'
                        ? 'bg-secondary-container text-primary'
                        : 'bg-surface-container text-on-surface-variant'
                    }`}
                  >
                    {app.status}
                  </span>
                </div>
                <h2 className="mt-4 font-display text-xl font-semibold text-on-surface">
                  {app.name}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-on-surface-variant">
                  {app.description}
                </p>
              </div>

              {app.id === 'doomsblocker' && (
                <div className="mt-6">
                  <PlayStoreButton
                    label="Get on Google Play"
                    campaignTag="apps_hub"
                    className="w-full"
                  />
                </div>
              )}
            </article>
          ))}
        </div>

        {showCampaignLinks && (
          <section className="mt-16 rounded-3xl border border-outline-variant/50 bg-surface-low p-8">
            <h2 className="font-display text-2xl font-semibold text-on-surface">
              Active Ad Campaign Landing Pages
            </h2>
            <p className="mt-2 text-sm text-on-surface-variant">
              Dedicated high-conversion pages you can link directly in Meta,
              YouTube, TikTok, or Google Ads with UTM tracking.
            </p>
            <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
              {Object.values(CAMPAIGNS).map((campaign) => (
                <Link
                  key={campaign.slug}
                  to={`/campaigns/${campaign.slug}`}
                  className="flex items-center justify-between rounded-2xl border border-outline-variant/50 bg-surface p-5 transition-colors hover:border-primary-container"
                >
                  <div>
                    <p className="font-display text-xs font-semibold text-secondary">
                      /campaigns/{campaign.slug}
                    </p>
                    <p className="mt-1 font-display text-base font-semibold text-on-surface">
                      {campaign.headline}
                    </p>
                  </div>
                  <ArrowRight className="h-5 w-5 shrink-0 text-primary" />
                </Link>
              ))}
            </div>
          </section>
        )}
      </main>

      <Footer />
    </div>
  );
}
