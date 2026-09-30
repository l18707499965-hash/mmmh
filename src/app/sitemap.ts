import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/site';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date('2025-09-30T00:00:00+08:00');

  const pages: { path: string; priority: number; freq: MetadataRoute.Sitemap[number]['changeFrequency']; name: string }[] = [
    { path: '/', priority: 1.0, freq: 'daily', name: '首页' },
    { path: '/features', priority: 0.9, freq: 'weekly', name: '功能特点' },
    { path: '/library', priority: 0.9, freq: 'daily', name: '漫画书库' },
    { path: '/download', priority: 0.95, freq: 'weekly', name: '下载安装' },
    { path: '/faq', priority: 0.7, freq: 'weekly', name: '常见问题' },
    { path: '/privacy', priority: 0.5, freq: 'yearly', name: '隐私政策' },
  ];

  return pages.map((page) => ({
    url: new URL(page.path, SITE_URL).toString(),
    lastModified: now,
    changeFrequency: page.freq,
    priority: page.priority,
    alternates: {
      languages: {
        'zh-CN': new URL(page.path, SITE_URL).toString(),
      },
    },
  }));
}
