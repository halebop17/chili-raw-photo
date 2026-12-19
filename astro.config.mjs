import { defineConfig } from 'astro/config';

// chiliraw.com moved to monokern.app: the site is public/_redirects (every old page to its new one) and
// public/appcast-1.xml (the update feed file the app's release script keeps here).
export default defineConfig({ site: 'https://www.chiliraw.com' });
