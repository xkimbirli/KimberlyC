"use client";

import dynamic from "next/dynamic";
import type { ComponentType, CSSProperties, ReactNode } from "react";

type PixelProps = {
  firstContent: ReactNode;
  secondContent: ReactNode;
  gridSize?: number;
  pixelColor?: string;
  animationStepDuration?: number;
  aspectRatio?: string;
  style?: CSSProperties;
};

// The component reads `window`, so load it in the browser only.
const PixelTransition = dynamic(
  () =>
    import("@/components/PixelTransition").then(
      (m) => m.default as unknown as ComponentType<PixelProps>
    ),
  { ssr: false }
);

// 1 = solid square, 2 = see-through square, 0 = empty (6 columns x 6 rows)
const squares = "120010201000120200210001102020210102".split("").map(Number);
const shades = ["", "bg-[#121212]", "bg-[#121212]/45"];

export default function WorkPhoto({ src, alt }: { src: string; alt: string }) {
  const photo = <img src={src} alt={alt} className="h-full w-full object-cover" />;

  return (
    <PixelTransition
      // shown first: photo with the squares
      firstContent={
        <div className="relative h-full w-full">
          {photo}
          <div aria-hidden className="absolute inset-0 grid grid-cols-6 grid-rows-6">
            {squares.map((shade, i) => (
              <span key={i} className={`border border-[#d8d3ce]/15 ${shades[shade]}`} />
            ))}
          </div>
        </div>
      }
      // shown on hover or tap: clean photo
      secondContent={photo}
      gridSize={6}
      pixelColor="#121212"
      animationStepDuration={0.4}
      aspectRatio="0"
      // override the default 300px card so it fills the column
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        maxWidth: "none",
        border: "none",
        borderRadius: 0,
        background: "transparent",
      }}
    />
  );
}