import Script from 'next/script';
import { BAIDU_TONGJI_ID } from '@/lib/site';

export function BaiduTongji() {
  return (
    <Script id="baidu-tongji" strategy="afterInteractive">
      {`
        var _hmt = _hmt || [];
        (function() {
          var hm = document.createElement("script");
          hm.src = "https://hm.baidu.com/hm.js?${BAIDU_TONGJI_ID}";
          hm.async = 1;
          var s = document.getElementsByTagName("script")[0];
          s.parentNode.insertBefore(hm, s);
        })();
      `}
    </Script>
  );
}
