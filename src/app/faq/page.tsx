import { createMetadata } from '@/lib/seo';
import { PageHero } from '@/components/site/PageHero';
import { Reveal } from '@/components/site/Reveal';
import { DownloadButton } from '@/components/site/DownloadButton';
import { FaqAccordion } from '@/components/site/FaqAccordion';
import { FaqPageLd } from '@/components/seo/JsonLd';
import { FAQ_ITEMS } from '@/lib/content';

export const metadata = createMetadata({
  title: '常见问题_迷妹漫画下载安装使用帮助',
  description:
    '迷妹漫画常见问题解答：迷妹漫画免费吗、支持什么系统、APK 怎么下载安装、漫画多久更新、能否离线缓存、有没有广告、占空间大吗等下载安装与使用问题一次说清。',
  path: '/faq',
  keywords: [
    '迷妹漫画常见问题',
    '迷妹漫画怎么下载',
    'apk怎么安装',
    '漫画app使用帮助',
    '迷妹漫画安全吗',
  ],
});

const CRUMBS = [
  { name: '首页', path: '/' },
  { name: '常见问题', path: '/faq' },
];

export default function FaqPage() {
  return (
    <>
      <PageHero
        kicker="FAQ"
        title="常见问题：关于下载与使用的小疑问"
        subtitle="关于迷妹漫画是否免费、怎么下载安装、如何离线追更，答案都在这里。如果还有其他问题，下载 App 后可在「我的-帮助」中查看。"
        breadcrumbs={CRUMBS}
      />
      <FaqPageLd items={FAQ_ITEMS} />

      <section className="pb-8">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <FaqAccordion items={FAQ_ITEMS} />
        </div>
      </section>

      <section className="px-5 py-20 sm:px-8">
        <Reveal>
          <div className="relative mx-auto max-w-4xl overflow-hidden rounded-[2rem] border-[3px] border-ink bg-brand p-10 text-center shadow-[10px_10px_0_#1f1a17] md:p-14">
            <div className="absolute inset-0 bg-dots-light" aria-hidden="true" />
            <div className="relative">
              <h2 className="font-display text-4xl text-ink">
                问题看完，安心下载吧
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-lg text-ink-soft">
                官方 APK 直链，免费安装，迷妹漫画陪你追更每一天。
              </p>
              <div className="mt-8 flex justify-center">
                <DownloadButton size="lg" />
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
