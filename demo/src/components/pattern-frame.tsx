import { Card } from "@/components/ui/card";
import { cn } from "@/lib/utils";

/**
 * The card around a pattern demo. Deliberately lives outside the pattern
 * files so the #region blocks stay down to the lines worth putting on a slide.
 */
export function PatternFrame({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return <Card className={cn("p-2", className)}>{children}</Card>;
}
