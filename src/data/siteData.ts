export interface MetricItem {
  readonly value: string;
  readonly label: string;
  readonly detail: string;
}

export interface FeatureItem {
  readonly id: string;
  readonly badge: string;
  readonly title: string;
  readonly description: string;
  readonly iconName: 'shield' | 'clock' | 'sparkles';
}

export interface StepItem {
  readonly step: string;
  readonly title: string;
  readonly description: string;
}

export interface UpcomingAppItem {
  readonly id: string;
  readonly name: string;
  readonly status: 'Live on Google Play' | 'In Development' | 'Planned';
  readonly category: string;
  readonly description: string;
}

export interface FaqItem {
  readonly question: string;
  readonly answer: string;
}

export interface CampaignContent {
  readonly slug: string;
  readonly badge: string;
  readonly headline: string;
  readonly subheadline: string;
  readonly ratingText: string;
  readonly withoutTitle: string;
  readonly withoutPoints: readonly string[];
  readonly withTitle: string;
  readonly withPoints: readonly string[];
  readonly faqs: readonly FaqItem[];
}

export const TRUST_METRICS: readonly MetricItem[] = [
  {
    value: '100% Free',
    label: 'Study & Adult Focus Modes',
    detail: 'PIN-free self-study (15m–24h), Library QR check-in & Shorts blocker',
  },
  {
    value: 'Zero Ads',
    label: 'Zero Third-Party Analytics',
    detail: 'Local-first Android protection with strict Banking & UPI immunity',
  },
  {
    value: '₹9 / Year',
    label: 'Kids Mode After 9-Day Trial',
    detail: 'Prepaid Google Play pass with zero AutoPay mandate',
  },
];

export const CORE_FEATURES: readonly FeatureItem[] = [
  {
    id: 'study-mode',
    badge: '100% Free • PIN-Free',
    title: 'Study Mode & Library Check-In',
    description:
      'Choose Self Study (15m to 24h focus timer) or Library Check-In via permanent reception-desk QR scan. Blocks Social Media, OTT (JioHotstar, Prime Video, Netflix, SonyLIV, ZEE5, JioCinema, MX Player), Games & Shorts while keeping educational YouTube open.',
    iconName: 'clock',
  },
  {
    id: 'kids-mode',
    badge: '9-Day Free Trial • ₹9/yr',
    title: 'Kids Mode (Parental Control)',
    description:
      'Hard daily limits on Games & YouTube, 24/7 Social Media & OTT blocking, 4-digit Parent PIN with 2-tier recovery, and optional Device Admin Uninstall Protection. Synced via Google Sign-In with a zero-AutoPay ₹9.00/year pass.',
    iconName: 'shield',
  },
  {
    id: 'adult-focus',
    badge: '100% Free • Local-First',
    title: 'Adult Focus & Banking Immunity',
    description:
      'Limits short-form scrolling while keeping educational long-form videos and OTT apps unrestricted. Includes Light & 2026 Silhouette-inspired Dark theme, Daily Motivational Thought card, and strict immunity for Google Pay, PhonePe, Paytm & BHIM.',
    iconName: 'sparkles',
  },
];

export const HOW_IT_WORKS_STEPS: readonly StepItem[] = [
  {
    step: '01',
    title: 'Install DoomsBlocker: Focus & Study',
    description:
      'Download v1.0.0+20 free on Google Play (com.doomsblocker.app). Study Mode and Adult Focus Mode work immediately with zero ads.',
  },
  {
    step: '02',
    title: 'Pick Your Focus or Protection Mode',
    description:
      'Start a 15m–24h Self Study timer, scan your Library desk QR code, activate Adult Focus Mode, or set up Kids Mode with a 4-digit Parent PIN.',
  },
  {
    step: '03',
    title: 'Stay Focused with Banking Immunity',
    description:
      'Short-form traps stay blocked while educational YouTube and UPI/banking apps (Google Pay, PhonePe, Paytm, BHIM) work without interruption.',
  },
];

export const UPCOMING_APPS: readonly UpcomingAppItem[] = [
  {
    id: 'doomsblocker',
    name: 'DoomsBlocker: Focus & Study (v1.0.0+20)',
    status: 'Live on Google Play',
    category: 'Focus, Study & Parental Control',
    description:
      'Free Study Mode (Self Study 15m–24h & Library QR Check-In), free Adult Focus Mode, and Kids Mode (9-day free trial, then ₹9.00/year prepaid pass with zero AutoPay).',
  },
  {
    id: 'mindful-inbox',
    name: 'Quiet Inbox',
    status: 'In Development',
    category: 'Notification Calm',
    description:
      'Batch non-urgent Android notifications into calm twice-daily digests so your study and deep-work sessions stay unbroken.',
  },
  {
    id: 'deep-work-timer',
    name: 'Forestline Timer',
    status: 'Planned',
    category: 'Study & Deep Work',
    description:
      'A minimal, zero-ad focus session timer designed to complement DoomsBlocker Study Mode.',
  },
];

