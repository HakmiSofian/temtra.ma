import { getTranslations, setRequestLocale } from "next-intl/server";
import { PageHeader } from "@/components/sections/page-header";
import { Container } from "@/components/ui/container";
import { CtaBanner } from "@/components/sections/cta";
import { Shield, Heart, Handshake } from "lucide-react";

const values = [
  { key: "reliability", Icon: Shield },
  { key: "safety", Icon: Heart },
  { key: "proximity", Icon: Handshake },
] as const;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "about" });
  return { title: t("title") };
}

export default async function AboutPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("about");

  return (
    <>
      <PageHeader title={t("title")} intro={t("intro")} />
      <section className="py-20">
        <Container>
          <div className="max-w-3xl">
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900">
              {t("mission.title")}
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-slate-600">
              {t("mission.description")}
            </p>
          </div>

          <div className="mt-16">
            <h2 className="text-2xl md:text-3xl font-bold text-slate-900">
              {t("values.title")}
            </h2>
            <div className="mt-8 grid gap-5 md:grid-cols-3">
              {values.map(({ key, Icon }) => (
                <div
                  key={key}
                  className="rounded-2xl border border-slate-200 bg-white p-6"
                >
                  <div className="h-12 w-12 rounded-xl bg-brand-50 text-brand-700 grid place-items-center">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-slate-900">
                    {t(`values.items.${key}.title`)}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {t(`values.items.${key}.description`)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>
      <CtaBanner />
    </>
  );
}
