import { useEffect, useRef } from "react";

const useLockScroll = (isOpen?: boolean) => {
  const scrollPositionRef = useRef<number>(0);

  useEffect(() => {
    if (!isOpen) return;

    const body = document.body;
    const html = document.documentElement;

    scrollPositionRef.current =
      window.pageYOffset || document.documentElement.scrollTop;

    body.style.position = "fixed";
    body.style.top = `-${scrollPositionRef.current}px`;
    body.style.width = "100%";
    body.style.overflow = "hidden";
    html.style.overflow = "hidden";

    return () => {
      const scrollTop = scrollPositionRef.current;

      body.style.position = "";
      body.style.top = "";
      body.style.width = "";
      body.style.overflow = "";
      html.style.overflow = "";

      if (scrollTop) {
        document.documentElement.scrollTop = scrollTop;
        document.body.scrollTop = scrollTop;
      }
    };
  }, [isOpen]);
};

export default useLockScroll;
