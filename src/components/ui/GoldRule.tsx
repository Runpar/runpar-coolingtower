type GoldRuleProps = {
  orientation?: "horizontal" | "vertical";
  short?: boolean;
  className?: string;
};

export default function GoldRule({ orientation = "horizontal", short = false, className = "" }: GoldRuleProps) {
  const base = "bg-lux-line shrink-0";
  const shape = orientation === "vertical" ? `w-px ${short ? "h-10" : "h-full"}` : `h-px ${short ? "w-10" : "w-full"}`;
  return <span aria-hidden="true" className={`block ${base} ${shape} ${className}`.trim()} />;
}
