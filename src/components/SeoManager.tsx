import { useEffect } from 'react';
import { useLanguage } from '../i18n/LanguageContext';

function upsertMetaTag(attr: 'name' | 'property', key: string, content: string) {
  let el = document.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function SeoManager() {
  const { lang, meta, copy } = useLanguage();

  useEffect(() => {
    const canonicalUrl = `${window.location.origin}${window.location.pathname}`;

    // Canonical URL
    let canonical = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = canonicalUrl;

    // Sync localized OpenGraph & Twitter Card metadata
    upsertMetaTag('property', 'og:url', canonicalUrl);
    upsertMetaTag('property', 'og:title', copy.meta.title);
    upsertMetaTag('property', 'og:description', copy.meta.description);
    upsertMetaTag('property', 'og:locale', meta.localeTag.replace('-', '_'));
    upsertMetaTag('name', 'twitter:title', copy.meta.title);
    upsertMetaTag('name', 'twitter:description', copy.meta.description);

    // Dynamic FAQPage + WebSite Schema.org JSON-LD matching active language
    const scriptId = 'tyconledger-dynamic-jsonld';
    let script = document.getElementById(scriptId) as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement('script');
      script.id = scriptId;
      script.type = 'application/ld+json';
      document.head.appendChild(script);
    }

    const structuredGraph = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'WebSite',
          name: 'TyconLedger',
          url: canonicalUrl,
          inLanguage: meta.localeTag,
          description: copy.meta.description,
        },
        {
          '@type': 'FAQPage',
          inLanguage: meta.localeTag,
          mainEntity: copy.faq.items.map((item) => ({
            '@type': 'Question',
            name: item.question,
            acceptedAnswer: {
              '@type': 'Answer',
              text: item.answer,
            },
          })),
        },
      ],
    };

    script.textContent = JSON.stringify(structuredGraph);
  }, [lang, meta.localeTag, copy]);

  return null;
}
