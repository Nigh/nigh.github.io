import { renderPage } from './publish.mjs';
import { defineMiddleware } from 'astro:middleware';

export const onRequest = defineMiddleware(async ({ url, rewrite, locals }, next) => {
  if (locals.localized) return next();
  const base = import.meta.env.BASE_URL;
  const relative = url.pathname.slice(base.length);
  const english = relative === 'en' || relative.startsWith('en/');
  const path = (english ? relative.slice(3) : relative).replace(/([^/])$/, '$1/');
  locals.localized = true;
  const response = english ? await rewrite(base + path + url.search) : await next();
  if (!response.headers.get('content-type')?.includes('text/html')) return response;
  const source = await response.text();
  const html = source.includes('data-language')
    ? renderPage(source, path, base, english).html
    : source;
  return new Response(html, { status: response.status, headers: response.headers });
});
