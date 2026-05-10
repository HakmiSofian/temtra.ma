import { getTranslations, setRequestLocale } from "next-intl/server";
import { PageHeader } from "@/components/sections/page-header";
import { Container } from "@/components/ui/container";
import { QuoteForm } from "@/components/forms/quote-form";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "quote" });
  return { title: t("title") };
}

export default async function QuotePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("quote");

  return (
    <>
      <PageHeader title={t("title")} intro={t("intro")} />
      <section className="py-16">
        <Container>
          <div className="mx-auto max-w-3xl rounded-2xl bg-white border border-slate-200 p-6 md:p-10 shadow-sm">
            <QuoteForm />
          </div>
        </Container>
      </section>
    </>
  );
}
