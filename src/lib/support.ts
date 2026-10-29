import { siteConfig } from './site-config';

export const contactEmail = siteConfig.contactEmail;
export const feedbackUrl = siteConfig.feedbackUrl;
export const feedbackLabel = feedbackUrl.startsWith('mailto:') ? new URL(feedbackUrl).pathname : '提交反馈';
