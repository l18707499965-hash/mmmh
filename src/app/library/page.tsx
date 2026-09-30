import { createMetadata } from '@/lib/seo';
import { PageHero } from '@/components/site/PageHero';
import { Reveal } from '@/components/site/Reveal';
import { DownloadButton } from '@/components/site/DownloadButton';
import { CATEGORY_ITEMS } from '@/lib/content';

export const metadata = createMetadata({
  title: '漫画书库_免费漫画大全_少女恋爱校园热血漫画',
  description:
    '迷妹漫画书库收录少女恋爱、校园青春、热血战斗、奇幻冒险、治愈日常、悬疑剧情等海量免费漫画，日漫韩漫国漫分类齐全，每日更新、支持离线下载。立即获取迷妹漫画 App 下载地址，免费追更。',
  path: '/library',
  keywords: [
    '迷妹漫画书库',
    '免费漫画大全',
    '少女漫画大全',
    '恋爱漫画在线看',
    '漫画排行榜',
    '日漫韩漫',
  ],
});

interface Cover {
  title: string;
  bg: string;
  tag: string;
}

const HOT_SHELF: Cover[] = [
  { title: '樱花信笺', bg: '#FFD3DE', tag: '少女' },
  { title: '放学后的星', bg: '#CDEAFE', tag: '校园' },
  { title: '橘子味汽水', bg: '#FFE0C2', tag: '恋爱' },
  { title: '月与猫', bg: '#EAD9FF', tag: '治愈' },
  { title: '赤焰', bg: '#FFC9B0', tag: '热血' },
  { title: '纸飞机', bg: '#D9F5E5', tag: '日常' },
  { title: '迷雾之城', bg: '#FFE8BE', tag: '悬疑' },
  { title: '魔法学徒', bg: '#E0E8FF', tag: '奇幻' },
  { title: '心动频率', bg: '#FFE3EE', tag: '恋爱' },
  { title: '夏日列车', bg: '#D6F3FF', tag: '青春' },
  { title: '魔王日记', bg: '#F0E2FF', tag: '搞笑' },
  { title: '暖阳食堂', bg: '#FFF0D6', tag: '治愈' },
];

const NEW_SHELF: Cover[] = [
  { title: '初遇在雨天', bg: '#DCEEFF', tag: '新番' },
  { title: '甜心警报', bg: '#FFD9E4', tag: '新番' },
  { title: '放学后的秘密', bg: '#E3F8E9', tag: '新番' },
  { title: '银河邮差', bg: '#EAE3FF', tag: '新番' },
  { title: '怦然心动日记', bg: '#FFE9D1', tag: '新番' },
  { title: '云端少年', bg: '#D9F0FF', tag: '新番' },
];

const RANKING: { rank: number; title: string; meta: string; hot: string }[] = [
  { rank: 1, title: '樱花信笺', meta: '少女恋爱 · 连载中', hot: '99.2℃' },
  { rank: 2, title: '放学后的星', meta: '校园青春 · 连载中', hot: '98.6℃' },
  { rank: 3, title: '橘子味汽水', meta: '恋爱日常 · 完结', hot: '97.9℃' },
  { rank: 4, title: '赤焰', meta: '热血战斗 · 连载中', hot: '96.4℃' },
  { rank: 5, title: '月与猫', meta: '治愈日常 · 完结', hot: '95.7℃' },
  { rank: 6, title: '迷雾之城', meta: '悬疑剧情 · 连载中', hot: '94.8℃' },
  { rank: 7, title: '魔法学徒', meta: '奇幻冒险 · 连载中', hot: '93.5℃' },
  { rank: 8, title: '暖阳食堂', meta: '治愈美食 · 完结', hot: '92.9℃' },
];

function CoverCard({ cover }: { cover: Cover }) {
  return (
    <div>
      <div
        className="flex aspect-[3/4] items-end justify-between rounded-xl border-[3px] border-ink p-2 transition-transform duration-150 hover:-translate-y-1 hover:shadow-[5px_5px_0_#1f1a17]"
        style={{ background: cover.bg }}
      >
        <span className="font-display text-base leading-tight text-ink">
          {cover.title}
        </span>
        <span className="self-start rounded-md border-2 border-ink bg-paper px-1.5 py-0.5 text-[9px] font-bold">
          {cover.tag}
        </span>
      </div>
    </div>
  );
}

