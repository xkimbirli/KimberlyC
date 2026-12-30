"use client";

import dynamic from "next/dynamic";
import type { ComponentType, ReactNode } from "react";

// Folder is plain JavaScript, so we describe the props we use for TypeScript
type FolderProps = {
  items: { title: ReactNode }[];
  label?: string;
  color?: string;
  theme?: "light" | "dark";
  layout?: "spread" | "stack" | "row";
  size?: number;
  draggable?: boolean;
  zoomOnClick?: boolean;
  onItemClick?: (item: unknown, index: number) => void;
};

// ssr: false draws the folder only in the browser, so server and client can't differ.
// Change the path if the CLI saved Folder.jsx somewhere else.
const Folder = dynamic(() => import("@/components/Folder"), {
  ssr: false,
  loading: () => <div className="h-48" />,
}) as unknown as ComponentType<FolderProps>;

type Project = {
  shortName: string;
};

export default function ProjectFolder({ projects }: { projects: Project[] }) {
  return (
    <>
      {/* The top padding leaves room for the papers when the folder opens */}
      <div className="flex justify-center pb-6 pt-40">
        <Folder
          items={projects.map((p, i) => ({
            title: (
              <span className="block leading-tight">
                <span className="block">{p.shortName}</span>
                <span className="block text-xs opacity-60">{String(i + 1).padStart(2, "0")}</span>
              </span>
            ),
          }))}
          label="My work"
          color="#2a2a2a"
          theme="light"
          layout="stack"
          size={1.2}
          draggable={false}
          zoomOnClick={false}
          onItemClick={(_, index) =>
            document
              .getElementById(`project-${index}`)
              ?.scrollIntoView({ behavior: "smooth", block: "center" })
          }
        />
      </div>
      <p className="text-center text-sm">Open the folder, then pick a paper.</p>
    </>
  );
}