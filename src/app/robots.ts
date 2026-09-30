import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/site';

export const dynamic = 'force-static';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/api/', '/_next/', '/static/'],
      },
      // 主流中文搜索引擎单独声明，确保充分抓取
      {
        userAgent: ['Baiduspider', 'Bingbot', 'Googlebot', 'Sogou', '360Spider'],
        allow: '/',
      },
    ],
    sitemap: new URL('/sitemap.xml', SITE_URL).toString(),
    host: SITE_URL,
  };
}