function Shelf({
  kicker,
  title,
  covers,
}: {
  kicker: string;
  title: string;
  covers: Cover[];
}) {
  return (
    <div>
      <div className="flex items-end justify-between">
        <h2 className="font-display text-3xl text-ink">{title}</h2>
        <span className="font-display text-sm text-ink-soft">{kicker}</span>
      </div>
      <div className="mt-6 grid grid-cols-3 gap-4 sm:grid-cols-4 lg:grid-cols-6">
        {covers.map((c, i) => (
          <Reveal key={c.title} delay={(i % 6) * 50}>
            <CoverCard cover={c} />
          </Reveal>
        ))}
      </div>
    </div>
  );
}

const CRUMBS = [
  { name: '首页', path: '/' },
  { name: '漫画书库', path: '/library' },
];

export default function LibraryPage() {
  return (
    <>
      <PageHero
        kicker="LIBRARY"
        title="漫画书库：百万漫画，免费翻个够"
        subtitle="这里是迷妹漫画的内容版图——题材覆盖少女恋爱、校园青春、热血奇幻，从热门连载到冷门佳作，总有一本让你心跳加速。"
        breadcrumbs={CRUMBS}
      />

      {/* category chips */}
      <section className="pb-6">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {CATEGORY_ITEMS.map((cat) => (
                <div
                  key={cat.name}
                  className="flex items-center gap-3 rounded-xl border-[3px] border-ink p-4 comic-panel-sm"
                  style={{ background: cat.color }}
                >
                  <span className="font-display text-xl text-ink">
                    {cat.name}
                  </span>
                  <span className="ml-auto rounded-md border-2 border-ink bg-paper px-2 py-0.5 text-[10px] font-bold">
                    {cat.en}
                  </span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* hot shelf */}
      <section className="py-14">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Shelf kicker="HOT NOW" title="人气热门书架" covers={HOT_SHELF} />
        </div>
      </section>

      {/* ranking */}
      <section className="py-10">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <h2 className="font-display text-3xl text-ink">人气排行榜 TOP 8</h2>
            <p className="mt-2 text-sm text-ink-soft">
              根据迷妹们的阅读、收藏与追更数据综合排名，每日刷新。
            </p>
          </Reveal>
          <Reveal delay={100}>
            <ol className="mt-7 overflow-hidden rounded-2xl border-[3px] border-ink bg-paper comic-panel">
              {RANKING.map((r, i) => (
                <li
                  key={r.rank}
                  className={`flex items-center gap-4 px-5 py-3.5 ${
                    i !== RANKING.length - 1 ? 'border-b-2 border-ink/15' : ''
                  }`}
                >
                  <span
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border-2 border-ink font-display text-lg ${
                      r.rank <= 3 ? 'bg-brand text-ink' : 'bg-paper-deep text-ink'
                    }`}
                  >
                    {r.rank}
                  </span>
                  <div className="min-w-0">
                    <p className="font-display text-lg leading-tight text-ink">
                      {r.title}
                    </p>
                    <p className="text-xs text-ink-soft">{r.meta}</p>
                  </div>
                  <span className="ml-auto shrink-0 font-display text-blush">
                    {r.hot}
                  </span>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>
      </section>

      {/* new shelf */}
      <section className="py-14">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Shelf kicker="FRESH" title="新书上新书架" covers={NEW_SHELF} />
        </div>
      </section>

      {/* note */}
      <section className="pb-4">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <p className="rounded-xl border-2 border-ink/30 bg-paper-deep p-4 text-xs leading-6 text-ink-soft">
              说明：本页封面与作品名为网站展示用途的原创示意。迷妹漫画 App 内实际书库以应用内最新上架内容为准，资源每日更新，欢迎下载后在「发现」与「榜单」中探索更多。
            </p>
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
                书架已满，就等你拆封
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-lg text-ink-soft">
                获取迷妹漫画下载地址，免费安装，百万漫画立刻装进手机。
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
