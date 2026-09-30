import Link from 'next/link';
import { DownloadButton } from '@/components/site/DownloadButton';
import { NAV_ITEMS } from '@/lib/site';

export const metadata = {
  title: '迷妹漫画_页面未找到_404',
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <section className="mx-auto flex min-h-[70vh] max-w-2xl flex-col items-center justify-center px-5 py-24 text-center sm:px-8">
      <span className="rotate-[-3deg] rounded-2xl border-[3px] border-ink bg-brand px-6 py-2 font-display text-6xl comic-shadow">
        404
      </span>
      <h1 className="mt-8 font-display text-4xl text-ink">
        咦？这一页好像被作者忘在分镜外了
      </h1>
      <p className="mt-4 leading-7 text-ink-soft">
        你访问的页面不存在或已被移动。不如回首页继续追漫，或者直接获取迷妹漫画下载地址。
      </p>

      <div className="mt-9 flex flex-wrap items-center justify-center gap-5">
        <Link href="/" className="btn-download">
          返回迷妹漫画首页
        </Link>
        <DownloadButton />
      </div>

      <ul className="mt-10 flex flex-wrap justify-center gap-2">
        {NAV_ITEMS.filter((n) => n.href !== '/').map((n) => (
          <li key={n.href}>
            <Link
              href={n.href}
              className="rounded-full border-2 border-ink bg-paper-deep px-4 py-1.5 text-sm font-bold hover:bg-brand"
            >
              {n.label}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
