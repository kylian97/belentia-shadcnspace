import { cn } from "@/lib/utils";

type LogoProps = {
  className?: string;
  showWordmark?: boolean;
};

export function BelentiaLogo({ className, showWordmark = true }: LogoProps) {
  return (
    <div className={cn("flex items-center gap-2.5", className)}>
      <span
        aria-hidden
        className="relative grid place-items-center size-9 rounded-xl bg-gradient-to-br from-primary to-primary/60 shadow-[inset_0_1px_0_oklch(1_0_0/0.25)]"
      >
        <span className="font-display text-[1.35rem] leading-none text-primary-foreground italic">
          B
        </span>
      </span>
      {showWordmark && (
        <span className="text-base font-semibold tracking-tight">
          Belentia
        </span>
      )}
    </div>
  );
}

export default BelentiaLogo;
