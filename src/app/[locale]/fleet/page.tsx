import { getTranslations, setRequestLocale } from "next-intl/server";
import { PageHeader } from "@/components/sections/page-header";
import { Container } from "@/components/ui/container";
import { CtaBanner } from "@/components/sections/cta";
import { Truck, Container as ContainerIcon, Package, Bike } from "lucide-react";

const items = [
  { key: "tautliner", Icon: Truck },
  { key: "flatbed", Icon: ContainerIcon },
  { key: "box", Icon: Package },
  { key: "light", Icon: Bike },
] as const;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "fleet" });
  return { title: t("title") };
}

export default async function FleetPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("fleet");

  return (
    <>
      <PageHeader title={t("title")} intro={t("intro")} />
      <section className="py-20">
        <Container>
          <div className="grid gap-6 md:grid-cols-2">
            {items.map(({ key, Icon }) => (
              <div
                key={key}
                className="rounded-2xl border border-slate-200 bg-white p-7 flex gap-5"
              >
                <div className="h-14 w-14 shrink-0 rounded-2xl bg-brand-50 text-brand-700 grid place-items-center">
                  <Icon className="h-7 w-7" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900">
                    {t(`items.${key}.title`)}
                  </h3>
                  <p className="mt-1 text-sm font-semibold text-accent-600">
                    {t(`items.${key}.capacity`)}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {t(`items.${key}.description`)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>
      <CtaBanner />
    </>
  );
}
