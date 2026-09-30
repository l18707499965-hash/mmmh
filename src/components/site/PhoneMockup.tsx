import Image from 'next/image';

const COVERS: { bg: string; title: string; sub: string }[] = [
  { bg: '#FFD3DE', title: '樱恋', sub: '少女 · 连载中' },
  { bg: '#CDEAFE', title: '夏日', sub: '校园 · 完结' },
  { bg: '#D9F5E5', title: '星轨', sub: '奇幻 · 更新' },
  { bg: '#FFE8BE', title: '心动', sub: '恋爱 · 连载中' },
  { bg: '#EAD9FF', title: '月读', sub: '治愈 · 完结' },
  { bg: '#FFE0C2', title: '放学后', sub: '日常 · 更新' },
];

export function PhoneMockup() {
  return (
    <div className="relative mx-auto w-[280px] sm:w-[320px]">
      {/* sticker decorations */}
      <svg
        className="absolute -left-10 -top-8 h-14 w-14 animate-wiggle"
        viewBox="0 0 48 48"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M24 4l4.2 13.8L42 22l-13.8 4.2L24 40l-4.2-13.8L6 22l13.8-4.2L24 4z"
          fill="#FF6B8A"
          stroke="#1f1a17"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
      </svg>
      <svg
        className="absolute -right-8 bottom-24 h-12 w-12"
        viewBox="0 0 48 48"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M24 6l3.6 11.4L39 21l-11.4 3.6L24 36l-3.6-11.4L9 21l11.4-3.6L24 6z"
          fill="#58C9A8"
          stroke="#1f1a17"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
      </svg>

      <div className="rounded-[2.6rem] border-[4px] border-ink bg-ink p-2.5 shadow-[12px_12px_0_#1f1a17]">
        <div className="overflow-hidden rounded-[2rem] bg-paper">
          {/* app top bar */}
          <div className="flex items-center gap-2 bg-brand px-4 py-3">
            <Image
              src="/logo.svg"
              alt=""
              width={28}
              height={28}
              className="h-7 w-7 rounded-md border-2 border-ink"
            />
            <span className="font-display text-lg text-ink">迷妹漫画</span>
            <span className="ml-auto rounded-full border-2 border-ink bg-paper px-2 py-0.5 text-[10px] font-bold">
              v 最新版
            </span>
          </div>

          {/* banner */}
          <div className="mx-3 mt-3 flex items-center gap-2 rounded-xl border-2 border-ink bg-blush-soft px-3 py-2">
            <span className="rounded-md border-2 border-ink bg-brand px-1.5 py-0.5 text-[10px] font-bold">
              今日
            </span>
            <span className="text-[11px] font-bold text-ink">
              追更清单已更新 · 128 部新番
            </span>
          </div>

          {/* grid of covers */}
          <div className="grid grid-cols-3 gap-2 p-3">
            {COVERS.map((c) => (
              <div key={c.title}>
                <div
                  className="flex aspect-[3/4] items-end rounded-lg border-2 border-ink p-1.5"
                  style={{ background: c.bg }}
                >
                  <span className="font-display text-sm leading-tight text-ink">
                    {c.title}
                  </span>
                </div>
                <p className="mt-1 text-[9px] leading-tight text-ink-soft">
                  {c.sub}
                </p>
              </div>
            ))}
          </div>

          {/* reader strip */}
          <div className="mx-3 mb-3 rounded-xl border-2 border-ink bg-white p-2">
            <div className="flex items-center gap-2">
              <span className="font-display text-xs">沉浸式阅读器</span>
              <span className="ml-auto text-[9px] text-ink-soft">
                条漫 / 翻页
              </span>
            </div>
            <div className="mt-1.5 space-y-1">
              <div className="h-1.5 w-full rounded-full bg-paper-deep" />
              <div className="h-1.5 w-4/5 rounded-full bg-paper-deep" />
              <div className="h-1.5 w-2/3 rounded-full bg-paper-deep" />
            </div>
          </div>

          {/* bottom tab */}
          <div className="flex items-center justify-around border-t-2 border-ink bg-paper-deep px-2 py-2">
            {['书架', '发现', '排行', '我的'].map((t, i) => (
              <span
                key={t}
                className={`rounded-lg px-2 py-1 text-[10px] font-bold ${
                  i === 1 ? 'bg-brand text-ink' : 'text-ink-soft'
                }`}
              >
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
