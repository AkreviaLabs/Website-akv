import { cn } from "@/lib/utils";

export function SectionLabel({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <p className={cn("text-[12px] font-semibold uppercase tracking-[.08em] text-accent-text", className)}>
      {children}
    </p>
  );
}
