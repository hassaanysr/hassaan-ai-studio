import fs from 'node:fs';
import path from 'node:path';

const pages = JSON.parse(fs.readFileSync('src/data/seoPages.json', 'utf8'));
const origin = 'https://hassaanyasir.ai.studio';
const preview = !!process.env.VERCEL && process.env.VERCEL_ENV !== 'production';
const robots = preview ? 'noindex, nofollow' : 'index, follow';
const template = fs.readFileSync('dist/index.html', 'utf8');
const escape = value => String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const json = value => JSON.stringify(value).replace(/</g, '\\u003c');
const routeLinks = Object.entries(pages).map(([route, page]) => '<li><a href="'+route+'">'+escape(page.label)+'</a></li>').join('');
for (const [route, page] of Object.entries(pages)) {
  const canonical = origin + route;
  const entity = {"@type":page.schemaType,"@id":canonical+"#entity",name:page.label,url:canonical,description:page.description};
  if (page.schemaType === 'Service') entity.serviceType = 'Industrial marketing and AI-assisted business solutions';
  if (route === '/qs-minds') entity.areaServed = 'Pakistan';
  if (route === '/about') entity.jobTitle = 'Industrial Marketing Consultant';
  const schema = {"@context":"https://schema.org","@type":"WebPage","name":page.title,"url":canonical,"description":page.description,"mainEntity":entity};
  const head = [
    '<title>'+escape(page.title)+'</title>',
    '<meta name="description" content="'+escape(page.description)+'" />',
    '<meta name="keywords" content="'+escape(page.keywords)+'" />',
    '<meta name="robots" content="'+robots+'" />',
    '<link rel="canonical" href="'+canonical+'" />',
    '<meta property="og:type" content="'+(route==='/about'?'profile':'website')+'" />',
    '<meta property="og:site_name" content="'+escape(page.label)+'" />',
    '<meta property="og:title" content="'+escape(page.title)+'" />',
    '<meta property="og:description" content="'+escape(page.description)+'" />',
    '<meta property="og:url" content="'+canonical+'" />',
    '<meta name="twitter:card" content="summary" />',
    '<meta name="twitter:title" content="'+escape(page.title)+'" />',
    '<meta name="twitter:description" content="'+escape(page.description)+'" />',
    '<script id="page-structured-data" type="application/ld+json">'+json(schema)+'</script>'
  ].join('\n    ');
  const bodySections = (page.sections || []).map(section =>
    '<section><h2>'+escape(section.title)+'</h2><p>'+escape(section.description)+'</p>'+
    (section.links || []).map(link=>'<p><a href="'+escape(link.href)+'">'+escape(link.label)+'</a></p>').join('')+'</section>'
  ).join('');
  const html = template.replace(/<!-- seo:start -->[\s\S]*?<!-- seo:end -->/, head)
    .replace('<div id="root"></div>', '<div id="root"><main style="max-width:70rem;margin:2rem auto;padding:1rem"><h1>'+escape(page.label)+'</h1><p>'+escape(page.description)+'</p>'+bodySections+'<nav aria-label="Website sections"><ul>'+routeLinks+'</ul></nav></main></div>');
  const destination = route === '/' ? 'dist/index.html' : path.join('dist', route.slice(1), 'index.html');
  fs.mkdirSync(path.dirname(destination), {recursive:true});
  fs.writeFileSync(destination, html);
}
fs.writeFileSync('dist/sitemap.xml', '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+Object.keys(pages).map(route=>'<url><loc>'+origin+route+'</loc></url>').join('')+'</urlset>\n');
fs.writeFileSync('dist/robots.txt', preview ? 'User-agent: *\nDisallow: /\n' : 'User-agent: *\nAllow: /\nDisallow: /studio\nDisallow: /workspace\nDisallow: /api/\nSitemap: '+origin+'/sitemap.xml\n');
console.log('Generated SEO HTML, sitemap and robots for three primary pages.');
