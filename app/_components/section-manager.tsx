"use client";

import { ReactNode } from "react";

interface SectionManagerProps {
  children: ReactNode;
}

export default function SectionManager({ children }: SectionManagerProps) {
  return (
    <main className="relative w-full overflow-x-clip bg-[#0a0a0a]">{children}</main>
  );
}
