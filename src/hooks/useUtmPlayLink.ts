import { useMemo } from 'react';
import { useLocation } from 'react-router-dom';
import { SITE_CONFIG } from '../config/site';

/**
 * Builds a Google Play Store URL that preserves incoming ad-campaign UTM
 * parameters inside the Play Store `referrer` query parameter.
 */
export function useUtmPlayLink(defaultCampaign = 'website_organic'): string {
  const { search } = useLocation();

  return useMemo(() => {
    const incoming = new URLSearchParams(search);
    const utmKeys = [
      'utm_source',
      'utm_medium',
      'utm_campaign',
      'utm_content',
      'utm_term',
    ] as const;

    const referrerParams = new URLSearchParams();
    utmKeys.forEach((key) => {
      const value = incoming.get(key);
      if (value) {
        referrerParams.set(key, value);
      }
    });

    if (!referrerParams.has('utm_source')) {
      referrerParams.set('utm_source', 'doomsblocker_web');
    }
    if (!referrerParams.has('utm_campaign')) {
      referrerParams.set('utm_campaign', defaultCampaign);
    }

    const url = new URL(SITE_CONFIG.googlePlayBaseUrl);
    url.searchParams.set('referrer', referrerParams.toString());
    return url.toString();
  }, [search, defaultCampaign]);
}
