import { load } from 'cheerio';
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { localize, translate } from './translate.mjs';

const origin = 'https://tecnico.cc';
const person = {
  '@type': 'Person',
  '@id': origin + '/#person',
  name: 'xianii',
  alternateName: ['TecNico', 'Nigh'],
  url: origin + '/about/',
  sameAs: ['https://github.com/Nigh', 'https://nigh.github.io/'],
};
const site = {
  '@type': 'WebSite',
  '@id': origin + '/#site',
  url: origin + '/',
  name: 'xianii',
  publisher: { '@id': person['@id'] },
};

function metadata($, path, url, lang, base) {
  const project = path.startsWith('project/') && path !== 'project/';
  const article = path.startsWith('notes/') && path !== 'notes/';
  const name = $('main h1').first().text().trim();
  const meta = $('meta[name=description]');
  if ((project || article) && $('meta[data-fallback]').length) {
    meta.attr('content', $('.markdown-body p').first().text().trim().slice(0, 155) || name);
  }
  const description = meta.attr('content');
  meta.removeAttr('data-fallback');
  const title = path
    ? (project && description.length <= 65 && description !== name
        ? name + ' — ' + description
        : name) + ' | xianii'
    : 'xianii — ' + (lang === 'en' ? 'Full-Stack Electronics Engineer' : '全栈电子工程师');
  const image = new URL(
    $('header[data-cover]').attr('data-cover') ||
      $('.markdown-body img').first().attr('src') ||
      base + 'xianii.webp',
    url
  ).href;
  $('html').attr('lang', lang);
  $('title').text(title);
  const head = $('head');
  head.append($('<link>').attr({ rel: 'canonical', href: url }));
  const tags = {
    'og:title': title,
    'og:description': description,
    'og:url': url,
    'og:site_name': 'xianii',
    'og:locale': lang === 'en' ? 'en_US' : 'zh_CN',
    'og:image': image,
    'og:type': article ? 'article' : 'website',
    'twitter:card': 'summary_large_image',
    'twitter:title': title,
    'twitter:description': description,
    'twitter:image': image,
  };
  for (const [key, content] of Object.entries(tags))
    head.append($('<meta>').attr({ [key.startsWith('og:') ? 'property' : 'name']: key, content }));
  const page = {
    '@type': article
      ? 'TechArticle'
      : project
        ? 'CreativeWork'
        : path === 'about/'
          ? 'ProfilePage'
          : path
            ? 'CollectionPage'
            : 'WebPage',
    url,
    name,
    description,
    image,
    inLanguage: lang,
    isPartOf: { '@id': site['@id'] },
    author: { '@id': person['@id'] },
    datePublished: $('article time[datetime]').attr('datetime'),
  };
  const repo = $('[data-repository]').attr('href');
  if (repo) page.about = { '@type': 'CreativeWork', name, url: repo };
  if (path === 'about/') page.mainEntity = { '@id': person['@id'] };
  const json = JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': [person, site, page],
  }).replaceAll('<', '\\u003c');
  head.append($('<script type="application/ld+json">').text(json));
}

export async function publish({ dir }, base) {
  const root = fileURLToPath(dir);
  const pages = new Map();
  const missing = new Set();
  for (const file of readdirSync(root, { recursive: true }).sort()) {
    if (!/(^|[\\/])index\.html$/.test(file)) continue;
    const path = file.replaceAll('\\', '/').slice(0, -'index.html'.length);
    const source = readFileSync(join(root, file), 'utf8');
    const $ = load(source);
    if (!$('[data-language]').length) continue;
    pages.set(path, source);
    for (const key of localize($, true)) missing.add(key);
  }
  if (process.env.UPDATE_TRANSLATIONS === '1') {
    await translate(missing);
  } else if (missing.size) {
    throw new Error(
      'Missing English translations. Merge to master or run npm run translate. First missing text: ' +
        missing.values().next().value.slice(0, 60)
    );
  }
  const urls = [];
  for (const [path, source] of pages) {
    for (const english of [false, true]) {
      const { route, url, html } = renderPage(source, path, base, english, pages);
      const output = join(root, route.slice(base.length), 'index.html');
      mkdirSync(dirname(output), { recursive: true });
      writeFileSync(output, html);
      urls.push(url);
    }
  }
  writeFileSync(
    join(root, 'sitemap.xml'),
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/1.0">\n' +
      urls.map((url) => '<url><loc>' + url.replaceAll('&', '&amp;') + '</loc></url>').join('\n') +
      '\n</urlset>\n'
  );
  writeFileSync(
    join(root, 'robots.txt'),
    'User-agent: *\nAllow: /\n\nSitemap: ' + origin + base + 'sitemap.xml\n'
  );
}

export function renderPage(source, path, base, english, pages) {
  const $ = load(source);
  const lang = english ? 'en' : 'zh-CN';
  const route = base + (english ? 'en/' : '') + path;
  const url = new URL(route, origin).href;
  localize($, english);
  if (english) {
    $('a[href]').each((_, a) => {
      const href = $(a).attr('href');
      if (!href.startsWith(base) && !href.startsWith('.')) return;
      const link = new URL(href, origin + base + path);
      if (link.origin !== origin || !link.pathname.startsWith(base)) return;
      const target = decodeURIComponent(link.pathname.slice(base.length));
      if (pages ? pages.has(target) : link.pathname.endsWith('/') && !target.startsWith('en/')) {
        $(a).attr(
          'href',
          base + 'en/' + link.pathname.slice(base.length) + link.search + link.hash
        );
      }
    });
  }

  for (const [hreflang, prefix] of [
    ['zh-CN', ''],
    ['en', 'en/'],
    ['x-default', 'en/'],
  ]) {
    $('head').append(
      $('<link>').attr({
        rel: 'alternate',
        hreflang,
        href: new URL(base + prefix + path, origin).href,
      })
    );
  }
  const other = english ? 'zh-CN' : 'en';
  $('[data-language]')
    .attr({ href: base + (english ? '' : 'en/') + path, lang: other, hreflang: other })
    .find('span')
    .text(english ? '中文' : 'English');
  metadata($, path, url, lang, base);
  return { route, url, html: $.html() };
}
