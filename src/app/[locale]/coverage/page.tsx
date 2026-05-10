import { getTranslations, setRequestLocale } from "next-intl/server";
import { PageHeader } from "@/components/sections/page-header";
import { Container } from "@/components/ui/container";
import { CtaBanner } from "@/components/sections/cta";
import { MapPin } from "lucide-react";

const regions = [
  "north",
  "center",
  "atlantic",
  "south",
  "east",
  "interior",
] as const;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "coverage" });
  return { title: t("title") };
}

export default async function CoveragePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("coverage");

  return (
    <>
      <PageHeader title={t("title")} intro={t("intro")} />
      <section className="py-20">
        <Container>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {regions.map((r) => (
              <div
                key={r}
                className="rounded-2xl border border-slate-200 bg-white p-6 flex items-start gap-3"
              >
                <MapPin className="h-5 w-5 mt-0.5 text-accent-500 shrink-0" />
                <p className="text-slate-700 font-medium">{t(`regions.${r}`)}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>
      <CtaBanner />
    </>
  );
}