export const CAMPAIGNS: Record<string, CampaignContent> = {
  'reels-blocker': {
    slug: 'reels-blocker',
    badge: 'DoomsBlocker: Focus & Study • Android',
    headline: 'Stop Losing Hours to Shorts & Reels—For Free',
    subheadline:
      'Adult Focus Mode and Study Mode are 100% free with zero ads. Block short-form scrolling while keeping educational YouTube, messages, and UPI apps working.',
    ratingText: 'v1.0.0+20 • Zero Ads • Zero Third-Party Analytics • Banking/UPI Immune',
    withoutTitle: 'Without DoomsBlocker',
    withoutPoints: [
      'Open YouTube for a lecture, lose 45 minutes in Shorts',
      'OTT apps & games derail your 15m–24h study goals',
      'All-or-nothing blockers interfere with UPI or long-form learning',
    ],
    withTitle: 'With DoomsBlocker: Focus & Study',
    withPoints: [
      'Adult Focus Mode & Study Mode block Shorts, Reels, Social Media & Games',
      'Educational long-form YouTube stays open; UPI apps (GPay, PhonePe, Paytm, BHIM) are strictly immune',
      'Need Kids Mode? Try it free for 9 days, then just ₹9.00/year prepaid (zero AutoPay)',
    ],
    faqs: [
      {
        question: 'Which modes are 100% free in DoomsBlocker?',
        answer:
          'Both Adult Focus Mode and Study Mode (Self Study 15m–24h timer and Library QR Check-In/Check-Out) are 100% free, PIN-free, and ad-free.',
      },
      {
        question: 'How does Kids Mode pricing work?',
        answer:
          'Kids Mode includes a 9-day free trial synced per Google account via Firebase. After the trial, it is a ₹9.00/year prepaid pass (SKU: doomsblocker_kids_annual_9inr) via Google Play Billing with zero AutoPay mandate.',
      },
      {
        question: 'Does DoomsBlocker affect Google Pay, PhonePe, Paytm, or BHIM?',
        answer:
          'Never. DoomsBlocker enforces strict Banking & UPI immunity—it completely ignores payment, wallet, and authentication apps.',
      },
      {
        question: 'Does DoomsBlocker show ads or use third-party analytics?',
        answer:
          'No. DoomsBlocker has zero ads and zero third-party analytics SDKs. Google Sign-In is used only for the 9-day Kids Mode trial sync and purchase restoration, and you can delete your account anytime in Settings & Trust.',
      },
    ],
  },
  'study-focus': {
    slug: 'study-focus',
    badge: '100% Free Study Mode • Self Study & Library QR',
    headline: 'Lock In Your Study Hours Without Distractions',
    subheadline:
      'Use Self Study (15m to 24h) or Library Check-In (permanent desk QR scan) to block Social Media, OTT apps, Games & Shorts—while keeping educational YouTube open.',
    ratingText: '100% Free Study Mode • PIN-Free • Zero Ads • Banking/UPI Immune',
    withoutTitle: 'Distracted Study Sessions',
    withoutPoints: [
      'Switching from lectures to Shorts, Reels, or OTT streaming',
      'Games and social feeds breaking your library or home study flow',
      'Clunky blockers that slow down your phone or show annoying ads',
    ],
    withTitle: 'DoomsBlocker Study Mode',
    withPoints: [
      'Self Study (15m–24h) or Library Check-In/Check-Out via QR scan',
      'Blocks Social Media, OTT (JioHotstar, Prime Video, Netflix, SonyLIV, ZEE5, JioCinema, MX Player), Games & Shorts',
      'Keeps long-form educational YouTube open and UPI apps completely untouched',
    ],
    faqs: [
      {
        question: 'What is the difference between Self Study and Library Check-In?',
        answer:
          'Self Study lets you start a 15-minute to 24-hour focus timer right away without scanning anything. Library Check-In lets you scan a permanent reception-desk QR code to check in and check out of a distraction-free study zone.',
      },
      {
        question: 'Which OTT apps does Study Mode block?',
        answer:
          'Study Mode blocks JioHotstar, Prime Video, Netflix, SonyLIV, ZEE5, JioCinema, and MX Player alongside Social Media, Games, and Shorts—while Adult Focus Mode keeps OTT apps unrestricted.',
      },
      {
        question: 'Can I still watch long-form educational videos on YouTube?',
        answer:
          'Yes! Both Study Mode and Adult Focus Mode keep long-form educational YouTube open while blocking Shorts.',
      },
      {
        question: 'Is Study Mode really free and ad-free?',
        answer:
          'Yes, Study Mode and Adult Focus Mode are 100% free with zero ads and zero third-party analytics.',
      },
    ],
  },
};
