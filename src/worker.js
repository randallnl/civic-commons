import astro from '@astrojs/cloudflare/entrypoints/server';
import { refreshSource, scheduledSource } from './lib/watchCollector.js';

export default {
  fetch: astro.fetch,
  async scheduled(event, env) {
    await refreshSource(env.d1_db, scheduledSource(event.scheduledTime));
  },
};
