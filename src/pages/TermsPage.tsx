import { Link } from 'react-router-dom';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { SITE_CONFIG } from '../config/site';

export interface TermsPageProps {
  readonly lastUpdated?: string;
}

export function TermsPage({
  lastUpdated = 'November 30, 2026',
}: Readonly<TermsPageProps>) {
  return (
    <div className="min-h-screen bg-surface text-on-surface flex flex-col">
      <Navbar />

      <main className="flex-1 mx-auto w-full max-w-[820px] px-6 py-16">
        <span className="font-display text-xs font-semibold uppercase tracking-wider text-secondary">
          {SITE_CONFIG.appName} ({SITE_CONFIG.packageId}) • Updated: {lastUpdated}
        </span>
        <h1 className="mt-2 font-display text-4xl font-bold tracking-tight text-on-surface">
          Terms of Service &amp; Payment Policy
        </h1>

        <div className="mt-10 space-y-8 text-sm leading-relaxed text-on-surface-variant">
          <section className="space-y-2">
            <h2 className="font-display text-xl font-semibold text-on-surface">
              1. Acceptance of Terms
            </h2>
            <p>
              By installing or using {SITE_CONFIG.appName} (
              <code>{SITE_CONFIG.packageId}</code>), you agree to these Terms of
              Service. {SITE_CONFIG.brandName} is a local-first digital
              wellbeing, parental control, and study focus application for
              Android.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-semibold text-on-surface">
              2. Intended Use &amp; Parental Responsibility
            </h2>
            <p>
              Adult Focus Mode and Study Mode (Self Study 15m–24h &amp; Library
              QR Check-In) are designed for personal self-control and study
              productivity. Kids Mode is intended for parents or legal guardians
              managing a child&apos;s device usage with a 4-digit Parent PIN
              (with 2-tier recovery) and optional Device Admin uninstall
              protection.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-semibold text-on-surface">
              3. Educational Content &amp; Permissions
            </h2>
            <p>
              {SITE_CONFIG.brandName} permits long-form educational YouTube
              playback while restricting distracting apps, short-form feeds,
              and marked games according to your configured mode. You remain
              responsible for keeping required Android permissions enabled for
              enforcement to function.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-semibold text-on-surface">
              4. Free Core Features &amp; Kids Mode Billing
            </h2>
            <ul className="list-disc space-y-1.5 pl-5">
              <li>
                <strong>Free Core Modes:</strong> Adult Focus Mode and Study
                Mode (15m–24h Self Study and Library QR check-in/check-out) are
                100% free and PIN-free with no payment required.
              </li>
              <li>
                <strong>Kids Mode Trial &amp; Annual Prepaid Pass:</strong> Kids
                Mode includes a {SITE_CONFIG.kidsModePricing.trialDays}-day free
                trial (synced per Google account via Firebase). Continued access
                to Kids Mode after the trial requires an annual prepaid pass of{' '}
                <strong>{SITE_CONFIG.kidsModePricing.annualPriceInr}</strong>{' '}
                (SKU: <code>{SITE_CONFIG.kidsModePricing.sku}</code>) processed
                securely via Google Play Billing.
              </li>
              <li>
                <strong>Zero Auto-Debit Mandate:</strong> The annual prepaid
                pass is a one-time recharge for 365 days with no recurring
                AutoPay mandate. When the pass expires, Kids Mode peacefully
                disables until manually recharged.
              </li>
              <li>
                <strong>Refunds &amp; Support:</strong> All purchases, receipts,
                restores, and refund requests are handled through Google Play
                Billing under Google Play&apos;s standard refund policy.
              </li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-semibold text-on-surface">
              5. Account &amp; Data Deletion
            </h2>
            <p>
              You may delete your Google Sign-In account record and cloud trial
              data at any time from inside the app (
              <strong>
                Settings &amp; Trust &rarr; Delete Account &amp; Cloud Data
              </strong>
              ) or by following the instructions on our{' '}
              <Link
                to="/delete-account"
                className="font-medium text-primary underline"
              >
                Account Deletion page
              </Link>
              .
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-semibold text-on-surface">
              6. Contact
            </h2>
            <p>
              For questions regarding these terms or billing support, contact{' '}
              <a
                href={`mailto:${SITE_CONFIG.supportEmail}`}
                className="font-medium text-primary underline"
              >
                {SITE_CONFIG.supportEmail}
              </a>
              .
            </p>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
