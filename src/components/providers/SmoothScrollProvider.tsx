import type { ReactNode } from "react";
import { useLenisSmoothScroll } from "@/hooks/useLenisSmoothScroll";

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  useLenisSmoothScroll();
  return <>{children}</>;
}

