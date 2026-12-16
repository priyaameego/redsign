import { useEffect } from 'react';

export const SITE_URL = 'https://www.zisantech.com';
export const DEFAULT_OG_IMAGE = `${SITE_URL}/hero_sap_enterprise_luxury.jpg`;

export interface SEOConfig {
  title: string;
  description: string;
  canonicalPath?: string;
  robots?: string;
  ogType?: 'website' | 'article';
  ogImage?: string;
  jsonLd?: Record<string, any> | Record<string, any>[];
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonical(href: string) {
  let el = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!el) {
    el = document.createElement('link');
    el.setAttribute('rel', 'canonical');
    document.head.appendChild(el);
  }
  el.setAttribute('href', href);
}

function upsertJsonLd(data?: Record<string, any> | Record<string, any>[]) {
  const existing = document.getElementById('zisantech-route-jsonld');
  if (!data) {
    if (existing) existing.remove();
    return;
  }
  const script = existing || document.createElement('script');
  script.id = 'zisantech-route-jsonld';
  script.setAttribute('type', 'application/ld+json');
  script.textContent = JSON.stringify(data);
  if (!existing) {
    document.head.appendChild(script);
  }
}

export function useSEO(config: SEOConfig) {
  useEffect(() => {
    const canonicalUrl = config.canonicalPath
      ? `${SITE_URL}${config.canonicalPath.startsWith('/') ? config.canonicalPath : `/${config.canonicalPath}`}`
      : `${SITE_URL}${window.location.pathname}`;

    const imageUrl = config.ogImage
      ? config.ogImage.startsWith('http')
        ? config.ogImage
        : `${SITE_URL}${config.ogImage.startsWith('/') ? config.ogImage : `/${config.ogImage}`}`
      : DEFAULT_OG_IMAGE;

    document.title = config.title;
    upsertMeta('name', 'description', config.description);
    upsertMeta('name', 'robots', config.robots || 'index, follow');
    upsertCanonical(canonicalUrl);

    // Open Graph
    upsertMeta('property', 'og:title', config.title);
    upsertMeta('property', 'og:description', config.description);
    upsertMeta('property', 'og:type', config.ogType || 'website');
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:image', imageUrl);

    // Twitter Card
    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', config.title);
    upsertMeta('name', 'twitter:description', config.description);
    upsertMeta('name', 'twitter:image', imageUrl);

    // Route-specific JSON-LD
    upsertJsonLd(config.jsonLd);
  }, [
    config.title,
    config.description,
    config.canonicalPath,
    config.robots,
    config.ogType,
    config.ogImage,
    JSON.stringify(config.jsonLd)
  ]);
}
