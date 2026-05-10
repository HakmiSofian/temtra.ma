import { useTranslations } from "next-intl";
import { Container } from "@/components/ui/container";
import { Truck, Users, LineChart } from "lucide-react";

const items = [
  { key: "fleet", Icon: Truck },
  { key: "team", Icon: Users },
  { key: "tracking", Icon: LineChart },
] as const;

export function WhyUs() {
  const t = useTranslations("home.why");

  return (
    <section className="bg-slate-50 py-20 md:py-28">
      <Container>
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight text-slate-900">
            {t("title")}
          </h2>
          <p className="mt-3 text-lg text-slate-600">{t("subtitle")}</p>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {items.map(({ key, Icon }) => (
            <div
              key={key}
              className="relative rounded-2xl bg-white border border-slate-200 p-7 text-center"
            >
              <div className="mx-auto h-14 w-14 rounded-2xl bg-accent-500/10 text-accent-600 grid place-items-center">
                <Icon className="h-7 w-7" />
              </div>
              <h3 className="mt-5 text-lg font-bold text-slate-900">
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
