import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Clock,
  ShieldCheck,
  Sparkles,
  CheckCircle2,
} from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { PlayStoreButton } from '../components/PlayStoreButton';
import { PhoneMockup } from '../components/PhoneMockup';
import {
  CORE_FEATURES,
  HOW_IT_WORKS_STEPS,
  TRUST_METRICS,
  UPCOMING_APPS,
} from '../data/siteData';
import { SITE_CONFIG } from '../config/site';

export interface HomePageProps {
  readonly initialEmail?: string;
}

const FEATURE_ICONS = {
  shield: ShieldCheck,
  clock: Clock,
  sparkles: Sparkles,
} as const;

export function HomePage({ initialEmail = '' }: Readonly<HomePageProps>) {
  const [email, setEmail] = useState(initialEmail);
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
  };

  return (
    <div className="min-h-screen bg-surface text-on-surface flex flex-col">
      <Navbar />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="mx-auto max-w-[1200px] px-6 py-16 lg:py-24">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7 space-y-6">
              <span className="inline-flex items-center gap-2 rounded-full border border-outline-variant/50 bg-surface-low px-3.5 py-1.5 font-display text-xs font-semibold text-secondary">
                <ShieldCheck className="h-3.5 w-3.5 text-primary-container" />
                {SITE_CONFIG.appName} ({SITE_CONFIG.appVersion}) • Google Play
              </span>

              <h1 className="font-display text-4xl font-bold tracking-tight text-on-surface sm:text-5xl lg:leading-[1.12]">
                Focus, Study & Family Protection—Without Ads
              </h1>

              <p className="max-w-xl text-lg leading-relaxed text-on-surface-variant">
                DoomsBlocker gives you 100% free Study Mode (15m–24h Self Study &
                Library QR Check-In) and Adult Focus Mode, plus Kids Mode
                parental controls—all with zero ads, zero third-party analytics,
                and strict Banking/UPI immunity.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <PlayStoreButton
                  label="Download on Google Play"
                  campaignTag="home_hero_cta"
                />
                <a
                  href="#how-it-works"
                  className="inline-flex items-center gap-2 rounded-lg border border-outline-variant/60 bg-surface-low px-5 py-3 font-display text-[15px] font-semibold text-on-surface transition-colors hover:bg-surface-container"
                >
                  <span>See How It Works</span>
                  <ArrowRight className="h-4 w-4" />
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 pt-2 text-sm text-on-surface-variant">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-primary-container" />
                  Study & Adult Modes 100% Free
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-primary-container" />
                  Zero Ads & Zero Analytics
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-primary-container" />
                  GPay, PhonePe, Paytm & BHIM Immune
                </span>
              </div>
            </div>

            <div className="lg:col-span-5">
              <PhoneMockup />
            </div>
          </div>
        </section>

        {/* Trust & Impact Strip */}
        <section className="border-y border-outline-variant/40 bg-surface-low">
          <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-8 px-6 py-12 md:grid-cols-3">
            {TRUST_METRICS.map((metric) => (
              <div key={metric.label} className="space-y-1">
                <p className="font-display text-3xl font-bold tracking-tight text-primary">
                  {metric.value}
                </p>
                <p className="font-display text-base font-semibold text-on-surface">
                  {metric.label}
                </p>
                <p className="text-sm text-on-surface-variant">{metric.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Core Features Grid */}
        <section id="features" className="mx-auto max-w-[1200px] px-6 py-20">
          <div className="max-w-2xl space-y-3">
            <span className="font-display text-xs font-semibold uppercase tracking-wider text-secondary">
              Three Purpose-Built Modes
            </span>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-on-surface sm:text-4xl">
              Block the trap, keep educational & payment tools
            </h2>
            <p className="text-base leading-relaxed text-on-surface-variant">
              Built with Light & 2026 Silhouette-inspired Dark themes and a Daily
              Motivational Thought card—designed for students, adults, and parents.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {CORE_FEATURES.map((feature) => {
              const Icon = FEATURE_ICONS[feature.iconName];
              return (
                <article
                  key={feature.id}
                  className="flex flex-col justify-between rounded-2xl border border-outline-variant/40 bg-surface-low p-6"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-secondary-container text-primary">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="rounded-full bg-surface px-3 py-1 font-display text-xs font-medium text-secondary border border-outline-variant/40">
                        {feature.badge}
                      </span>
                    </div>
                    <h3 className="mt-6 font-display text-xl font-semibold text-on-surface">
                      {feature.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-on-surface-variant">
                      {feature.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        {/* How It Works */}
        <section
          id="how-it-works"
          className="border-y border-outline-variant/40 bg-surface-low py-20"
        >
          <div className="mx-auto max-w-[1200px] px-6">
            <div className="max-w-2xl space-y-3">
              <span className="font-display text-xs font-semibold uppercase tracking-wider text-secondary">
                Simple Setup
              </span>
              <h2 className="font-display text-3xl font-semibold tracking-tight text-on-surface sm:text-4xl">
                Three quiet steps to better focus
              </h2>
            </div>

            <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
              {HOW_IT_WORKS_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="rounded-2xl border border-outline-variant/40 bg-surface p-6"
                >
                  <span className="font-display text-sm font-bold text-primary-container">
                    STEP {item.step}
                  </span>
                  <h3 className="mt-3 font-display text-xl font-semibold text-on-surface">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-on-surface-variant">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Future Growth / DoomsBlocker Labs Hub */}
        <section className="mx-auto max-w-[1200px] px-6 py-20">
          <div className="rounded-3xl border border-outline-variant/50 bg-surface-low p-8 sm:p-12">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-6 space-y-4">
                <span className="inline-flex rounded-full bg-secondary-container px-3 py-1 font-display text-xs font-semibold text-primary">
                  {SITE_CONFIG.labsName}
                </span>
                <h2 className="font-display text-3xl font-semibold tracking-tight text-on-surface">
                  Building calm digital tools for focus & growth
                </h2>
                <p className="text-base leading-relaxed text-on-surface-variant">
                  {SITE_CONFIG.appName} is our flagship Android app—and just the
                  beginning. Join our early-access list for upcoming wellness
                  tools, ad-free utilities, and product launches.
                </p>

                {subscribed ? (
                  <div className="rounded-xl border border-primary-container/30 bg-secondary-container/50 p-4 text-sm font-medium text-primary">
                    Thanks for joining! We’ll notify you when new{' '}
                    {SITE_CONFIG.labsName} apps launch.
                  </div>
                ) : (
                  <form
                    onSubmit={handleSubscribe}
                    className="flex flex-col gap-3 pt-2 sm:flex-row"
                  >
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your email for updates"
                      className="flex-1 rounded-lg border border-outline-variant bg-surface px-4 py-3 text-sm text-on-surface placeholder:text-outline focus:border-primary-container focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="rounded-lg bg-primary-container px-6 py-3 font-display text-sm font-semibold text-white transition-colors hover:bg-primary"
                    >
                      Subscribe
                    </button>
                  </form>
                )}

                <div className="pt-2">
                  <Link
                    to="/apps"
                    className="inline-flex items-center gap-1.5 font-display text-sm font-semibold text-primary hover:underline"
                  >
                    <span>Explore all apps & roadmap</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-6 space-y-4">
                {UPCOMING_APPS.map((app) => (
                  <div
                    key={app.id}
                    className="rounded-2xl border border-outline-variant/40 bg-surface p-5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h3 className="font-display text-base font-semibold text-on-surface">
                        {app.name}
                      </h3>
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
                    <p className="mt-1.5 text-sm text-on-surface-variant">
                      {app.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
