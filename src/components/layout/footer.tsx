import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Logo } from "@/components/ui/logo";
import { Container } from "@/components/ui/container";
import { SITE } from "@/lib/utils";
import { Mail, Phone, MapPin } from "lucide-react";

const navLinks = [
  { href: "/", key: "home" as const },
  { href: "/services", key: "services" as const },
  { href: "/fleet", key: "fleet" as const },
  { href: "/coverage", key: "coverage" as const },
  { href: "/about", key: "about" as const },
  { href: "/contact", key: "contact" as const },
];

const serviceKeys = [
  "national",
  "fullLoad",
  "partialLoad",
  "specialized",
  "container",
  "express",
] as const;

export function Footer() {
  const t = useTranslations();
  const year = new Date().getFullYear();

  return (
    <footer className="bg-brand-900 text-slate-200 mt-24">
      <Container>
        <div className="grid gap-10 py-14 lg:grid-cols-4">
          <div className="lg:col-span-1">
            <Logo variant="light" />
            <p className="mt-4 text-sm text-slate-400 leading-relaxed">
              {t("footer.tagline")}
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white mb-4">
              {t("footer.navTitle")}
            </h3>
            <ul className="space-y-2 text-sm">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="text-slate-400 hover:text-white transition-colors">
                    {t(`nav.${l.key}`)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white mb-4">
              {t("footer.servicesTitle")}
            </h3>
            <ul className="space-y-2 text-sm">
              {serviceKeys.map((k) => (
                <li key={k}>
                  <Link href="/services" className="text-slate-400 hover:text-white transition-colors">
                    {t(`home.services.items.${k}.title`)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold text-white mb-4">
              {t("footer.contactTitle")}
            </h3>
            <ul className="space-y-3 text-sm text-slate-400">
              <li className="flex items-start gap-2">
                <Phone className="h-4 w-4 mt-0.5 shrink-0 text-accent-500" />
                <a href={`tel:${SITE.phoneE164}`} className="hover:text-white">
                  {SITE.phone}
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Mail className="h-4 w-4 mt-0.5 shrink-0 text-accent-500" />
                <a href={`mailto:${SITE.email}`} className="hover:text-white">
                  {SITE.email}
                </a>
              </li>
              <li className="flex items-start gap-2">
                <MapPin className="h-4 w-4 mt-0.5 shrink-0 text-accent-500" />
                <span>{SITE.address}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 py-6 text-center text-xs text-slate-500">
          © {year} Temtra. {t("footer.rights")}
        </div>
      </Container>
    </footer>
  );
}
