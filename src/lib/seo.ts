export interface RouteSeo {
  title: string;
  description: string;
  canonicalPath: string;
  robots?: string;
}

export function applyRouteSeo(seo: RouteSeo): void {
  document.title = seo.title;

  const setMeta = (selector: string, attribute: 'name' | 'property', key: string, content: string) => {
    let el = document.querySelector(selector) as HTMLMetaElement | null;
    if (!el) {
      el = document.createElement('meta');
      el.setAttribute(attribute, key);
      document.head.appendChild(el);
    }
    el.setAttribute('content', content);
  };

  setMeta('meta[name="description"]', 'name', 'description', seo.description);
  setMeta('meta[property="og:title"]', 'property', 'og:title', seo.title);
  setMeta('meta[property="og:description"]', 'property', 'og:description', seo.description);
  setMeta('meta[name="twitter:title"]', 'name', 'twitter:title', seo.title);
  setMeta('meta[name="twitter:description"]', 'name', 'twitter:description', seo.description);

  const canonicalUrl = `${window.location.origin}${seo.canonicalPath}`;
  setMeta('meta[property="og:url"]', 'property', 'og:url', canonicalUrl);

  let canonicalLink = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!canonicalLink) {
    canonicalLink = document.createElement('link');
    canonicalLink.setAttribute('rel', 'canonical');
    document.head.appendChild(canonicalLink);
  }
  canonicalLink.setAttribute('href', canonicalUrl);

  setMeta('meta[name="robots"]', 'name', 'robots', seo.robots ?? 'index, follow');
}
