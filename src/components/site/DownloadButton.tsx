import { APK_URL } from '@/lib/site';

interface DownloadButtonProps {
  className?: string;
  size?: 'md' | 'lg';
  dark?: boolean;
  label?: string;
}

export function DownloadButton({
  className = '',
  size = 'md',
  dark = false,
  label = '获取下载地址',
}: DownloadButtonProps) {
  const padding = size === 'lg' ? 'px-10 py-5 text-xl' : '';
  return (
    <a
      href={APK_URL}
      className={`btn-download cta-shine ${dark ? 'on-dark' : ''} ${padding} ${className}`}
      aria-label="获取迷妹漫画 App 安卓版下载地址（APK）"
      data-track="download_apk"
    >
      <svg
        width="22"
        height="22"
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
      >
        <path
          d="M12 3v12m0 0l-4.5-4.5M12 15l4.5-4.5"
          stroke="currentColor"
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M4 17v2a2 2 0 002 2h12a2 2 0 002-2v-2"
          stroke="currentColor"
          strokeWidth="2.6"
          strokeLinecap="round"
        />
      </svg>
      <span>{label}</span>
    </a>
  );
}
