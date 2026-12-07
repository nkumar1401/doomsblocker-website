import { useParams } from 'react-router-dom';
import { Check, ShieldCheck, Smartphone, Star, X } from 'lucide-react';
import { Navbar } from '../components/Navbar';
import { Footer } from '../components/Footer';
import { PlayStoreButton } from '../components/PlayStoreButton';
import { FaqAccordion } from '../components/FaqAccordion';
import { CAMPAIGNS } from '../data/siteData';

export interface CampaignPageProps {
  readonly defaultSlug?: string;
}

const TRUST_GUARANTEES = [
  {
    title: '1-Minute Setup',
    description: 'Install from Google Play and activate blocking in two taps.',
    icon: Smartphone,
  },
  {
    title: 'No Root Required',
    description: 'Works cleanly on standard Android phones with zero tinkering.',
    icon: ShieldCheck,
  },
  {
    title: '100% On-Device Privacy',
    description: 'All feed detection stays locally on your phone—never uploaded.',
    icon: Check,
  },
] as const;

export function CampaignPage({
  defaultSlug = 'reels-blocker',
}: Readonly<CampaignPageProps>) {
  const { slug } = useParams<{ slug: string }>();
  const campaignKey = slug && slug in CAMPAIGNS ? slug : defaultSlug;
  const campaign = CAMPAIGNS[campaignKey] ?? CAMPAIGNS['reels-blocker'];

  return (
    <div className="min-h-screen bg-surface text-on-surface flex flex-col">
      <Navbar minimal />

      <main className="flex-1">
        {/* Campaign Hero */}
        <section className="mx-auto max-w-[920px] px-6 py-16 text-center lg:py-20">
          <span className="inline-flex items-center gap-2 rounded-full border border-outline-variant/50 bg-surface-low px-4 py-1.5 font-display text-xs font-semibold text-secondary">
            {campaign.badge}
          </span>

          <h1 className="mt-6 font-display text-4xl font-bold tracking-tight text-on-surface sm:text-5xl lg:leading-[1.12]">
            {campaign.headline}
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-on-surface-variant">
            {campaign.subheadline}
          </p>

          <div className="mt-8 flex flex-col items-center gap-4">
            <PlayStoreButton
              label="Get Doomsblocker Free on Google Play"
              campaignTag={`campaign_${campaign.slug}`}
              className="px-7 py-4 text-base"
            />
            <p className="inline-flex items-center gap-2 text-sm text-on-surface-variant">
              <Star className="h-4 w-4 fill-primary-container text-primary-container" />
              <span>{campaign.ratingText}</span>
            </p>
          </div>
        </section>

        {/* Before vs. After Comparison */}
        <section className="mx-auto max-w-[1040px] px-6 pb-16">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-outline-variant/50 bg-surface-low p-7">
              <h2 className="font-display text-xl font-semibold text-on-surface">
                {campaign.withoutTitle}
              </h2>
              <ul className="mt-5 space-y-3.5">
                {campaign.withoutPoints.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 text-sm leading-relaxed text-on-surface-variant"
                  >
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-error-container text-error">
                      <X className="h-3.5 w-3.5" />
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-2xl border border-primary-container/40 bg-secondary-container/35 p-7">
              <h2 className="font-display text-xl font-semibold text-primary">
                {campaign.withTitle}
              </h2>
              <ul className="mt-5 space-y-3.5">
                {campaign.withPoints.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 text-sm leading-relaxed text-on-surface"
                  >
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-primary-container text-white">
                      <Check className="h-3.5 w-3.5" />
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Quick Setup & Privacy Guarantee */}
        <section className="border-y border-outline-variant/40 bg-surface-low py-16">
          <div className="mx-auto grid max-w-[1040px] grid-cols-1 gap-6 px-6 md:grid-cols-3">
            {TRUST_GUARANTEES.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-outline-variant/40 bg-surface p-6"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-secondary-container text-primary">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 font-display text-lg font-semibold text-on-surface">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-on-surface-variant">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* Campaign FAQ */}
        <section className="mx-auto max-w-[820px] px-6 py-16">
          <h2 className="text-center font-display text-3xl font-semibold text-on-surface">
            Frequently Asked Questions
          </h2>
          <div className="mt-8">
            <FaqAccordion items={campaign.faqs} />
          </div>
        </section>

        {/* Final Conversion Banner */}
        <section className="mx-auto max-w-[1040px] px-6 pb-20">
          <div className="rounded-3xl bg-primary-container px-8 py-12 text-center text-white sm:px-12">
            <h2 className="font-display text-3xl font-bold tracking-tight">
              Reclaim Your Attention Today
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-base text-white/85">
              Download Doomsblocker free on Google Play and stop losing hours to
              short-form algorithmic feeds.
            </p>
            <div className="mt-7">
              <PlayStoreButton
                label="Get Doomsblocker Free on Google Play"
                campaignTag={`campaign_bottom_${campaign.slug}`}
                variant="secondary"
                className="bg-white text-primary hover:bg-surface-low border-none"
              />
            </div>
          </div>
        </section>
      </main>

      <Footer minimal />
    </div>
  );
}
