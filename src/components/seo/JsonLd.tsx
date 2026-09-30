import { BRAND, SLOGAN, SITE_URL, APK_URL } from '@/lib/site';

type JsonLd = Record<string, unknown>;

function JsonLdScript({ data }: { data: JsonLd | JsonLd[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function OrganizationLd() {
  return (
    <JsonLdScript
      data={{
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: BRAND,
        alternateName: 'mimei.app',
        url: SITE_URL,
        logo: new URL('/logo-512.png', SITE_URL).toString(),
        description: SLOGAN,
        slogan: SLOGAN,
      }}
    />
  );
}

export function WebsiteLd() {
  return (
    <JsonLdScript
      data={{
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: BRAND,
        alternateName: '迷妹漫画官网 mimei.app',
        url: SITE_URL,
        inLanguage: 'zh-CN',
        description: SLOGAN,
        publisher: {
          '@type': 'Organization',
          name: BRAND,
          logo: new URL('/logo-512.png', SITE_URL).toString(),
        },
      }}
    />
  );
}

interface Crumb {
  name: string;
  path: string;
}

export function BreadcrumbsLd({ crumbs }: { crumbs: Crumb[] }) {
  return (
    <JsonLdScript
      data={{
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: crumbs.map((c, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: c.name,
          item: new URL(c.path, SITE_URL).toString(),
        })),
      }}
    />
  );
}

export function SoftwareApplicationLd() {
  return (
    <JsonLdScript
      data={{
        '@context': 'https://schema.org',
        '@type': ['SoftwareApplication', 'MobileApplication'],
        name: BRAND,
        operatingSystem: 'Android',
        applicationCategory: 'EntertainmentApplication',
        applicationSubCategory: 'ComicReader',
        url: new URL('/download', SITE_URL).toString(),
        downloadUrl: APK_URL,
        softwareVersion: '最新版',
        inLanguage: 'zh-CN',
        isFree: true,
        offers: {
          '@type': 'Offer',
          price: '0',
          priceCurrency: 'CNY',
        },
        publisher: {
          '@type': 'Organization',
          name: BRAND,
          url: SITE_URL,
        },
      }}
    />
  );
}

export interface FaqItem {
  question: string;
  answer: string;
}

export function FaqPageLd({ items }: { items: FaqItem[] }) {
  return (
    <JsonLdScript
      data={{
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        mainEntity: items.map((item) => ({
          '@type': 'Question',
          name: item.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: item.answer,
          },
        })),
      }}
    />
  );
}
