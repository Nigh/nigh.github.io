// @ts-check
import { publish } from './scripts/publish.mjs';
import { defineConfig } from 'astro/config';
import svelte from '@astrojs/svelte';
import tailwindcss from '@tailwindcss/vite';
import mdx from '@astrojs/mdx';
import 'dotenv/config';
import { loadEnv } from 'vite'; // 引入 loadEnv
import icon from 'astro-icon';

const env = loadEnv('production', process.cwd(), ['PUBLIC_', 'BEIAN']); // 加载环境变量

const base = (env.PUBLIC_BASE_URL || '/').replace(/\/?$/, '/');
export default defineConfig({
  integrations: [
    svelte(),
    icon(),
    mdx(),
    {
      name: 'bilingual-pages',
      hooks: {
        'astro:config:setup': ({ command, addMiddleware }) => {
          if (command === 'dev')
            addMiddleware({
              entrypoint: new URL('./scripts/dev-language.mjs', import.meta.url),
              order: 'pre',
            });
        },
        'astro:build:done': (context) => publish(context, base),
      },
    },
  ],
  base,
  site: 'https://tecnico.cc',
  vite: {
    plugins: [tailwindcss()],
  },
  markdown: {
    syntaxHighlight: false, // <-- disables Shiki (which adds inline styles)
  },
});
