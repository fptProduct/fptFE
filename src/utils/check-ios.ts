export function isMobileOrTabletSafari(options = {}) {
  try {
    const { includeInApp = false } = options as any;

    const ua = navigator.userAgent || "";
    const vendor = navigator.vendor || "";
    const platform = navigator.platform || "";
    const maxTouch = navigator.maxTouchPoints || 0;

    const isIPhoneOrIPod = /\b(iPhone|iPod)\b/i.test(ua);
    const isIPadUA = /\biPad\b/i.test(ua);
    const isIPadDesktopMode = platform === "MacIntel" && maxTouch > 1; // iPadOS 13+ "Request Desktop Website"
    const isIOSDevice = isIPhoneOrIPod || isIPadUA || isIPadDesktopMode;

    const isMacDesktop = /Macintosh/i.test(ua) && maxTouch < 2;

    const hasSafariToken = /Safari\/\d+/i.test(ua);
    const hasVersionToken = /Version\/\d+/i.test(ua);

    const otherBrowserOrAppRe =
      /(CriOS|EdgiOS|FxiOS|OPiOS|OPT|OPRGX|YaBrowser|UCBrowser|AlohaBrowser|DuckDuckGo|Brave|Vivaldi|Puffin|Mercury|QQBrowser|Baidu|MiuiBrowser|QHBrowser|Quark|SamsungBrowser|GSA|Gmail|FBAN|FBAV|FB_IAB|Instagram|Line\/|MicroMessenger|WeChat|KAKAOTALK|Twitter|Pinterest|LinkedInApp|Snapchat|TikTok|Zalo|OPR)/i;

    const isKnownInAppWebView =
      /(FBAN|FBAV|FB_IAB|Instagram|Line\/|MicroMessenger|WeChat|GSA|Gmail|Twitter|Pinterest|LinkedInApp|Snapchat|TikTok|Zalo)/i.test(
        ua,
      );

    const safariFeatureHint = "standalone" in navigator; // true/false

    const isAppleVendor = /Apple/i.test(vendor);

    const looksLikeSafari =
      hasSafariToken && hasVersionToken && !otherBrowserOrAppRe.test(ua);
    let isSafari = looksLikeSafari && (safariFeatureHint || isAppleVendor);

    if (!includeInApp && isKnownInAppWebView) {
      isSafari = false;
    }

    return Boolean(isIOSDevice && !isMacDesktop && isSafari);
  } catch {
    return false;
  }
}
