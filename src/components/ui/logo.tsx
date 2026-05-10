import { cn } from "@/lib/utils";

export function Logo({
  className,
  variant = "dark",
}: {
  className?: string;
  variant?: "dark" | "light";
}) {
  const text = variant === "dark" ? "text-brand-700" : "text-white";
  const accent = "text-accent-500";

  return (
    <div className={cn("flex items-center gap-2 font-bold text-xl", className)}>
      <svg
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-8 w-8 shrink-0"
        aria-hidden
      >
        <rect x="2" y="10" width="18" height="12" rx="2" fill="currentColor" className={text} />
        <rect x="20" y="14" width="10" height="8" rx="1.5" fill="currentColor" className={accent} />
        <circle cx="8" cy="24" r="3" fill="#0f172a" />
        <circle cx="8" cy="24" r="1.2" fill="#cbd5e1" />
        <circle cx="24" cy="24" r="3" fill="#0f172a" />
        <circle cx="24" cy="24" r="1.2" fill="#cbd5e1" />
      </svg>
      <span className={cn("tracking-tight", text)}>
        Temtra
      </span>
    </div>
  );
}
