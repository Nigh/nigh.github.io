import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { load } from 'cheerio';
const base = (process.env.PUBLIC_BASE_URL || '/').replace(/\/?$/, '/');
const xml = load(readFileSync('dist/sitemap.xml'), { xml: true });
const urls = xml('loc')
  .map((_, loc) => xml(loc).text())
  .get();
assert(urls.length > 0 && new Set(urls).size === urls.length);
const alternates = new Map();
for (const url of urls) {
  const { pathname, origin } = new URL(url);
  assert.equal(origin, 'https://tecnico.cc');
  assert(!pathname.includes('/markdown/'));
  const $ = load(
    readFileSync('dist/' + decodeURIComponent(pathname.slice(base.length)) + 'index.html')
  );
  assert.equal($('link[rel=canonical]').attr('href'), url);
  assert.equal($('meta[property="og:url"]').attr('content'), url);
  assert($('title').text().trim() && $('meta[name=description]').attr('content'));
  const page = JSON.parse($('script[type="application/ld+json"]').text())['@graph'].at(-1);
  assert.equal(page.url, url);
  assert.equal(page.inLanguage, $('html').attr('lang'));
  const links = $('link[hreflang]')
    .map((_, el) => $(el).attr('href'))
    .get();
  assert.equal(links.length, 3);
  assert(links.includes(url));
  assert.equal(links[2], links[1]);
  const switches = $('aside [data-language]');
  assert.equal(switches.length, 2);
  switches.each((_, el) => {
    assert.equal($(el).prev().attr('href'), 'https://github.com/Nigh');
    assert.equal(new URL($(el).attr('href'), url).href, links[page.inLanguage === 'en' ? 0 : 1]);
    assert.equal($(el).text().trim(), page.inLanguage === 'en' ? '中文' : 'English');
  });
  alternates.set(url, links);
  $('a[href]').each((_, a) => {
    const href = $(a).attr('href');
    if (!href.startsWith('/') || href.startsWith('//')) return;
    const resolved = new URL(href, url);
    const target = decodeURIComponent(resolved.pathname);
    if (!$(a).is('[data-language]') && urls.includes(resolved.origin + resolved.pathname)) {
      assert.equal(target.startsWith(base + 'en/'), page.inLanguage === 'en', url + ' → ' + target);
    }
    assert(
      target.startsWith(base) && existsSync('dist/' + target.slice(base.length)),
      url + ' → ' + target
    );
  });
}
for (const links of alternates.values())
  for (const url of links) assert.deepEqual(alternates.get(url), links);
console.log(urls.length + ' URLs verified, ' + alternates.size / 2 + ' language pairs');
