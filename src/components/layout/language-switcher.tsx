"use client";

import { useLocale } from "next-intl";
import { useTransition } from "react";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { Globe } from "lucide-react";
import { cn } from "@/lib/utils";

const labels: Record<string, string> = {
  fr: "FR",
  ar: "AR",
  en: "EN",
};

export function LanguageSwitcher({ className }: { className?: string }) {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();
  const [pending, startTransition] = useTransition();

  return (
    <div className={cn("inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white p-1 text-xs font-semibold", className)}>
      <Globe className="ml-1 h-3.5 w-3.5 text-slate-400" aria-hidden />
      {routing.locales.map((l) => {
        const active = l === locale;
        return (
          <button
            key={l}
            type="button"
            disabled={pending || active}
            onClick={() => {
              startTransition(() => {
                router.replace(pathname, { locale: l });
              });
            }}
            className={cn(
              "rounded-full px-2.5 py-1 transition-colors",
              active
                ? "bg-brand-700 text-white"
                : "text-slate-600 hover:bg-slate-100",
            )}
            aria-label={`Switch to ${labels[l]}`}
          >
            {labels[l]}
          </button>
        );
      })}
    </div>
  );
}
