// @ts-check
import { defineConfig } from 'astro/config';
import icon from 'astro-icon';

// Static output (default) -> `dist/`. Zero framework JS shipped.
export default defineConfig({
  site: 'https://rubeshkumar-portfolio.vercel.app',
  integrations: [icon()],
});
