import { cn } from "@/lib/utils";

export function Section({
  id,
  className,
  children,
}: {
  id?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      className={cn("relative border-b border-border py-[56px] md:py-[72px]", className)}
    >
      {children}
    </section>
  );
}
