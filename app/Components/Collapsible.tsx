"use client";

import { useEffect, useRef, type ReactNode } from "react";

// Closed on phones, open on wider screens (768px and up)
export default function Collapsible({ className, children }: { className: string; children: ReactNode }) {
  const ref = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 768px)");
    const sync = () => {
      if (ref.current) ref.current.open = desktop.matches;
    };
    sync();
    desktop.addEventListener("change", sync);
    return () => desktop.removeEventListener("change", sync);
  }, []);

  return (
    <details ref={ref} className={className}>
      {children}
    </details>
  );
}