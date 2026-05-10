import { useTranslations } from "next-intl";
import { Container } from "@/components/ui/container";

export function Stats() {
  const t = useTranslations("home.stats");

  const items = [
    { value: "25+", key: "trucks" as const },
    { value: "40+", key: "cities" as const },
    { value: "15", key: "years" as const },
    { value: "10k+", key: "deliveries" as const },
  ];

  return (
    <section className="relative -mt-10 z-10">
      <Container>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-6 rounded-2xl bg-white shadow-xl ring-1 ring-slate-200 p-6 md:p-8">
          {items.map((it) => (
            <div key={it.key} className="text-center">
              <div className="text-3xl md:text-4xl font-extrabold text-brand-700">
                {it.value}
              </div>
              <div className="mt-1 text-xs md:text-sm text-slate-500">
                {t(it.key)}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
