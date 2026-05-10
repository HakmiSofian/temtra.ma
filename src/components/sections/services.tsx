import { useTranslations } from "next-intl";
import { Container } from "@/components/ui/container";
import {
  Truck,
  Package,
  Boxes,
  Wrench,
  Anchor,
  Zap,
} from "lucide-react";

const items = [
  { key: "national", Icon: Truck },
  { key: "fullLoad", Icon: Package },
  { key: "partialLoad", Icon: Boxes },
  { key: "specialized", Icon: Wrench },
  { key: "container", Icon: Anchor },
  { key: "express", Icon: Zap },
] as const;

export function ServicesGrid() {
  const t = useTranslations("home.services");

  return (
    <section className="py-20 md:py-28">
      <Container>
        <div className="max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-widest text-accent-600">
            {t("title")}
          </span>
          <h2 className="mt-3 text-3xl md:text-4xl font-bold tracking-tight text-slate-900">
            {t("title")}
          </h2>
          <p className="mt-3 text-lg text-slate-600">{t("subtitle")}</p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map(({ key, Icon }) => (
            <div
              key={key}
              className="group relative rounded-2xl border border-slate-200 bg-white p-6 transition hover:border-brand-200 hover:shadow-lg"
            >
              <div className="h-12 w-12 rounded-xl bg-brand-50 text-brand-700 grid place-items-center transition group-hover:bg-brand-700 group-hover:text-white">
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="mt-5 text-lg font-semibold text-slate-900">
                {t(`items.${key}.title`)}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {t(`items.${key}.description`)}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
