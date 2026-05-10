import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function CtaBanner() {
  const t = useTranslations("home.cta");

  return (
    <section className="py-20">
      <Container>
        <div className="relative overflow-hidden rounded-3xl bg-brand-700 text-white p-10 md:p-14">
          <div
            className="absolute inset-0 bg-gradient-to-r from-brand-700 via-brand-700 to-brand-900"
            aria-hidden
          />
          <div
            className="absolute -end-20 -top-20 h-72 w-72 rounded-full bg-accent-500/20 blur-3xl"
            aria-hidden
          />
          <div className="relative grid gap-6 md:grid-cols-[1fr_auto] items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight">
                {t("title")}
              </h2>
              <p className="mt-3 text-slate-200 max-w-xl">{t("subtitle")}</p>
            </div>
            <Link href="/quote">
              <Button size="lg" variant="primary">
                {t("button")}
                <ArrowRight className="h-4 w-4 rtl:rotate-180" />
              </Button>
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
