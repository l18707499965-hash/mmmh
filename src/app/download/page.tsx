import { createMetadata } from '@/lib/seo';
import { PageHero } from '@/components/site/PageHero';
import { Reveal } from '@/components/site/Reveal';
import { DownloadButton } from '@/components/site/DownloadButton';
import { APK_URL, BRAND } from '@/lib/site';

export const metadata = createMetadata({
  title: '下载安装_安卓版APK官方免费下载',
  description:
    '迷妹漫画安卓版官方下载页：点击获取迷妹漫画 APK 最新版免费下载地址，安全直链、安装包小巧，支持安卓 7.0 以上手机平板。附详细下载安装图文步骤，免费漫画 App 一键安装。',
  path: '/download',
  keywords: [
    '迷妹漫画下载',
    '迷妹漫画apk',
    '迷妹漫画安卓版下载',
    '迷妹漫画官方下载',
    '漫画app下载',
    '免费漫画软件下载',
  ],
});

const STEPS: { title: string; desc: string }[] = [
  {
    title: '点击按钮获取下载地址',
    desc: '点击本页「获取下载地址」按钮，浏览器会开始下载迷妹漫画官方 APK 安装包，请等待下载完成。',
  },
  {
    title: '打开 APK 开始安装',
    desc: '下拉通知栏点击下载完成的 APK，或在「文件管理-下载」目录中找到它，点击后按系统提示进行安装。',
  },
  {
    title: '允许安装未知来源应用',
    desc: '若提示「出于安全考虑，禁止安装」，请进入系统设置，允许当前浏览器/文件管理器「安装未知应用」后返回继续。',
  },
  {
    title: '打开 App 免费追漫',
    desc: '安装完成后打开迷妹漫画，在书库挑选喜欢的漫画加入书架，即刻开始免费追更之旅。',
  },
];

const SPECS: [string, string][] = [
  ['应用名称', '迷妹漫画'],
  ['英文名称', 'mimei.app'],
  ['应用类型', '漫画阅读 / 娱乐'],
  ['支持系统', 'Android 7.0 及以上'],
  ['应用语言', '简体中文'],
  ['收费模式', '完全免费'],
  ['安装包格式', 'APK'],
  ['更新方式', '应用内提示更新'],
];

const CRUMBS = [
  { name: '首页', path: '/' },
  { name: '下载安装', path: '/download' },
];

export default function DownloadPage() {
  return (
    <>
      <PageHero
        kicker="DOWNLOAD"
        title="下载安装：一键获取迷妹漫画安卓版"
        subtitle="官方 APK 直链、体积小巧、安装简单。安卓 7.0 及以上手机和平板均可免费安装使用。"
        breadcrumbs={CRUMBS}
      />

      {/* main download card */}
      <section className="pb-6">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid gap-8 md:grid-cols-[1.1fr_0.9fr]">
            <Reveal>
              <div className="relative flex h-full flex-col items-center justify-center overflow-hidden rounded-[1.75rem] border-[3px] border-ink bg-brand p-10 text-center shadow-[8px_8px_0_#1f1a17]">
                <div className="absolute inset-0 bg-dots-light" aria-hidden="true" />
                <div className="relative flex flex-col items-center">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/logo.svg"
                    alt={`${BRAND} 图标`}
                    width="104"
                    height="104"
                    className="h-[104px] w-[104px] rounded-3xl border-[3px] border-ink"
                  />
                  <h2 className="mt-5 font-display text-3xl text-ink">
                    迷妹漫画 最新安卓版
                  </h2>
                  <p className="mt-2 text-sm text-ink-soft">
                    免费 · 无会员 · 无弹窗广告
                  </p>
                  <div className="mt-7">
                    <DownloadButton size="lg" label="获取下载地址" />
                  </div>
                  <p className="mt-4 break-all text-[11px] text-ink-soft">
                    直链地址：
                    <br />
                    {APK_URL}
                  </p>
                </div>
              </div>
            </Reveal>

            <Reveal delay={120}>
              <div className="h-full rounded-[1.75rem] border-[3px] border-ink bg-paper p-7 comic-panel">
                <h2 className="font-display text-2xl text-ink">应用信息</h2>
                <dl className="mt-5">
                  {SPECS.map(([k, v], i) => (
                    <div
                      key={k}
                      className={`flex items-center justify-between gap-4 py-3 ${
                        i !== SPECS.length - 1
                          ? 'border-b-2 border-dashed border-ink/20'
                          : ''
                      }`}
                    >
                      <dt className="text-sm text-ink-soft">{k}</dt>
                      <dd className="text-right text-sm font-bold text-ink">
                        {v}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* install steps */}
      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <h2 className="text-center font-display text-4xl text-ink">
              四步完成安装
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {STEPS.map((step, i) => (
              <Reveal key={step.title} delay={i * 80}>
                <div className="relative h-full rounded-2xl border-[3px] border-ink bg-paper p-6 comic-panel-sm">
                  <span className="absolute -top-4 left-5 flex h-9 w-9 items-center justify-center rounded-xl border-[3px] border-ink bg-brand font-display text-lg text-ink">
                    {i + 1}
                  </span>
                  <h3 className="mt-3 font-display text-xl leading-snug text-ink">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-6 text-ink-soft">
                    {step.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* tips */}
      <section className="pb-8">
        <div className="mx-auto max-w-4xl px-5 sm:px-8">
          <Reveal>
            <div className="rounded-2xl border-[3px] border-ink bg-blush-soft p-6 comic-panel-sm">
              <h2 className="font-display text-2xl text-ink">下载小贴士</h2>
              <ul className="mt-4 space-y-2.5 text-sm leading-7 text-ink-soft">
                <li>
                  · 请通过本官网提供的官方直链下载，避免在不明网站下载到被篡改的安装包。
                </li>
                <li>· 安装时如谷歌 Play 保护机制弹出提示，选择「仍要安装」即可。</li>
                <li>· 下载失败可更换浏览器或切换网络后重试；安装包支持断点重新下载。</li>
                <li>· 应用完全免费，任何要求付费解锁的均非官方版本，请勿相信。</li>
              </ul>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
