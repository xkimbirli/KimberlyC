"use client";

import FolderFloat from "./FolderFloat";

export default function ProjectsFolderFloat({ names }: { names: string[] }) {
  return (
    <div className="flex justify-center pt-72">
      <FolderFloat
        items={names.map((name, i) => ({ label: name, value: String(i) }))}
        label="My projects"
        sublabel={`${names.length} projects`}
        onSelect={(value) =>
          document
            .getElementById(`project-${value}`)
            ?.scrollIntoView({ behavior: "smooth", block: "start" })
        }
        width={240}
        height={176}
        spread={150}
        folderColor="#3a3837"
        frontColor="#1f1e1e"
        paperColor="#d8d2d0"
        itemColor="#d8d2d0"
        itemTextColor="#121212"
        labelColor="#d8d2d0"
      />
    </div>
  );
}