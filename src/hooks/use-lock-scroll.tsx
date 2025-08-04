import { useEffect } from "react";

const useLockScroll = (isOpen: boolean) => {
  useEffect(() => {
    const html = document.querySelector("html");
    if (isOpen) {
      html?.classList.add("h-screen", "overflow-hidden");
    } else {
      html?.classList.remove("h-screen", "overflow-hidden");
    }

    return () => {
      html?.classList.remove("h-screen", "overflow-hidden");
    };
  }, [isOpen]);
};

export default useLockScroll;
