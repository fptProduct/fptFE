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
  const [svgContent, setSvgContent] = useState<string>("");

  useEffect(() => {
    const fetchAndProcessSvg = async () => {
      try {
        const res = await fetch(url);
        const text = await res.text();
        const parser = new DOMParser();
        const doc = parser.parseFromString(text, "image/svg+xml");
        const svgEl = doc.querySelector("svg");

        if (svgEl) {
          // Change fill for each path
          svgEl.querySelectorAll("path").forEach((p) => {
            if (color) {
              p.setAttribute("fill", color);
            } else {
              p.setAttribute("fill", "currentColor");
            }
          });

          // set width/height
          svgEl.setAttribute("width", width);
          svgEl.setAttribute("height", height);

          setSvgContent(svgEl.outerHTML);
        } else {
          setSvgContent("");
        }
      } catch (err) {
        console.error("Error fetching SVG:", err);
        setSvgContent("");
      }
    };

    fetchAndProcessSvg();
  }, [url, color, width, height]);

  return (
    <div
      className={cn("flex items-center justify-center", className)}
      style={{ width, height }}
      aria-label={alt}
    >
      {svgContent ? (
        <div dangerouslySetInnerHTML={{ __html: svgContent }} />
      ) : (
        <span className="text-xs text-gray-400">{alt}</span>
      )}
    </div>
  );
};

export default SvgIcon;
