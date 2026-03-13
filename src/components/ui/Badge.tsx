import { cn } from "@/lib/cn";

interface Props {
  label: string;
  classy?: string;
}

export function Badge({ label, classy }: Props) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full border border-slate-700/70 bg-slate-900/70 px-3 py-1 text-xs text-slate-300",
        classy
      )}
    >
      {label}
    </span>
  );
}

