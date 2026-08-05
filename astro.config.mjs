// @ts-check
import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel';

// El sitio es estático por defecto; solo /api/lead se renderiza on-demand
// (marcado con `export const prerender = false` en su archivo).
// El adapter está aislado aquí: para cambiar de hosting, se sustituye
// esta línea por @astrojs/netlify o @astrojs/cloudflare sin tocar el resto.
export default defineConfig({
  output: 'static',
  adapter: vercel(),
});
