"use client";

import type { ComponentType, ReactNode } from "react";
import LogoLoopJsx from "@/components/LogoLoop";

type LogoLoopProps = {
  logos: { title: string; node: ReactNode }[];
  speed?: number;
  direction?: "left" | "right";
  logoHeight?: number;
  gap?: number;
  hoverSpeed?: number;
  fadeOut?: boolean;
  fadeOutColor?: string;
  ariaLabel?: string;
};

// LogoLoop is a .jsx file, so we tell TypeScript which props it accepts
const LogoLoop = LogoLoopJsx as unknown as ComponentType<LogoLoopProps>;

export default function ToolLoop({
  tools,
  direction = "left",
}: {
  tools: string[];
  direction?: "left" | "right";
}) {
  // Turn each tool name into a circle with its first two letters and a label
  const logos = tools.map((tool) => ({
    title: tool,
    node: (
      <span className="flex w-24 flex-col items-center gap-3">
        <span
          aria-hidden
          className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#d8d3ce] bg-[#1c1b1a] text-xl font-extrabold text-[#d8d3ce]"
        >
          {tool.slice(0, 2)}
        </span>
        <span className="text-sm font-semibold text-[#d8d3ce]">{tool}</span>
      </span>
    ),
  }));

  return (
    <LogoLoop
      logos={logos}
      speed={60}
      direction={direction}
      logoHeight={96}
      gap={24}
      hoverSpeed={0}
      fadeOut
      fadeOutColor="#121212"
      ariaLabel="Tools I use"
    />
  );
}