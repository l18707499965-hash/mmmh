import { createMetadata } from '@/lib/seo';
import { PageHero } from '@/components/site/PageHero';
import { Reveal } from '@/components/site/Reveal';
import { DownloadButton } from '@/components/site/DownloadButton';
import { FeatureIcon } from '@/components/site/FeatureIcon';
import { FEATURE_ITEMS } from '@/lib/content';

export const metadata = createMetadata({
  title: '功能特点_免费漫画阅读器有哪些功能',
  description:
    '迷妹漫画功能特点介绍：海量漫画书库、每日实时更新、离线缓存下载、沉浸式阅读器、精准搜索榜单、夜间模式、追更提醒，安卓免费漫画 App 功能齐全，立即获取迷妹漫画下载地址。',
  path: '/features',
  keywords: [
    '迷妹漫画功能',
    '漫画阅读器功能',
    '离线漫画软件',
    '免费看漫画的app',
    '漫画追更提醒',
  ],
});

const DETAILS: { title: string; points: string[] }[] = [
  {
    title: '为追更而生',
    points: [
      '收藏书架：喜欢的作品一键加入书架，更新第一时间红点提醒',
      '阅读进度自动记录：上次看到哪一话，打开接着看',
      '连载/完结状态一目了然，完结作品可一次性补完',
    ],
  },
  {
    title: '为阅读而细',
    points: [
      '条漫模式：上下滑动顺畅，专为手机长条漫画优化',
      '翻页模式：左右翻页还原看纸漫的仪式感',
      '夜间模式、亮度调节、画质切换，护眼又省流',
    ],
  },
  {
    title: '为找书而全',
    points: [
      '按题材、地区、状态、更新时间多维筛选',
      '人气榜、新作榜、完结榜、热搜榜实时刷新',
      '书名/作者/关键词模糊搜索，找漫画不用等',
    ],
  },
];

const CRUMBS = [
  { name: '首页', path: '/' },
  { name: '功能特点', path: '/features' },
];

export default function FeaturesPage() {
  return (
    <>
      <PageHero
        kicker="FEATURES"
        title="功能特点：把「看漫画」这件事做到极致"
        subtitle="海量书库、实时更新、离线下载、沉浸阅读……迷妹漫画把每一个追漫日常都安排得明明白白。"
        breadcrumbs={CRUMBS}
      />

      {/* feature grid */}
      <section className="pb-8">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURE_ITEMS.map((item, i) => (
              <Reveal key={item.title} delay={(i % 3) * 80} as="article">
                <div className="h-full rounded-2xl border-[3px] border-ink bg-paper p-6 comic-panel-sm transition-transform duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl border-[3px] border-ink bg-brand text-ink">
                    <FeatureIcon name={item.icon} />
                  </span>
                  <h2 className="mt-5 font-display text-2xl text-ink">
                    {item.title}
                  </h2>
                  <p className="mt-2.5 leading-7 text-ink-soft">{item.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* detail blocks */}
      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid gap-6 md:grid-cols-3">
            {DETAILS.map((block, i) => (
              <Reveal key={block.title} delay={i * 90}>
                <div className="h-full rounded-2xl border-[3px] border-ink bg-paper-deep p-6 comic-panel-sm">
                  <h2 className="font-display text-2xl text-ink">
                    {block.title}
                  </h2>
                  <ul className="mt-4 space-y-3">
                    {block.points.map((p) => (
                      <li
                        key={p}
                        className="flex gap-2.5 text-sm leading-6 text-ink-soft"
                      >
                        <svg
                          width="18"
                          height="18"
                          viewBox="0 0 24 24"
                          fill="none"
                          className="mt-0.5 shrink-0 text-blush"
                          aria-hidden="true"
                        >
                          <path
                            d="M5 12.5l4.5 4.5L19 7"
                            stroke="currentColor"
                            strokeWidth="2.8"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                        {p}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* comparison-ish spec strip */}
      <section className="pb-8">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <div className="overflow-hidden rounded-2xl border-[3px] border-ink bg-paper comic-panel">
              <div className="grid grid-cols-2 divide-ink/20 border-b-[3px] border-ink md:grid-cols-4 md:divide-x-[3px]">
                {[
                  ['阅读模式', '条漫 / 翻页'],
                  ['更新频率', '每日更新'],
                  ['离线下载', '章节 / 整本'],
                  ['广告干扰', '无弹窗广告'],
                ].map(([k, v]) => (
                  <div key={k} className="p-5 text-center">
                    <p className="text-xs text-ink-soft">{k}</p>
                    <p className="mt-1.5 font-display text-xl text-ink">{v}</p>
                  </div>
                ))}
              </div>
              <div className="grid grid-cols-2 divide-ink/20 md:grid-cols-4 md:divide-x-[3px]">
                {[
                  ['夜间模式', '支持'],
                  ['追更提醒', '支持'],
                  ['榜单筛选', '多维筛选'],
                  ['使用费用', '完全免费'],
                ].map(([k, v]) => (
                  <div key={k} className="p-5 text-center">
                    <p className="text-xs text-ink-soft">{k}</p>
                    <p className="mt-1.5 font-display text-xl text-ink">{v}</p>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* CTA */}
      <section className="px-5 py-20 sm:px-8">
        <Reveal>
          <div className="relative mx-auto max-w-4xl overflow-hidden rounded-[2rem] border-[3px] border-ink bg-brand p-10 text-center shadow-[10px_10px_0_#1f1a17] md:p-14">
            <div className="absolute inset-0 bg-dots-light" aria-hidden="true" />
            <div className="relative">
              <h2 className="font-display text-4xl text-ink">
                功能再多，不如亲自用用看
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-lg text-ink-soft">
                点击获取迷妹漫画官方下载地址，免费安装，立刻开启沉浸式追漫。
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
