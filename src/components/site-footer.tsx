import { siteName } from '@/lib/site';
import { siteConfig } from '@/lib/site-config';

export function SiteFooter({ tagline = '让抽象的知识，变得清晰。' }: { tagline?: string }) {
  return <footer className="site-footer">
    <span>{siteName}</span>
    <span>{tagline}</span>
    {siteConfig.icpNumber && <a href={siteConfig.icpUrl} target="_blank" rel="noopener noreferrer">{siteConfig.icpNumber}</a>}
  </footer>;
}
