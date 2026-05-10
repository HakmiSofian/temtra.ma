import { getTranslations, setRequestLocale } from "next-intl/server";
import { PageHeader } from "@/components/sections/page-header";
import { Container } from "@/components/ui/container";
import { ContactForm } from "@/components/forms/contact-form";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { SITE } from "@/lib/utils";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "contact" });
  return { title: t("title") };
}

export default async function ContactPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("contact");
  const hours = SITE.hours[locale as keyof typeof SITE.hours] ?? SITE.hours.fr;

  return (
    <>
      <PageHeader title={t("title")} intro={t("intro")} />
      <section className="py-20">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[1fr_1.2fr]">
            <div>
              <h2 className="text-xl font-bold text-slate-900">
                {t("info.phoneLabel")} & {t("info.emailLabel")}
              </h2>
              <ul className="mt-6 space-y-5 text-sm">
                <Info Icon={Phone} label={t("info.phoneLabel")}>
                  <a href={`tel:${SITE.phoneE164}`} className="hover:text-brand-700">
                    {SITE.phone}
                  </a>
                </Info>
                <Info Icon={Mail} label={t("info.emailLabel")}>
                  <a href={`mailto:${SITE.email}`} className="hover:text-brand-700">
                    {SITE.email}
                  </a>
                </Info>
                <Info Icon={MapPin} label={t("info.addressLabel")}>
                  {SITE.address}
                </Info>
                <Info Icon={Clock} label={t("info.hoursLabel")}>
                  {hours}
                </Info>
              </ul>

              <div className="mt-10 rounded-2xl overflow-hidden border border-slate-200 aspect-[4/3]">
                <iframe
                  title="Casablanca map"
                  src="https://www.openstreetmap.org/export/embed.html?bbox=-7.7%2C33.45%2C-7.45%2C33.65&layer=mapnik"
                  className="h-full w-full"
                  loading="lazy"
                />
              </div>
            </div>

            <div className="rounded-2xl bg-white border border-slate-200 p-6 md:p-8 shadow-sm">
              <ContactForm />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}

function Info({
  Icon,
  label,
  children,
}: {
  Icon: React.ComponentType<{ className?: string }>;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <li className="flex items-start gap-3">
      <div className="h-10 w-10 rounded-xl bg-brand-50 text-brand-700 grid place-items-center shrink-0">
        <Icon className="h-5 w-5" />
      </div>
      <div>
        <div className="text-xs font-semibold uppercase tracking-wider text-slate-500">
          {label}
        </div>
        <div className="mt-0.5 text-slate-800 font-medium">{children}</div>
      </div>
    </li>
  );
}
