import Link from 'next/link';
import { createMetadata } from '@/lib/seo';
import { DownloadButton } from '@/components/site/DownloadButton';
import { PhoneMockup } from '@/components/site/PhoneMockup';
import { Reveal } from '@/components/site/Reveal';
import { FeatureIcon } from '@/components/site/FeatureIcon';
import {
  FEATURE_ITEMS,
  CATEGORY_ITEMS,
  TESTIMONIALS,
  FAQ_ITEMS,
} from '@/lib/content';
import { FaqPageLd } from '@/components/seo/JsonLd';

export const metadata = createMetadata({
  title: '首页_官网_免费漫画App下载',
  description:
    '迷妹漫画（mimei.app）官网首页：专为二次元迷妹打造的免费漫画阅读 App，海量少女恋爱、校园青春、热血奇幻、日漫韩漫免费看，支持在线阅读、离线下载、每日更新。点击获取迷妹漫画安卓 APK 下载地址。',
  path: '/',
});

const STATS = [
  { num: '10万+', label: '漫画资源' },
  { num: '每日', label: '实时更新' },
  { num: '0 元', label: '免费使用' },
  { num: '500万+', label: '迷妹之选' },
];

export default function HomePage() {
  return (
    <>
      <FaqPageLd items={FAQ_ITEMS} />

      {/* ============ HERO ============ */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-dots-brand" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 pb-16 pt-12 sm:px-8 md:grid-cols-[1.1fr_0.9fr] md:pb-24 md:pt-20">
          <div>
            <span className="inline-flex -rotate-2 items-center gap-2 rounded-full border-[3px] border-ink bg-blush-soft px-4 py-1.5 font-display text-base comic-shadow">
              <span className="h-2.5 w-2.5 rounded-full bg-blush" />
              迷妹追番大本营 · mimei.app
            </span>

            <h1 className="mt-6 font-display text-5xl leading-[1.15] text-ink sm:text-6xl">
              迷妹漫画
              <span className="mt-2 block text-3xl text-ink-soft sm:text-4xl">
                追更少女漫，一本就够甜
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-lg leading-8 text-ink-soft">
              迷妹漫画是专为二次元迷妹打造的<strong className="text-ink">免费漫画阅读 App</strong>。少女恋爱、校园青春、热血奇幻、日漫韩漫海量收录，在线看、离线下载、每日更新，让你随时随地掉进甜甜的漫画世界。
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-5">
              <DownloadButton size="lg" />
              <span className="text-sm leading-6 text-ink-soft">
                安卓 APK · 官方直链
                <br />
                免费下载 · 无会员套路
              </span>
            </div>

            <dl className="mt-12 grid max-w-lg grid-cols-4 gap-3">
              {STATS.map((s) => (
                <div
                  key={s.label}
                  className="rounded-xl border-[3px] border-ink bg-paper px-2 py-3 text-center shadow-[4px_4px_0_#1f1a17]"
                >
                  <dt className="sr-only">{s.label}</dt>
                  <dd className="font-display text-xl text-ink">{s.num}</dd>
                  <dd className="mt-0.5 text-[11px] text-ink-soft">
                    {s.label}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="animate-float-soft">
            <PhoneMockup />
          </div>
        </div>
      </section>

      {/* ============ FEATURES ============ */}
      <section className="bg-paper-deep py-20 md:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal className="text-center">
            <p className="font-display text-lg text-blush">FEATURES</p>
            <h2 className="mt-2 font-display text-4xl text-ink sm:text-5xl">
              为什么迷妹都爱用迷妹漫画
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-ink-soft">
              从书库、更新到阅读体验，每一个细节都为爱漫画的你打磨。
            </p>
          </Reveal>

          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURE_ITEMS.map((item, i) => (
              <Reveal key={item.title} delay={(i % 3) * 80} as="article">
                <div className="h-full rounded-2xl border-[3px] border-ink bg-paper p-6 transition-transform duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[7px_7px_0_#1f1a17] comic-panel-sm">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl border-[3px] border-ink bg-brand text-ink">
                    <FeatureIcon name={item.icon} />
                  </span>
                  <h3 className="mt-5 font-display text-2xl text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 leading-7 text-ink-soft">{item.desc}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/features"
              className="inline-flex items-center gap-2 font-display text-lg text-ink underline decoration-brand decoration-4 underline-offset-4 hover:decoration-blush"
            >
              查看全部功能特点
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ============ CATEGORIES ============ */}
      <section className="py-20 md:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <p className="font-display text-lg text-blush">LIBRARY</p>
            <h2 className="mt-2 font-display text-4xl text-ink sm:text-5xl">
              六大分类，本本都对味
            </h2>
          </Reveal>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {CATEGORY_ITEMS.map((cat, i) => (
              <Reveal key={cat.name} delay={(i % 3) * 70}>
                <div
                  className="h-full rounded-2xl border-[3px] border-ink p-5 transition-transform duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 comic-panel-sm"
                  style={{ background: cat.color }}
                >
                  <div className="flex items-center gap-3">
                    <span className="font-display text-2xl leading-none text-ink">
                      {cat.name}
                    </span>
                    <span className="ml-auto rounded-md border-2 border-ink bg-paper px-2 py-0.5 text-[10px] font-bold">
                      {cat.en}
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-6 text-ink-soft">
                    {cat.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link
              href="/library"
              className="inline-flex items-center gap-2 font-display text-lg text-ink underline decoration-brand decoration-4 underline-offset-4 hover:decoration-blush"
            >
              逛逛迷妹漫画书库
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ============ TESTIMONIALS ============ */}
      <section className="bg-paper-deep py-20 md:py-24">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal className="text-center">
            <p className="font-display text-lg text-blush">VOICES</p>
            <h2 className="mt-2 font-display text-4xl text-ink sm:text-5xl">
              迷妹们的真实评价
            </h2>
          </Reveal>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((t, i) => (
              <Reveal key={t.name} delay={i * 90} as="article">
                <figure
                  className="h-full rounded-2xl border-[3px] border-ink bg-paper p-6 comic-panel-sm"
                >
                  <div className="flex items-center gap-3">
                    <span
                      className="flex h-11 w-11 items-center justify-center rounded-full border-[3px] border-ink font-display text-lg"
                      style={{ background: t.color }}
                    >
                      {t.name.slice(0, 1)}
                    </span>
                    <figcaption>
                      <p className="font-display text-lg text-ink">{t.name}</p>
                      <p className="text-xs text-ink-soft">{t.tag}</p>
                    </figcaption>
                  </div>
                  <blockquote className="mt-4 leading-7 text-ink-soft">
                    “{t.text}”
                  </blockquote>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ============ FAQ PREVIEW ============ */}
      <section className="py-20 md:py-24">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <Reveal className="text-center">
            <p className="font-display text-lg text-blush">FAQ</p>
            <h2 className="mt-2 font-display text-4xl text-ink sm:text-5xl">
              关于迷妹漫画，你可能想问
            </h2>
          </Reveal>

          <div className="mt-12 space-y-4">
            {FAQ_ITEMS.slice(0, 4).map((item, i) => (
              <Reveal key={item.question} delay={i * 60}>
                <div className="rounded-2xl border-[3px] border-ink bg-paper p-5 comic-panel-sm">
                  <h3 className="font-display text-xl text-ink">
                    Q：{item.question}
                  </h3>
                  <p className="mt-2 leading-7 text-ink-soft">{item.answer}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/faq"
              className="inline-flex items-center gap-2 font-display text-lg text-ink underline decoration-brand decoration-4 underline-offset-4 hover:decoration-blush"
            >
              查看全部常见问题
              <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </section>

      {/* ============ FINAL CTA ============ */}
      <section className="px-5 pb-24 sm:px-8">
        <Reveal>
          <div className="relative mx-auto max-w-5xl overflow-hidden rounded-[2rem] border-[3px] border-ink bg-brand p-10 text-center shadow-[10px_10px_0_#1f1a17] md:p-16">
            <div className="absolute inset-0 bg-dots-light" aria-hidden="true" />
            <div className="relative">
              <h2 className="font-display text-4xl text-ink sm:text-5xl">
                现在就加入迷妹漫画
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-lg leading-8 text-ink-soft">
                一键获取官方下载地址，免费安装，和 500 万迷妹一起追更心动漫画。
              </p>
              <div className="mt-9 flex justify-center">
                <DownloadButton size="lg" />
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
