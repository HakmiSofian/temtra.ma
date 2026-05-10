"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { Logo } from "@/components/ui/logo";
import { Button } from "@/components/ui/button";
import { LanguageSwitcher } from "./language-switcher";
import { Menu, X, Phone } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SITE } from "@/lib/utils";
import { cn } from "@/lib/utils";

const links = [
  { href: "/", key: "home" as const },
  { href: "/services", key: "services" as const },
  { href: "/fleet", key: "fleet" as const },
  { href: "/coverage", key: "coverage" as const },
  { href: "/about", key: "about" as const },
  { href: "/contact", key: "contact" as const },
];

export function Header() {
  const t = useTranslations("nav");
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/70 bg-white/90 backdrop-blur supports-[backdrop-filter]:bg-white/70">
      <Container>
        <div className="flex h-16 items-center justify-between gap-4">
          <Link href="/" className="shrink-0" aria-label="Temtra">
            <Logo />
          </Link>

          <nav className="hidden lg:flex items-center gap-1">
            {links.map((l) => {
              const active = pathname === l.href;
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  className={cn(
                    "px-3 py-2 text-sm font-medium rounded-md transition-colors",
                    active
                      ? "text-brand-700"
                      : "text-slate-600 hover:text-brand-700 hover:bg-slate-50",
                  )}
                >
                  {t(l.key)}
                </Link>
              );
            })}
          </nav>

          <div className="hidden lg:flex items-center gap-3">
            <LanguageSwitcher />
            <a
              href={`tel:${SITE.phoneE164}`}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-700 hover:text-brand-700"
            >
              <Phone className="h-4 w-4" />
              {SITE.phone}
            </a>
            <Link href="/quote">
              <Button size="sm" variant="primary">
                {t("quote")}
              </Button>
            </Link>
          </div>

          <button
            type="button"
            className="lg:hidden inline-flex items-center justify-center rounded-md p-2 text-slate-700 hover:bg-slate-100"
            onClick={() => setOpen(!open)}
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {open && (
          <div className="lg:hidden pb-4">
            <nav className="flex flex-col gap-1">
              {links.map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="px-3 py-2 text-sm font-medium text-slate-700 rounded-md hover:bg-slate-100"
                >
                  {t(l.key)}
                </Link>
              ))}
              <div className="flex items-center justify-between gap-3 pt-3 mt-2 border-t border-slate-200">
                <LanguageSwitcher />
                <Link href="/quote" onClick={() => setOpen(false)} className="flex-1">
                  <Button size="sm" variant="primary" className="w-full">
                    {t("quote")}
                  </Button>
                </Link>
              </div>
            </nav>
          </div>
        )}
      </Container>
    </header>
  );
}
