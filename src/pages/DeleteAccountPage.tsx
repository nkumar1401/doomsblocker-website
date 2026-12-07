import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { SITE_CONFIG } from '../config/site';

export interface DeleteAccountPageProps {
  readonly appVersion?: string;
}

export function DeleteAccountPage({
  appVersion = SITE_CONFIG.appVersion,
}: Readonly<DeleteAccountPageProps>) {
  return (
    <div className="min-h-screen bg-surface text-on-surface flex flex-col">
      <Navbar />

      <main className="flex-1 mx-auto w-full max-w-[820px] px-6 py-16">
        <span className="font-display text-xs font-semibold uppercase tracking-wider text-secondary">
          {SITE_CONFIG.appName} ({SITE_CONFIG.packageId}) • {appVersion}
        </span>
        <h1 className="mt-2 font-display text-4xl font-bold tracking-tight text-on-surface">
          Account &amp; Data Deletion
        </h1>

        <div className="mt-10 space-y-8 text-sm leading-relaxed text-on-surface-variant">
          <section className="space-y-3 rounded-2xl border border-outline-variant/50 bg-surface-low p-6">
            <h2 className="font-display text-xl font-semibold text-on-surface">
              Option 1: Delete Directly Inside the App (Instant)
            </h2>
            <ol className="list-decimal space-y-1.5 pl-5">
              <li>
                Open <strong>{SITE_CONFIG.appName}</strong> on your Android
                device.
              </li>
              <li>
                Tap <strong>Settings &amp; Trust</strong> (settings icon on the
                dashboard).
              </li>
              <li>
                Tap <strong>Delete Account &amp; Cloud Data</strong> and
                confirm.
              </li>
            </ol>
            <p>
              This immediately deletes your Firebase Authentication account,
              your Cloud Firestore trial record (<code>users/&#123;uid&#125;</code>),
              and signs you out.
            </p>
          </section>

          <section className="space-y-3 rounded-2xl border border-outline-variant/50 bg-surface-low p-6">
            <h2 className="font-display text-xl font-semibold text-on-surface">
              Option 2: Request Deletion by Email
            </h2>
            <p>
              If you no longer have the app installed, email{' '}
              <a
                href={`mailto:${SITE_CONFIG.supportEmail}?subject=DoomsBlocker%20Account%20Deletion%20Request`}
                className="font-semibold text-primary underline"
              >
                {SITE_CONFIG.supportEmail}
              </a>{' '}
              from your registered Google email address with the subject{' '}
              <strong>&ldquo;DoomsBlocker Account Deletion Request&rdquo;</strong>
              . We will delete your Firebase Authentication record and Firestore
              user document within 7 days.
            </p>
          </section>

          <section className="space-y-2">
            <h2 className="font-display text-xl font-semibold text-on-surface">
              What Data Is Deleted vs. Retained
            </h2>
            <ul className="list-disc space-y-1.5 pl-5">
              <li>
                <strong>Deleted:</strong> Your Firebase User ID, email
                association, and Cloud Firestore 9-day Kids Mode trial timestamp
                record.
              </li>
              <li>
                <strong>On-Device Data:</strong> Focus timers, rules, and
                Parent PINs are stored only on your device (with{' '}
                <code>allowBackup=false</code>) and are removed when you
                uninstall DoomsBlocker or clear app data.
              </li>
              <li>
                <strong>Billing Records:</strong> Google Play Billing purchase
                receipts (including SKU{' '}
                <code>{SITE_CONFIG.kidsModePricing.sku}</code>) remain managed
                by Google LLC under Google Play&apos;s statutory billing records.
              </li>
            </ul>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
