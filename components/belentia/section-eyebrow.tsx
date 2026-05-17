import { cn } from "@/lib/utils";

type SectionEyebrowProps = {
  label: string;
  className?: string;
};

export function SectionEyebrow({ label, className }: SectionEyebrowProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-medium tracking-wide uppercase",
        "bg-primary/10 text-primary ring-1 ring-inset ring-primary/20",
        className,
      )}
    >
      <span className="size-1.5 rounded-full bg-primary animate-pulse" />
      {label}
    </span>
  );
}
