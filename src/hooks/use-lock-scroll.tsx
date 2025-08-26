import { useEffect } from "react";

const useLockScroll = (isOpen?: boolean) => {
  useEffect(() => {
    const body = document.body;
    const html = document.documentElement;

    if (isOpen) {
      // Store current scroll position
      const scrollTop =
        window.pageYOffset || document.documentElement.scrollTop;

      // Apply styles to prevent scrolling
      body.style.position = "fixed";
      body.style.top = `-${scrollTop}px`;
      body.style.width = "100%";
      body.style.overflow = "hidden";
      html.style.overflow = "hidden";
    } else {
      // Get stored scroll position
      const scrollTop = Math.abs(parseInt(body.style.top || "0"));

      // Restore original styles
      body.style.position = "";
      body.style.top = "";
      body.style.width = "";
      body.style.overflow = "";
      html.style.overflow = "";

      // Restore scroll position
      window.scrollTo(0, scrollTop);
    }

    return () => {
      // Cleanup on unmount
      body.style.position = "";
      body.style.top = "";
      body.style.width = "";
      body.style.overflow = "";
      html.style.overflow = "";
    };
  }, [isOpen]);
};

export default useLockScroll;
