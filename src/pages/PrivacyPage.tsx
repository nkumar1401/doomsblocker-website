import { Link } from 'react-router-dom';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { SITE_CONFIG } from '../config/site';

export interface PrivacyPageProps {
  readonly lastUpdated?: string;
}

export function PrivacyPage({
  lastUpdated = 'November 30, 2026',
}: Readonly<PrivacyPageProps>) {
  return (
    <div className="min-h-screen bg-surface text-on-surface flex flex-col">
      <Navbar />

      <main className="flex-1 mx-auto w-full max-w-[820px] px-6 py-16">
        <span className="font-display text-xs font-semibold uppercase tracking-wider text-secondary">
          {SITE_CONFIG.appName} ({SITE_CONFIG.packageId}) • Updated: {lastUpdated}
        </span>
        <h1 className="mt-2 font-display text-4xl font-bold tracking-tight text-on-surface">
          Privacy Policy
        </h1>
        <p className="mt-4 text-base leading-relaxed text-on-surface-variant">
          {SITE_CONFIG.brandName} is built with a local-first privacy
          architecture, zero ads, and zero third-party analytics SDKs.
        </p>

        <div className="mt-10 space-y-8 text-sm leading-relaxed text-on-surface-variant">
          <section className="space-y-2">
            <h2 className="font-display text-xl font-semibold text-on-surface">
              1. Minimal Account &amp; Local-First Data
            </h2>
            <p>
              {SITE_CONFIG.brandName} processes your focus timers (15m–24h Self
              Study), blocked channel lists, game limits, Parent PIN, and
              Library Check-In sessions locally on your device. Cloud
              auto-backup is disabled (<code>allowBackup=false</code>).
            </p>
            <p>
              When you sign in with Google (via Firebase Authentication) for
              Kids Mode trial sync and purchase restoration, we collect only:
            </p>
            <ul className="list-disc space-y-1.5 pl-5">
              <li>
                Your Google account <strong>Email address</strong>,{' '}
                <strong>Display Name</strong> (if provided by Google Sign-In),
                and <strong>Firebase User ID</strong>.
              </li>
              <li>
                Your <strong>9-day Kids Mode trial start timestamp</strong>{' '}
                stored securely in Cloud Firestore over HTTPS (TLS) to prevent
                trial abuse and restore your entitlement across reinstalls.
              </li>
            </ul>
            <p>
              We contain <strong>zero ads</strong>,{' '}
              <strong>zero third-party analytics/telemetry SDKs</strong>, and we
              never sell or share your personal data with third parties. We
              never upload your watch history, app usage stats, or browsing
              activity.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-semibold text-on-surface">
              2. Android Permissions &amp; On-Device Scope
            </h2>
            <ul className="list-disc space-y-1.5 pl-5">
              <li>
                <strong>Usage Access (<code>PACKAGE_USAGE_STATS</code>):</strong>{' '}
                Used strictly on-device to calculate daily screen-time limits
                for Kids Mode and Study Mode.
              </li>
              <li>
                <strong>Display Over Other Apps (<code>SYSTEM_ALERT_WINDOW</code>):</strong>{' '}
                Used to show the lock screen countdown overlay when a configured
                limit is reached.
              </li>
              <li>
                <strong>Accessibility Service (<code>BIND_ACCESSIBILITY_SERVICE</code>, optional):</strong>{' '}
                Used exclusively on-device to detect short-form video players
                (e.g., YouTube Shorts, Instagram Reels), OTT streaming apps, and
                restricted games. It never logs typed text, passwords, or
                private messages.
              </li>
              <li>
                <strong>Camera (<code>CAMERA</code>):</strong> Used only in
                Library Check-In to scan permanent reception-desk QR codes
                locally. No photos or videos are saved or transmitted.
              </li>
              <li>
                <strong>Device Admin (<code>BIND_DEVICE_ADMIN</code>, optional):</strong>{' '}
                Used only when a parent enables Kids Mode Uninstall Protection
                so children cannot uninstall the app without the 4-digit Parent
                PIN.
              </li>
            </ul>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-semibold text-on-surface">
              3. Banking, UPI &amp; Payment App Immunity
            </h2>
            <p>
              {SITE_CONFIG.brandName} strictly ignores banking, UPI, wallet, and
              authentication apps (including Google Pay, PhonePe, Paytm, and
              BHIM). No accessibility node queries or screen inspections are ever
              performed inside payment apps.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-semibold text-on-surface">
              4. Account &amp; Data Deletion
            </h2>
            <p>
              You can delete your account and cloud trial record anytime
              directly inside the app via{' '}
              <strong>Settings &amp; Trust &rarr; Delete Account &amp; Cloud Data</strong>,
              or by visiting our{' '}
              <Link
                to="/delete-account"
                className="font-medium text-primary underline"
              >
                Account Deletion page
              </Link>{' '}
              or emailing{' '}
              <a
                href={`mailto:${SITE_CONFIG.supportEmail}`}
                className="font-medium text-primary underline"
              >
                {SITE_CONFIG.supportEmail}
              </a>
              .
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-semibold text-on-surface">
              5. Contact
            </h2>
            <p>
              Developer Contact:{' '}
              <a
                href={`mailto:${SITE_CONFIG.supportEmail}`}
                className="font-medium text-primary underline"
              >
                {SITE_CONFIG.supportEmail}
              </a>
            </p>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
