import { useEffect, useState } from "react";

import { cn } from "@/lib/utils";

interface SvgIconProps {
  url: string;
  alt?: string;
  color?: string;
  className?: string;
  width?: string;
  height?: string;
}

const SvgIcon = ({
  url,
  alt = "icon",
  color,
  className,
  width = "24",
  height = "24",
}: SvgIconProps) => {
  const [rawSvg, setRawSvg] = useState<string>("");
  const [processedSvg, setProcessedSvg] = useState<string>("");
  // Fetch SVG when url changes
  useEffect(() => {
    const fetchSvg = async () => {
      try {
        const res = await fetch(url, { cache: "no-store" });
        const text = await res.text();
        setRawSvg(text);
      } catch {
        setRawSvg("");
      }
    };

    if (url) fetchSvg();
  }, [url]);

  // handle color, width, height, when rawSvg or props changes
  useEffect(() => {
    if (!rawSvg) {
      setProcessedSvg("");
      return;
    }

    const parser = new DOMParser();
    const doc = parser.parseFromString(rawSvg, "image/svg+xml");
    const svgEl = doc.querySelector("svg");

    if (svgEl) {
      svgEl.querySelectorAll("path").forEach((p) => {
        const fill = p.getAttribute("fill");
        if (color) {
          p.setAttribute("fill", color);
          return;
        }

        if (fill) {
          const normalizedFill = fill.toLowerCase();

          // Keep transparent/none fills intact
          if (normalizedFill === "#ffffff00" || normalizedFill === "none") {
            p.setAttribute("fill", fill);
            return;
          }
        }

        // Default: apply currentColor for other cases
        p.setAttribute("fill", "currentColor");
      });

      // set width/height
      svgEl.setAttribute("width", width);
      svgEl.setAttribute("height", height);

      setProcessedSvg(svgEl.outerHTML);
    }
  }, [rawSvg, color, width, height]);

  return (
    <div
      className={cn("flex items-center justify-center", className)}
      style={{ width, height }}
      aria-label={alt}
    >
      {processedSvg ? (
        <div dangerouslySetInnerHTML={{ __html: processedSvg }} />
      ) : (
        <span className="text-xs text-gray-400">{alt}</span>
      )}
    </div>
  );
};

export default SvgIcon;
