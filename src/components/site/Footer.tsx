import Link from 'next/link';
import Image from 'next/image';
import { BRAND, COPYRIGHT_NAME, NAV_ITEMS, SLOGAN } from '@/lib/site';

export function Footer() {
  const year = 2025;
  return (
    <footer className="mt-24 border-t-[3px] border-ink bg-paper-deep">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-3">
            <Image
              src="/logo.svg"
              alt={`${BRAND} logo`}
              width={48}
              height={48}
              className="h-12 w-12 rounded-xl border-2 border-ink"
            />
            <div>
              <p className="font-display text-2xl text-ink">{BRAND}</p>
              <p className="text-sm text-ink-soft">{SLOGAN}</p>
            </div>
          </div>
          <p className="mt-5 max-w-sm text-sm leading-7 text-ink-soft">
            迷妹漫画（mimei.app）是一款免费的安卓漫画阅读应用，汇聚少女漫画、恋爱漫画、校园漫画、热血漫画等海量正版化整理资源，支持在线看与离线下载，是二次元迷妹追更的随身漫画书屋。
          </p>
        </div>

        <nav aria-label="页脚导航">
          <p className="font-display text-lg text-ink">网站导航</p>
          <ul className="mt-4 space-y-2.5">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="text-sm text-ink-soft underline-offset-4 hover:text-ink hover:underline"
                >
                  {item.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/privacy"
                className="text-sm text-ink-soft underline-offset-4 hover:text-ink hover:underline"
              >
                隐私政策
              </Link>
            </li>
          </ul>
        </nav>

        <div>
          <p className="font-display text-lg text-ink">关于应用</p>
          <ul className="mt-4 space-y-2.5 text-sm text-ink-soft">
            <li>应用类型：安卓漫画阅读 App</li>
            <li>应用语言：简体中文</li>
            <li>收费模式：免费使用</li>
            <li>品牌官网：mimei.app</li>
            <li>品牌词：迷妹漫画</li>
          </ul>
        </div>
      </div>

      <div className="border-t-[3px] border-ink/20">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-5 py-5 text-xs text-ink-soft sm:flex-row sm:px-8">
          <p>
            © {year} {COPYRIGHT_NAME} 版权所有
          </p>
          <p>迷妹漫画官网 · 免费漫画 App 下载 · 安卓 APK 直链</p>
        </div>
      </div>
    </footer>
  );
}
