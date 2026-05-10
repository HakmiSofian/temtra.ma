import { Container } from "@/components/ui/container";

export function PageHeader({
  title,
  intro,
}: {
  title: string;
  intro?: string;
}) {
  return (
    <section className="relative bg-brand-900 text-white overflow-hidden">
      <div className="absolute inset-0 bg-grid opacity-30" aria-hidden />
      <div
        className="absolute inset-0 bg-gradient-to-br from-brand-900 via-brand-800 to-brand-900"
        aria-hidden
      />
      <Container className="relative">
        <div className="py-16 md:py-20 max-w-3xl">
          <h1 className="text-3xl md:text-5xl font-extrabold tracking-tight">
            {title}
          </h1>
          {intro && (
            <p className="mt-4 text-lg text-slate-300 leading-relaxed">
              {intro}
            </p>
          )}
        </div>
      </Container>
    </section>
  );
}
