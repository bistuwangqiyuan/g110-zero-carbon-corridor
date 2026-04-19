import type { MetadataRoute } from 'next';
import { project } from '@/lib/data/project';
import { subsystems } from '@/lib/data/subsystems';

const base = project.meta.url.replace(/\/$/, '');

const routes = [
  '',
  '/overview',
  '/about',
  '/corridor',
  '/scheme',
  '/resources',
  '/grid',
  '/economics',
  '/synergy',
  '/digital-twin',
  '/esg',
  '/risk',
  '/timeline',
  '/investors',
  '/contact',
  '/media-credits',
  '/legal/privacy',
  '/legal/terms',
] as const;

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const main = routes.map((r) => ({
    url: `${base}${r}/`,
    lastModified: now,
    changeFrequency: 'monthly' as const,
    priority: r === '' ? 1 : 0.8,
  }));
  const sub = subsystems.map((s) => ({
    url: `${base}/scheme/${s.slug}/`,
    lastModified: now,
    changeFrequency: 'monthly' as const,
    priority: 0.6,
  }));
  return [...main, ...sub];
}
