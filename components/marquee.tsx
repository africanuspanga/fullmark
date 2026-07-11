import { cn } from "@/lib/utils";

type MarqueeProps = {
  items: string[];
  className?: string;
  itemClassName?: string;
};

export function Marquee({ items, className, itemClassName }: MarqueeProps) {
  const row = [...items, ...items];
  return (
    <div className={cn("overflow-hidden", className)} aria-hidden>
      <div className="animate-marquee flex w-max items-center">
        {row.map((item, i) => (
          <span key={i} className={cn("flex items-center gap-6 pr-6 sm:gap-10 sm:pr-10", itemClassName)}>
            <span className="font-display text-sm font-semibold tracking-widest uppercase whitespace-nowrap">
              {item}
            </span>
            <span className="size-1.5 rounded-full bg-brand" />
          </span>
        ))}
      </div>
    </div>
  );
}
