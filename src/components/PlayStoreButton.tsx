import { ArrowUpRight, Smartphone } from 'lucide-react';
import { useUtmPlayLink } from '../hooks/useUtmPlayLink';

export interface PlayStoreButtonProps {
  readonly label?: string;
  readonly campaignTag?: string;
  readonly variant?: 'primary' | 'secondary';
  readonly className?: string;
}

export function PlayStoreButton({
  label = 'Get on Google Play',
  campaignTag = 'website_organic',
  variant = 'primary',
  className = '',
}: Readonly<PlayStoreButtonProps>) {
  const playUrl = useUtmPlayLink(campaignTag);

  const baseStyles =
    'inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3 font-display text-[15px] font-semibold transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-primary-container focus:ring-offset-2 focus:ring-offset-surface';

  const variantStyles =
    variant === 'primary'
      ? 'bg-primary-container text-white hover:bg-primary shadow-sm'
      : 'bg-surface-low text-on-surface border border-outline-variant/60 hover:bg-surface-container';

  return (
    <a
      href={playUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`${baseStyles} ${variantStyles} ${className}`}
    >
      <Smartphone className="h-4 w-4 shrink-0" />
      <span>{label}</span>
      <ArrowUpRight className="h-4 w-4 shrink-0 opacity-80" />
    </a>
  );
}
