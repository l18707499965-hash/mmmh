import { createMetadata } from '@/lib/seo';
import { PageHero } from '@/components/site/PageHero';
import { Reveal } from '@/components/site/Reveal';
import { BRAND } from '@/lib/site';

export const metadata = createMetadata({
  title: '隐私政策_用户个人信息保护说明',
  description:
    '迷妹漫画隐私政策：说明迷妹漫画 App 在提供漫画阅读服务时如何收集、使用、存储与保护用户信息。迷妹漫画重视用户隐私，坚持最小必要原则，不索取无关权限。',
  path: '/privacy',
  keywords: ['迷妹漫画隐私政策', '漫画app隐私', '用户信息保护'],
});

const SECTIONS: { title: string; body: string[] }[] = [
  {
    title: '一、引言',
    body: [
      '迷妹漫画（以下简称“我们”，品牌站点 mimei.app）深知个人信息对你的重要性，并会尽全力保护你的个人信息安全可靠。我们致力于维持你对我们的信任，恪守“最小必要、公开透明、安全保障”原则保护你的个人信息。',
      '本政策适用于你通过迷妹漫画安卓 App 及官网获取我们的产品与服务的情形。请在使用前仔细阅读并充分理解本政策。',
    ],
  },
  {
    title: '二、我们收集的信息',
    body: [
      '为向你提供漫画浏览、搜索、书架收藏、离线缓存等核心服务，我们可能收集下列信息：设备标识与系统版本（用于兼容性适配与崩溃诊断）、应用运行日志与崩溃信息（用于改进稳定性）。',
      '书架收藏、阅读进度与离线缓存内容默认保存在你的设备本地，你可随时删除。我们不会收集与服务无关的通讯录、相册、位置、短信等敏感个人信息。',
    ],
  },
  {
    title: '三、信息的使用',
    body: [
      '我们收集的信息仅用于：提供漫画阅读与追更功能、保障服务运行安全、排查故障并优化产品体验，以及在法律允许范围内履行法定义务。',
      '我们不会将你的个人信息出售、出租或以其他方式提供给无关第三方用于商业营销。',
    ],
  },
  {
    title: '四、信息的存储与保护',
    body: [
      '我们采取符合行业标准的安全措施保护你的信息，防止信息遭到未经授权的访问、披露、使用、修改或丢失。',
      '本地数据存储于你的设备中；如发生个人信息安全事件，我们将依照法律法规要求及时告知并采取补救措施。',
    ],
  },
  {
    title: '五、你的权利',
    body: [
      '你有权访问、更正、删除保存在设备上的书架与缓存数据，可通过卸载应用或在 App「我的-缓存管理」中完成。',
      '如你对本政策或个人信息处理有任何疑问，可通过应用内帮助渠道与我们联系。',
    ],
  },
  {
    title: '六、未成年人保护',
    body: [
      '我们建议未成年人在监护人陪同与指导下使用本服务并阅读本政策。我们不会主动收集未成年人个人敏感信息。',
    ],
  },
  {
    title: '七、政策更新',
    body: [
      '我们可能适时修订本政策，更新后将在应用内或官网予以公示。若你继续使用服务，即表示同意受修订后的政策约束。',
    ],
  },
  {
    title: '八、联系我们',
    body: [
      `如对本《${BRAND}隐私政策》有任何问题、意见或建议，可通过迷妹漫画 App 内「我的-帮助与反馈」与我们取得联系，我们将尽快处理并回复。`,
    ],
  },
];

const CRUMBS = [
  { name: '首页', path: '/' },
  { name: '隐私政策', path: '/privacy' },
];

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        kicker="PRIVACY"
        title="隐私政策"
        subtitle="我们坚持最小必要原则，只收集提供漫画阅读服务所必需的信息，并妥善保护它。"
        breadcrumbs={CRUMBS}
      />

      <section className="pb-10">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <Reveal>
            <div className="space-y-8 rounded-[1.75rem] border-[3px] border-ink bg-paper p-7 comic-panel sm:p-10">
              <p className="text-sm text-ink-soft">
                生效日期：2025 年 · 更新日期：2025 年
              </p>
              {SECTIONS.map((section) => (
                <div key={section.title}>
                  <h2 className="font-display text-2xl text-ink">
                    {section.title}
                  </h2>
                  {section.body.map((p) => (
                    <p
                      key={p.slice(0, 24)}
                      className="mt-3 leading-8 text-ink-soft"
                    >
                      {p}
                    </p>
                  ))}
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
