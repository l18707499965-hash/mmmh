export const BRAND = '迷妹漫画';
export const BRAND_EN = 'mimei.app';
export const SLOGAN = '专为二次元迷妹打造的免费漫画阅读器';

export const APK_URL =
  'https://bos.liao-hai.chat/manhua/%E8%BF%B7%E5%A6%B9%E6%BC%AB%E7%94%BB.apk';

export const BAIDU_TONGJI_ID = '20070a63101e3c309a6b0c3f5ec8bc3c';

export interface NavItem {
  href: string;
  label: string;
  en: string;
}

export const NAV_ITEMS: NavItem[] = [
  { href: '/', label: '首页', en: 'Home' },
  { href: '/features', label: '功能特点', en: 'Features' },
  { href: '/library', label: '漫画书库', en: 'Library' },
  { href: '/faq', label: '常见问题', en: 'FAQ' },
  { href: '/download', label: '下载安装', en: 'Download' },
];

export const SITE_URL =
  process.env.NODE_ENV === 'production'
    ? `https://${process.env.COZE_PROJECT_DOMAIN_DEFAULT ?? 'mimei.app'}`
    : 'http://localhost:5000';

export const COPYRIGHT_NAME = '迷妹漫画 mimei.app';
