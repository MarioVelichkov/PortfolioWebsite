"use client";
import { useState } from "react";

export default function VideoPlaceholder({ label = "Demo video coming soon" }: { label?: string }) {
  const [hover, setHover] = useState(false);
  return (
    <div
      className="relative aspect-video w-full overflow-hidden rounded-xl border border-neutral-800 bg-neutral-900 grid place-items-center"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      aria-label={label}
    >
      <div className="text-center">
        <div className="mx-auto mb-3 h-12 w-12 rounded-full bg-neutral-800 grid place-items-center">
          <span className="text-xl">▶</span>
        </div>
        <p className="text-sm text-neutral-400">{label}</p>
        {hover && <p className="mt-1 text-xs text-neutral-500">Replace with your video when ready</p>}
      </div>
    </div>
  );
}
