import { useState } from 'react';
import { CheckCircle2, ShieldCheck } from 'lucide-react';

export interface PhoneMockupProps {
  readonly initialHoursSaved?: string;
}

interface BlockerToggle {
  readonly id: string;
  readonly label: string;
  readonly detail: string;
  readonly enabled: boolean;
}

const INITIAL_TOGGLES: readonly BlockerToggle[] = [
  {
    id: 'study-mode',
    label: 'Study Mode (15m–24h / QR)',
    detail: 'Blocks Social, OTT, Games & Shorts',
    enabled: true,
  },
  {
    id: 'adult-focus',
    label: 'Adult Focus Mode',
    detail: 'Stops Shorts; keeps long-form open',
    enabled: true,
  },
  {
    id: 'upi-immunity',
    label: 'Banking & UPI Immunity',
    detail: 'GPay, PhonePe, Paytm, BHIM ignored',
    enabled: true,
  },
];

export function PhoneMockup({
  initialHoursSaved = '2h 24m',
}: Readonly<PhoneMockupProps>) {
  const [toggles, setToggles] = useState<readonly BlockerToggle[]>(INITIAL_TOGGLES);

  const activeCount = toggles.filter((t) => t.enabled).length;

  const handleToggle = (id: string) => {
    setToggles((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, enabled: !item.enabled } : item
      )
    );
  };

  return (
    <div className="mx-auto w-full max-w-[350px] rounded-[2rem] border border-outline-variant/60 bg-surface-lowest p-4 shadow-[0_12px_36px_rgba(26,32,28,0.08)]">
      <div className="rounded-[1.5rem] border border-outline-variant/40 bg-surface p-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-primary-container text-white">
              <ShieldCheck className="h-4 w-4" />
            </span>
            <span className="font-display text-sm font-semibold text-on-surface">
              DoomsBlocker
            </span>
          </div>
          <span className="rounded-full bg-secondary-container px-2.5 py-0.5 font-display text-[11px] font-semibold text-primary">
            {activeCount > 0 ? 'v1.0.0+20 Active' : 'Paused'}
          </span>
        </div>

        <div className="mt-5 rounded-2xl bg-surface-low p-4 border border-outline-variant/40">
          <p className="font-display text-xs font-medium uppercase tracking-wider text-secondary">
            Daily Motivational Thought
          </p>
          <p className="mt-1 font-display text-2xl font-bold tracking-tight text-primary">
            {activeCount > 0 ? `${initialHoursSaved} Saved` : 'Focus Paused'}
          </p>
          <p className="mt-1 flex items-center gap-1.5 text-xs text-on-surface-variant">
            <CheckCircle2 className="h-3.5 w-3.5 text-primary-container" />
            <span>
              Zero ads • Zero analytics • Educational YouTube open
            </span>
          </p>
        </div>

        <div className="mt-4 space-y-2.5">
          {toggles.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleToggle(item.id)}
              aria-pressed={item.enabled}
              className="flex w-full items-center justify-between rounded-xl border border-outline-variant/40 bg-surface-lowest px-3.5 py-3 text-left transition-colors hover:bg-surface-low"
            >
              <div className="pr-2">
                <p className="font-display text-sm font-semibold text-on-surface">
                  {item.label}
                </p>
                <p className="text-xs text-on-surface-variant">{item.detail}</p>
              </div>
              <span
                className={`relative inline-flex h-6 w-11 shrink-0 items-center rounded-full transition-colors ${
                  item.enabled ? 'bg-primary-container' : 'bg-surface-highest'
                }`}
              >
                <span
                  className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
                    item.enabled ? 'translate-x-6' : 'translate-x-1'
                  }`}
                />
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
