import { Link } from 'react-router-dom';
import { ShieldCheck } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';

export interface LogoProps {
  readonly compact?: boolean;
}

export function Logo({ compact = false }: Readonly<LogoProps>) {
  return (
    <Link
      to="/"
      className="inline-flex items-center gap-2.5 text-on-surface transition-opacity hover:opacity-85"
      aria-label={`${SITE_CONFIG.brandName} home`}
    >
      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary-container text-white shadow-xs">
        <ShieldCheck className="h-5 w-5" />
      </span>
      {!compact && (
        <span className="font-display text-lg font-bold tracking-tight text-on-surface">
          {SITE_CONFIG.brandName}
        </span>
      )}
    </Link>
  );
}
