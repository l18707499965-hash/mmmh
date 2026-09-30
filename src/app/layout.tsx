import type { Metadata } from 'next';
import './globals.css';
import { Header } from '@/components/site/Header';
import { Footer } from '@/components/site/Footer';
import { BaiduTongji } from '@/components/analytics/BaiduTongji';
import {
  OrganizationLd,
  WebsiteLd,
  SoftwareApplicationLd,
} from '@/components/seo/JsonLd';
import { BRAND, SLOGAN } from '@/lib/site';

export const metadata: Metadata = {
  title: {
    default: `${BRAND}_${SLOGAN}`,
    // 子页面通过 createMetadata 自行生成「迷妹漫画_xxx」绝对标题，
    // 此处使用 %s 避免品牌词被重复追加
    template: '%s',
  },
  metadataBase: new URL(
    process.env.COZE_PROJECT_DOMAIN_DEFAULT
      ? `https://${process.env.COZE_PROJECT_DOMAIN_DEFAULT}`
      : 'http://localhost:5000',
  ),
  description:
    '迷妹漫画（mimei.app）是专为二次元迷妹打造的免费漫画阅读 App，汇聚恋爱、校园、少女、热血、日漫、韩漫等海量漫画资源，支持在线阅读、离线下载、每日更新，安卓 APK 官网免费下载。',
  keywords: [
    '迷妹漫画',
    '迷妹漫画app',
    '迷妹漫画下载',
    '迷妹漫画官网',
    '迷妹漫画apk',
    'mimei',
    'mimei.app',
    '免费漫画',
    '漫画app',
    '漫画阅读器',
    '在线漫画',
    '离线漫画',
    '二次元漫画',
    '少女漫画',
    '恋爱漫画',
    '漫画大全',
    '安卓漫画软件',
  ],
  applicationName: BRAND,
  authors: [{ name: BRAND, url: 'https://mimei.app' }],
  generator: 'Next.js',
  icons: {
    icon: [
      { url: '/favicon.ico' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
    ],
    apple: [{ url: '/apple-icon.png', sizes: '180x180' }],
  },
  manifest: '/manifest.webmanifest',
  formatDetection: {
    telephone: false,
    email: false,
    address: false,
  },
  openGraph: {
    title: `${BRAND}_${SLOGAN}`,
    description:
      '迷妹漫画 App——海量少女/恋爱/校园/热血漫画免费看，在线阅读、离线下载、每日更新。点击获取安卓 APK 下载地址。',
    siteName: BRAND,
    locale: 'zh_CN',
    type: 'website',
    images: [
      {
        url: '/og-cover.png',
        width: 1200,
        height: 630,
        alt: '迷妹漫画 - 免费漫画阅读 App',
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  other: {
    'applicable-device': 'pc,mobile',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body className="min-h-screen bg-paper text-ink antialiased">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-xl focus:border-2 focus:border-ink focus:bg-brand focus:px-4 focus:py-2 focus:font-display"
        >
          跳转到主要内容
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <BaiduTongji />
        <OrganizationLd />
        <WebsiteLd />
        <SoftwareApplicationLd />
      </body>
    </html>
  );
}
