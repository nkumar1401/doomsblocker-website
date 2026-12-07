import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { Mail, MessageSquare, Trash2 } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { FaqAccordion } from '../components/FaqAccordion';
import { CAMPAIGNS } from '../data/siteData';
import { SITE_CONFIG } from '../config/site';

export interface SupportPageProps {
  readonly defaultTopic?: string;
}

export function SupportPage({
  defaultTopic = 'App Support',
}: Readonly<SupportPageProps>) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-surface text-on-surface flex flex-col">
      <Navbar />

      <main className="flex-1 mx-auto w-full max-w-[960px] px-6 py-16">
        <div className="max-w-2xl space-y-3">
          <span className="font-display text-xs font-semibold uppercase tracking-wider text-secondary">
            {SITE_CONFIG.appName} ({SITE_CONFIG.appVersion})
          </span>
          <h1 className="font-display text-4xl font-bold tracking-tight text-on-surface">
            Contact &amp; Support
          </h1>
          <p className="text-base text-on-surface-variant">
            Need help with Study Mode, Kids Mode billing, or Parent PIN
            recovery? Reach out anytime.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-12">
          <div className="md:col-span-5 space-y-4">
            <div className="rounded-2xl border border-outline-variant/50 bg-surface-low p-6">
              <Mail className="h-5 w-5 text-primary-container" />
              <h2 className="mt-3 font-display text-lg font-semibold text-on-surface">
                Direct Email
              </h2>
              <p className="mt-1 text-sm text-on-surface-variant">
                For Google Play support, Kids Mode billing &amp; bug reports:
              </p>
              <a
                href={`mailto:${SITE_CONFIG.supportEmail}`}
                className="mt-2 inline-block font-display text-sm font-semibold text-primary underline"
              >
                {SITE_CONFIG.supportEmail}
              </a>
            </div>

            <div className="rounded-2xl border border-outline-variant/50 bg-surface-low p-6">
              <MessageSquare className="h-5 w-5 text-primary-container" />
              <h2 className="mt-3 font-display text-lg font-semibold text-on-surface">
                Business &amp; Libraries
              </h2>
              <p className="mt-1 text-sm text-on-surface-variant">
                For library QR check-in setups &amp; {SITE_CONFIG.labsName}{' '}
                inquiries:
              </p>
              <a
                href={`mailto:${SITE_CONFIG.businessEmail}`}
                className="mt-2 inline-block font-display text-sm font-semibold text-primary underline"
              >
                {SITE_CONFIG.businessEmail}
              </a>
            </div>

            <div className="rounded-2xl border border-outline-variant/50 bg-surface-low p-6">
              <Trash2 className="h-5 w-5 text-primary-container" />
              <h2 className="mt-3 font-display text-lg font-semibold text-on-surface">
                Account &amp; Cloud Data Deletion
              </h2>
              <p className="mt-1 text-sm text-on-surface-variant">
                Delete your Firebase trial record inside Settings &amp; Trust or
                online:
              </p>
              <Link
                to="/delete-account"
                className="mt-2 inline-block font-display text-sm font-semibold text-primary underline"
              >
                Account Deletion Instructions
              </Link>
            </div>
          </div>

          <div className="md:col-span-7">
            <div className="rounded-2xl border border-outline-variant/50 bg-surface-low p-6 sm:p-8">
              <h2 className="font-display text-xl font-semibold text-on-surface">
                Send a Message ({defaultTopic})
              </h2>

              {submitted ? (
                <div className="mt-6 rounded-xl border border-primary-container/30 bg-secondary-container/50 p-5 text-sm text-primary">
                  Message recorded! Click below to send directly via email to{' '}
                  <a
                    href={`mailto:${SITE_CONFIG.supportEmail}?subject=${encodeURIComponent(
                      `DoomsBlocker Support from ${name || email}`
                    )}&body=${encodeURIComponent(message)}`}
                    className="font-semibold underline"
                  >
                    {SITE_CONFIG.supportEmail}
                  </a>
                  .
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-5 space-y-4">
                  <div>
                    <label
                      htmlFor="support-name"
                      className="block font-display text-xs font-semibold text-on-surface"
                    >
                      Your Name
                    </label>
                    <input
                      id="support-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Alex"
                      className="mt-1.5 w-full rounded-lg border border-outline-variant bg-surface px-4 py-2.5 text-sm text-on-surface focus:border-primary-container focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="support-email"
                      className="block font-display text-xs font-semibold text-on-surface"
                    >
                      Email Address
                    </label>
                    <input
                      id="support-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="mt-1.5 w-full rounded-lg border border-outline-variant bg-surface px-4 py-2.5 text-sm text-on-surface focus:border-primary-container focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="support-message"
                      className="block font-display text-xs font-semibold text-on-surface"
                    >
                      How can we help?
                    </label>
                    <textarea
                      id="support-message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Tell us your Android device model or question..."
                      className="mt-1.5 w-full rounded-lg border border-outline-variant bg-surface px-4 py-2.5 text-sm text-on-surface focus:border-primary-container focus:outline-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="rounded-lg bg-primary-container px-6 py-3 font-display text-sm font-semibold text-white transition-colors hover:bg-primary"
                  >
                    Send Message
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>

        <section className="mt-16">
          <h2 className="font-display text-2xl font-semibold text-on-surface">
            Common Questions
          </h2>
          <div className="mt-6">
            <FaqAccordion items={CAMPAIGNS['reels-blocker'].faqs} />
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
