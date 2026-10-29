import 'server-only';
import { readSiteConfig } from '../../config/site-env.mjs';

// Pages are prerendered: changing these values requires a new production build.
export const siteConfig = readSiteConfig(process.env);
