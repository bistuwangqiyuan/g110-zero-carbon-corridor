import type { MetadataRoute } from 'next';
import { project } from '@/lib/data/project';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [{ userAgent: '*', allow: '/' }],
    sitemap: `${project.meta.url.replace(/\/$/, '')}/sitemap.xml`,
  };
}
