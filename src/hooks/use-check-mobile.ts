import { useEffect, useState } from "react";

export function useCheckMobile() {
  const [isMobile, setIsMobile] = useState<boolean>(false);

  useEffect(() => {
    const checkMobile = () => {
      const ua = navigator.userAgent;

      // Standard mobile UA detection
      const mobileRegex =
        /Android|webOS|iPhone|iPod|BlackBerry|IEMobile|Opera Mini/i;
      const isMobileUA = mobileRegex.test(ua);

      // Special check for iPad (including iPadOS 13+ that reports as Macintosh)
      const isIPad =
        /iPad/i.test(ua) ||
        (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);

      setIsMobile(isMobileUA || isIPad);
    };

    checkMobile();
  }, []);

  return isMobile;
}
