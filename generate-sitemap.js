import { SitemapStream, streamToPromise } from 'sitemap';
import { createWriteStream } from 'node:fs';

const links = [
  { url: '/', changefreq: 'daily', priority: 1.0 },
  { url: '/login', changefreq: 'weekly', priority: 0.8 },
  { url: '/register', changefreq: 'weekly', priority: 0.8 },
];

const sitemap = new SitemapStream({ hostname: 'https://quackoloc.fr' });

streamToPromise(sitemap).then((data) => {
  createWriteStream('./public/sitemap.xml').write(data);
});

links.forEach((link) => sitemap.write(link));
sitemap.end();
