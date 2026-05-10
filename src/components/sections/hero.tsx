import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { ArrowRight, ShieldCheck, Truck } from "lucide-react";

export function Hero() {
  const t = useTranslations("home.hero");

  return (
    <section className="relative isolate overflow-hidden bg-brand-900 text-white">
      <div className="absolute inset-0 bg-grid opacity-40" aria-hidden />
      <div
        className="absolute inset-0 bg-gradient-to-br from-brand-900 via-brand-800 to-brand-900"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -top-32 end-[-10%] h-[500px] w-[500px] rounded-full bg-accent-500/20 blur-3xl"
        aria-hidden
      />
      <Container className="relative">
        <div className="grid items-center gap-12 py-20 md:py-28 lg:grid-cols-2">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-accent-400">
              <ShieldCheck className="h-3.5 w-3.5" />
              {t("badge")}
            </span>
            <h1 className="mt-6 text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1]">
              {t("title")}
            </h1>
            <p className="mt-6 text-lg text-slate-300 max-w-xl leading-relaxed">
              {t("subtitle")}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/quote">
                <Button size="lg" variant="primary">
                  {t("ctaPrimary")}
                  <ArrowRight className="h-4 w-4 rtl:rotate-180" />
                </Button>
              </Link>
              <Link href="/services">
                <Button size="lg" variant="white">
                  {t("ctaSecondary")}
                </Button>
              </Link>
            </div>
          </div>

          <div className="relative hidden lg:block">
            <div className="relative rounded-3xl border border-white/10 bg-white/5 backdrop-blur p-6 shadow-2xl">
              <div className="absolute -top-3 -end-3 bg-accent-500 text-slate-900 rounded-full px-3 py-1 text-xs font-bold rotate-3">
                .ma
              </div>
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 rounded-xl bg-accent-500/20 grid place-items-center">
                  <Truck className="h-6 w-6 text-accent-400" />
                </div>
                <div>
                  <div className="text-sm text-slate-300">Temtra Fleet</div>
                  <div className="text-lg font-bold">Casablanca → Tanger</div>
                </div>
              </div>
              <div className="mt-6 space-y-3">
                {[
                  { label: "Tanger Med", time: "08:42", status: "Livré" },
                  { label: "Rabat Hub", time: "11:15", status: "En route" },
                  { label: "Casablanca DC", time: "14:30", status: "Chargement" },
                ].map((step, i) => (
                  <div
                    key={i}
                    className="flex items-center justify-between rounded-xl bg-brand-800/60 px-4 py-3"
                  >
                    <div>
                      <div className="text-sm font-semibold">{step.label}</div>
                      <div className="text-xs text-slate-400">{step.time}</div>
                    </div>
                    <span className="text-xs font-semibold text-accent-400">
                      {step.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
