import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

interface Props {
  className?: string;
  children: ReactNode;
}

export function Container({ className, children }: Props) {
  return (
    <div className={cn("container mx-auto max-w-6xl", className)}>{children}</div>
  );
}

