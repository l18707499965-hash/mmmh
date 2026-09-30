import type { FaqItem } from '@/components/seo/JsonLd';

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: '迷妹漫画 App 是免费的吗？',
    answer:
      '是的，迷妹漫画是一款免费漫画阅读 App，所有在线阅读、追更提醒、离线缓存等核心功能均可免费使用，不收取会员费，也没有隐藏付费章节。',
  },
  {
    question: '迷妹漫画支持哪些手机系统？',
    answer:
      '迷妹漫画目前提供安卓（Android）版本，支持安卓 7.0 及以上系统的手机与平板。在本站点击「获取下载地址」即可下载官方 APK 安装包，安装后即可使用。',
  },
  {
    question: '如何下载和安装迷妹漫画 APK？',
    answer:
      '在官网点击「获取下载地址」按钮下载 APK 文件；下载完成后点击文件按提示安装。如系统提示「未知来源」，请在系统设置中允许当前浏览器或文件管理器安装应用，安装完成后即可打开。',
  },
  {
    question: '迷妹漫画里的漫画多久更新一次？',
    answer:
      '迷妹漫画书库每日更新，热门连载漫画会在第一时间同步最新章节，并通过追更提醒通知你，再也不怕错过更新。',
  },
  {
    question: '看漫画时可以离线下载吗？',
    answer:
      '可以。迷妹漫画支持章节离线缓存，在 Wi-Fi 环境下提前下载好章节，通勤、地铁、出差等没有网络的场景也能流畅看漫画。',
  },
  {
    question: '迷妹漫画有没有广告弹窗？',
    answer:
      '迷妹漫画注重阅读体验，阅读器内无强制弹窗广告、无悬浮广告干扰，让你沉浸在漫画世界中安心追更。',
  },
  {
    question: '迷妹漫画占手机空间大吗？',
    answer:
      '迷妹漫画安装包体积小巧，运行流畅，对中低端安卓机型也做了适配；离线缓存的章节可随时在「我的-缓存管理」中一键清理。',
  },
  {
    question: '忘记收藏、换手机后阅读记录还在吗？',
    answer:
      '书架收藏与阅读进度保存在本地，卸载或更换手机前可通过 App 内的书架备份功能处理；日常使用建议及时收藏喜欢的作品。',
  },
];

export interface FeatureItem {
  icon: 'book' | 'update' | 'download' | 'reader' | 'safe' | 'search';
  title: string;
  desc: string;
}

export const FEATURE_ITEMS: FeatureItem[] = [
  {
    icon: 'book',
    title: '海量漫画书库',
    desc: '少女、恋爱、校园、热血、奇幻、治愈、日漫、韩漫……分类齐全，数十万章节随心看，想看的这里都有。',
  },
  {
    icon: 'update',
    title: '每日实时更新',
    desc: '热门连载追更快人一步，更新自动提醒，新番、完结榜、人气榜每日刷新，再也不担心断更。',
  },
  {
    icon: 'download',
    title: '离线缓存下载',
    desc: '支持整本、整章离线下载，无网络也能看，通勤地铁、出差旅行随时随地翻个痛快。',
  },
  {
    icon: 'reader',
    title: '沉浸式阅读器',
    desc: '条漫上下滑、翻页左右切，亮度、夜间模式、画质自由调节，无弹窗广告干扰，越看越上头。',
  },
  {
    icon: 'search',
    title: '精准搜索与榜单',
    desc: '支持书名、作者、关键词搜索；人气榜、新作榜、完结榜帮你告别书荒，好漫画不用找。',
  },
  {
    icon: 'safe',
    title: '小巧安全流畅',
    desc: 'APK 体积小、耗电低，适配中低端机型；官方直链下载，安装放心，阅读更安心。',
  },
];

export interface CategoryItem {
  name: string;
  en: string;
  desc: string;
  color: string;
}

export const CATEGORY_ITEMS: CategoryItem[] = [
  {
    name: '少女恋爱',
    en: 'Romance',
    desc: '甜甜的恋爱、心跳的相遇，迷妹必看的心动故事。',
    color: '#FFD3DE',
  },
  {
    name: '校园青春',
    en: 'School',
    desc: '教室、社团、放学后，重温最美好的青春时光。',
    color: '#CDEAFE',
  },
  {
    name: '热血战斗',
    en: 'Action',
    desc: '燃到起鸡皮疙瘩的冒险与战斗，热血永不完结。',
    color: '#FFE0C2',
  },
  {
    name: '奇幻冒险',
    en: 'Fantasy',
    desc: '异世界、魔法与传说，打开通往幻想世界的大门。',
    color: '#EAD9FF',
  },
  {
    name: '治愈日常',
    en: 'Healing',
    desc: '温暖松弛的小日常，睡前看一集治愈一整天。',
    color: '#D9F5E5',
  },
  {
    name: '悬疑剧情',
    en: 'Mystery',
    desc: '反转不断、扣人心弦，一口气追到停不下来。',
    color: '#FFE8BE',
  },
];

export interface Testimonial {
  name: string;
  tag: string;
  text: string;
  color: string;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    name: '小团子',
    tag: '追更 3 年',
    text: '界面可爱、分类清楚，我爱的少女漫基本都能搜到，更新提醒超及时，已经安利给整个宿舍！',
    color: '#FFD3DE',
  },
  {
    name: '阿月',
    tag: '通勤党',
    text: '地铁上全靠离线缓存续命，下载整本很快，阅读器没有广告，条漫滑动也很丝滑。',
    color: '#CDEAFE',
  },
  {
    name: 'momo',
    tag: '漫画重度迷妹',
    text: '榜单很懂我，再也没书荒过。安装包小小的，旧手机跑起来也完全不卡。',
    color: '#D9F5E5',
  },
];
