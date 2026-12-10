import { Link } from 'react-router-dom';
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
      <img
        src="/logo.jpeg"
        alt={SITE_CONFIG.brandName}
        className="h-9 w-9 rounded-xl object-cover shadow-xs"
      />
      {!compact && (
        <span className="font-display text-lg font-bold tracking-tight text-on-surface">
          {SITE_CONFIG.brandName}
        </span>
      )}
    </Link>
  );
}
