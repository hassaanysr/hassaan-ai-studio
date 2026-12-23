import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import pageData from '../data/seoPages.json';

interface PageMetaOptions {
  title: string;
  description: string;
  keywords?: string;
}
const canonicalOrigin = 'https://hassaanyasir.ai.studio';
export function usePageMeta({ title, description, keywords }: PageMetaOptions) {
  const { pathname } = useLocation();
  useEffect(() => {
    const canonicalPath = pathname === '/ai-studio' ? '/' : pathname.replace(/\/$/, '') || '/';
    const canonicalUrl = canonicalOrigin + canonicalPath;
    const page = pageData[canonicalPath as keyof typeof pageData];
    const pageTitle = title || page?.title || 'Hassaan Yasir';
    const pageDescription = description || page?.description || '';
    const preview = window.location.hostname !== new URL(canonicalOrigin).hostname;
    const privatePage = ['/studio','/workspace'].includes(canonicalPath);
    document.title = pageTitle;
    const upsert = (attr: 'name' | 'property', key: string, value: string) => {
      let el = document.querySelector(`meta[${attr}="${key}"]`);
      if (!el) { el = document.createElement('meta'); el.setAttribute(attr, key); document.head.appendChild(el); }
      el.setAttribute('content', value);
    };
    upsert('name','description',pageDescription);
    upsert('name','keywords',keywords || page?.keywords || '');
    upsert('name','robots',preview || privatePage ? 'noindex, nofollow' : 'index, follow');
    upsert('property','og:title',pageTitle);
    upsert('property','og:description',pageDescription);
    upsert('property','og:url',canonicalUrl);
    upsert('property','og:site_name',page?.label || 'Hassaan Yasir');
    upsert('property','og:type',canonicalPath==='/about'?'profile':'website');
    upsert('name','twitter:card','summary');
    upsert('name','twitter:title',pageTitle);
    upsert('name','twitter:description',pageDescription);
    let canonical = document.querySelector('link[rel="canonical"]');
    if (!canonical) { canonical = document.createElement('link'); canonical.setAttribute('rel', 'canonical'); document.head.appendChild(canonical); }
    canonical.setAttribute('href', canonicalUrl);
    let schema = document.getElementById('page-structured-data');
    if (!schema) { schema = document.createElement('script'); schema.id='page-structured-data'; schema.setAttribute('type','application/ld+json'); document.head.appendChild(schema); }
    schema.textContent = JSON.stringify({ '@context':'https://schema.org', '@type':'WebPage',name:pageTitle,description:pageDescription,url:canonicalUrl, ...(page ? { mainEntity:{ '@type':page.schemaType,'@id':canonicalUrl+'#entity',name:page.label,url:canonicalUrl,description:pageDescription,...(canonicalPath==='/about'?{jobTitle:'Industrial Marketing Consultant'}:canonicalPath==='/qs-minds'?{areaServed:'Pakistan'}:canonicalPath==='/'?{serviceType:'Industrial marketing and AI-assisted business solutions'}:{}) } } : {}) });
  }, [title, description, keywords, pathname]);
}
