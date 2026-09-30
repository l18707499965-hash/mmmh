import type { Metadata } from 'next';
import { BRAND, SITE_URL } from './site';

interface SeoOptions {
  /** 原有页面标题（品牌词会自动前置） */
  title: string;
  description: string;
  path?: string;
  keywords?: string[];
  ogImage?: string;
}

/**
 * 统一生成 SEO metadata：
 * 标题规则 = 品牌词「迷妹漫画」前置 + 原页面标题，例如
 * 「迷妹漫画_首页_专为二次元迷妹打造的免费漫画阅读器」
 */
export function createMetadata({
  title,
  description,
  path = '/',
  keywords = [],
  ogImage = '/og-cover.png',
}: SeoOptions): Metadata {
  const fullTitle = `${BRAND}_${title}`;
  const url = new URL(path, SITE_URL).toString();
  const allKeywords = [
    '迷妹漫画',
    '迷妹漫画app',
    '迷妹漫画下载',
    '迷妹漫画官网',
    'mimei',
    'mimei.app',
    '免费漫画',
    '漫画app',
    '漫画阅读器',
    '在线漫画',
    '二次元漫画',
    '少女漫画',
    ...keywords,
  ];

  return {
    title: fullTitle,
    description,
    keywords: allKeywords,
    alternates: {
      canonical: url,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        'max-image-preview': 'large',
        'max-snippet': -1,
        'max-video-preview': -1,
      },
    },
    openGraph: {
      title: fullTitle,
      description,
      url,
      siteName: BRAND,
      locale: 'zh_CN',
      type: 'website',
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: `${BRAND} - ${title}`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      images: [ogImage],
    },
    other: {
      // 百度站点验证类 meta / 搜索引擎兼容
      'applicable-device': 'pc,mobile',
      'MobileOptimized': 'width',
      'format-detection': 'telephone=no,email=no,address=no',
    },
  };
}
