import { useEffect } from 'react';
import { siteConfig } from '../data/siteConfig';

interface PageMetaOptions {
  title: string;
  description: string;
  canonicalPath: string;
}

const BASE_URL = siteConfig.siteUrl;

export function usePageMeta({ title, description, canonicalPath }: PageMetaOptions) {
  useEffect(() => {
    document.title = title;

    const setMeta = (selector: string, content: string) => {
      const el = document.querySelector(selector);
      if (el) el.setAttribute('content', content);
    };

    setMeta('meta[name="description"]', description);
    setMeta('meta[property="og:title"]', title);
    setMeta('meta[property="og:description"]', description);
    setMeta('meta[name="twitter:title"]', title);
    setMeta('meta[name="twitter:description"]', description);

    const normalizedPath =
      canonicalPath === '/' || canonicalPath === '/404' || canonicalPath.endsWith('/')
        ? canonicalPath
        : `${canonicalPath}/`;
    const canonicalUrl = `${BASE_URL}${normalizedPath}`;
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) {
      canonical.setAttribute('href', canonicalUrl);
    }

    setMeta('meta[property="og:url"]', canonicalUrl);
  }, [title, description, canonicalPath]);
}
