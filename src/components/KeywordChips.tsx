"use client";

import * as React from "react";

/** Generate consistent hue based on text hash */
function hueFromString(s: string) {
  let hash = 0;
  for (let i = 0; i < s.length; i++)
    hash = s.charCodeAt(i) + ((hash << 5) - hash);
  return Math.abs(hash) % 360;
}

/** Determine foreground color contrast for readability */
function getContrastColor(h: number) {
  const lightness = (Math.sin((h + 50) * 0.1) + 1) * 50; // pseudo-random variation
  return lightness > 55 ? "#1a1a1a" : "#f9fafb";
}

function palette(text: string) {
  const h = hueFromString(text.toLowerCase());
  const s = 75 + (h % 15); // slightly randomize saturation
  const l = 82 - (h % 10); // vary lightness a bit
  const bg = `hsl(${h}, ${s}%, ${l}%)`;
  const hover = `hsl(${h}, ${s}%, ${l - 8}%)`;
  const border = `hsl(${h}, ${s}%, ${l - 15}%)`;
  const textColor = getContrastColor(h);
  return { bg, hover, border, textColor };
}

type Props = {
  items: string[];
  toastMs?: number;
  toastText?: string;
};

export function KeywordChips({
  items,
  toastMs = 1600,
  toastText = "Copied to clipboard!",
}: Props) {
  const [toast, setToast] = React.useState<string | null>(null);
  const timerRef = React.useRef<number | null>(null);

  const showToast = (msg: string) => {
    setToast(msg);
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => setToast(null), toastMs);
  };

  React.useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const handleClick = (kw: string) => {
    navigator.clipboard
      ?.writeText(kw)
      .then(() => showToast(`Copied “${kw}”`))
      .catch(() => showToast("Copy failed"));
  };

  return (
    <>
      <div className="flex flex-wrap gap-2" aria-label="Keyword list">
        {items.map((kw) => {
          const { bg, hover, border, textColor } = palette(kw);
          return (
            <button
              key={kw}
              onClick={() => handleClick(kw)}
              className="keyword-chip inline-flex items-center rounded-full border px-3 py-1 text-sm font-medium transition-all duration-200 shadow-sm"
              style={{
                backgroundColor: bg,
                borderColor: border,
                color: textColor,
              }}
              title={`Click to copy "${kw}"`}
            >
              {kw}
            </button>
          );
        })}
      </div>

      {/* Toast */}
      {toast && (
        <div
          className="fixed left-1/2 top-6 z-50 -translate-x-1/2 transform rounded-full bg-slate-900/90 px-4 py-2 text-sm text-white shadow-lg backdrop-blur transition-all"
          style={{ animation: "fadeInOut 1.6s ease forwards" }}
        >
          {toast}
        </div>
      )}

      <style jsx>{`
        .keyword-chip:hover {
          transform: translateY(-1px);
          filter: brightness(1.1);
        }
        @keyframes fadeInOut {
          0% {
            opacity: 0;
            transform: translateY(-10px) translateX(-50%);
          }
          15% {
            opacity: 1;
            transform: translateY(0) translateX(-50%);
          }
          85% {
            opacity: 1;
          }
          100% {
            opacity: 0;
            transform: translateY(-8px) translateX(-50%);
          }
        }
      `}</style>
    </>
  );
}
