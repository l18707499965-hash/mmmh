# AGENTS.md — 迷妹漫画官网

## 项目概览

「迷妹漫画」（mimei.app）漫画阅读 App 的多页面 SEO 官网。基于 Next.js App Router 构建，全站只有一个转化动作：点击「获取下载地址」下载安卓 APK。

- **Framework**: Next.js 16 (App Router) / React 19 / TypeScript 5 (strict)
- **UI**: shadcn/ui（`src/components/ui/`）+ Tailwind CSS 4
- **设计语言**：漫画杂志风（暖黄 `#FFC52E` + 墨色描边 + 硬投影 + 网点纹理），详见 `DESIGN.md`

## 常用命令（均用 pnpm）

```bash
pnpm install        # 安装依赖
pnpm dev            # 开发（沙箱中由 scripts/dev.sh 启动，端口取 $DEPLOY_RUN_PORT）
pnpm lint --quiet   # ESLint
pnpm ts-check       # tsc 类型检查（见 package.json scripts）
pnpm build          # 生产构建
```

> 验证/测试一律使用 `test_run` 工具，不要手动 curl localhost 或直接跑构建脚本。

## 目录结构与定位

```
├── public/
│   ├── logo.svg / logo-192.png / logo-512.png   # 品牌图标（SVG 为源文件）
│   ├── og-cover.png                             # 1200×630 社交分享封面
│   └── manifest.webmanifest                     # PWA manifest
├── scripts/
│   ├── gen-icons.mjs                            # 由 public/logo.svg 生成全套 PNG/ICO
│   └── og-cover.svg                             # OG 封面 SVG 源文件
└── src/
    ├── app/
    │   ├── layout.tsx        # 根布局：header/footer/百度统计/全局 JSON-LD/metadataBase
    │   ├── page.tsx          # 首页 /
    │   ├── features/page.tsx # 功能特点
    │   ├── library/page.tsx  # 漫画书库（封面墙+榜单）
    │   ├── faq/page.tsx      # 常见问题（FAQPage JSON-LD）
    │   ├── download/page.tsx # 下载安装（步骤+应用信息）
    │   ├── privacy/page.tsx  # 隐私政策
    │   ├── not-found.tsx     # 404
    │   ├── robots.ts         # /robots.txt（含 sitemap 指向）
    │   ├── sitemap.ts        # /sitemap.xml
    │   ├── favicon.ico, favicon-*.png, apple-icon.png, icon-*.png
    │   └── globals.css       # Design tokens / 漫画组件样式 / 动效
    ├── components/
    │   ├── ui/               # shadcn/ui
    │   ├── site/             # Header, Footer, DownloadButton, PhoneMockup,
    │   │                     # PageHero, Reveal, FeatureIcon, FaqAccordion
    │   ├── seo/JsonLd.tsx    # 全部 JSON-LD 结构化数据组件
    │   └── analytics/BaiduTongji.tsx
    └── lib/
        ├── site.ts           # 品牌词/APK 链接/统计 ID/导航/域名（唯一事实源）
        ├── seo.ts            # createMetadata()：品牌词前置标题 + TDK + canonical
        ├── content.ts        # FAQ/功能/分类/评价 共享文案数据
        └── utils.ts
```

## SEO 规范（重要）

1. **标题规则**：品牌词必须在最前，格式 `迷妹漫画_页面名_长尾关键词`。统一通过 `src/lib/seo.ts` 的 `createMetadata()` 生成；layout title template 为 `%s`，禁止再加品牌前缀，否则会重复。
2. **每个页面必须**：独立 description、keywords、canonical（`alternates.canonical`）、面包屑（可视 + BreadcrumbList JSON-LD）。
3. **结构化数据**：Organization / WebSite / SoftwareApplication（含 `downloadUrl`）全局注入；首页与 FAQ 页注入 FAQPage；各子页面注入 BreadcrumbList。
4. **robots / sitemap**：robots.ts 声明百度/必应/谷歌/搜狗/360 蜘蛛并指向 sitemap；sitemap.ts 输出全部 6 个页面，含 priority、changefreq、lastmod、zh-CN hreflang。
5. **素材更新**：改 logo 编辑 `public/logo.svg` 后跑 `node scripts/gen-icons.mjs` 重新生成所有尺寸；OG 封面改 `scripts/og-cover.svg` 后用 sharp 转 PNG。

## 开发约束

- 仅使用 pnpm；TS strict，禁止隐式 any / as any（确需类型收窄用守卫或泛型 ref）。
- 禁止在 JSX 中直接用 `Date.now()` / `Math.random()` 等动态值；客户端交互组件加 `'use client'`。
- 禁止使用 `<head>`，三方资源在 `globals.css` 顶部 `@import` 或用 next/script、next/font。
- 端口与域名一律从 `$DEPLOY_RUN_PORT`、`$COZE_PROJECT_DOMAIN_DEFAULT` 读取，禁止硬编码。
- 除「获取下载地址」CTA（指向 `APK_URL`）外，不新增其他下载/注册/付费按钮。
