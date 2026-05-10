"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Check, ArrowLeft, ArrowRight, AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";

const schema = z.object({
  cargoType: z.string().min(2),
  weight: z.string().optional(),
  volume: z.string().optional(),
  packaging: z.enum(["pallets", "bulk", "boxes", "other"]),
  origin: z.string().min(2),
  destination: z.string().min(2),
  pickupDate: z.string().optional(),
  vehicleType: z.enum(["any", "light", "medium", "heavy", "flatbed"]),
  name: z.string().min(2),
  company: z.string().optional(),
  email: z.string().email(),
  phone: z.string().min(6),
  notes: z.string().optional(),
});

type QuoteValues = z.infer<typeof schema>;

const stepFields: Array<Array<keyof QuoteValues>> = [
  ["cargoType", "weight", "volume", "packaging"],
  ["origin", "destination", "pickupDate", "vehicleType"],
  ["name", "company", "email", "phone", "notes"],
];

export function QuoteForm() {
  const t = useTranslations("quote");
  const eT = useTranslations("errors");
  const [step, setStep] = useState(0);
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const form = useForm<QuoteValues>({
    resolver: zodResolver(schema),
    mode: "onBlur",
    defaultValues: {
      packaging: "pallets",
      vehicleType: "any",
    },
  });

  const { register, handleSubmit, trigger, formState: { errors } } = form;

  const next = async () => {
    const valid = await trigger(stepFields[step]);
    if (valid) setStep((s) => Math.min(s + 1, stepFields.length - 1));
  };
  const prev = () => setStep((s) => Math.max(s - 1, 0));

  const onSubmit = async (values: QuoteValues) => {
    setStatus("loading");
    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (!res.ok) throw new Error("Failed");
      setStatus("success");
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-8 text-center">
        <div className="mx-auto h-14 w-14 rounded-full bg-emerald-100 text-emerald-700 grid place-items-center">
          <Check className="h-7 w-7" />
        </div>
        <p className="mt-4 text-lg text-emerald-900 font-medium">
          {t("messages.success")}
        </p>
      </div>
    );
  }

  const steps = ["shipment", "route", "contact"] as const;

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <Stepper currentStep={step} labels={steps.map((s) => t(`steps.${s}`))} />

      {step === 0 && (
        <div className="space-y-4">
          <Field label={t("fields.cargoType")} error={errors.cargoType && eT("required")}>
            <input
              type="text"
              placeholder={t("fields.cargoTypePlaceholder")}
              {...register("cargoType")}
              className="qinput"
            />
          </Field>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label={t("fields.weight")}>
              <input type="number" min={0} {...register("weight")} className="qinput" />
            </Field>
            <Field label={t("fields.volume")}>
              <input type="number" min={0} step="0.1" {...register("volume")} className="qinput" />
            </Field>
          </div>
          <Field label={t("fields.packaging")}>
            <select {...register("packaging")} className="qinput">
              <option value="pallets">{t("fields.packagingOptions.pallets")}</option>
              <option value="bulk">{t("fields.packagingOptions.bulk")}</option>
              <option value="boxes">{t("fields.packagingOptions.boxes")}</option>
              <option value="other">{t("fields.packagingOptions.other")}</option>
            </select>
          </Field>
        </div>
      )}

      {step === 1 && (
        <div className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label={t("fields.origin")} error={errors.origin && eT("required")}>
              <input type="text" {...register("origin")} className="qinput" />
            </Field>
            <Field label={t("fields.destination")} error={errors.destination && eT("required")}>
              <input type="text" {...register("destination")} className="qinput" />
            </Field>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label={t("fields.pickupDate")}>
              <input type="date" {...register("pickupDate")} className="qinput" />
            </Field>
            <Field label={t("fields.vehicleType")}>
              <select {...register("vehicleType")} className="qinput">
                <option value="any">{t("fields.vehicleOptions.any")}</option>
                <option value="light">{t("fields.vehicleOptions.light")}</option>
                <option value="medium">{t("fields.vehicleOptions.medium")}</option>
                <option value="heavy">{t("fields.vehicleOptions.heavy")}</option>
                <option value="flatbed">{t("fields.vehicleOptions.flatbed")}</option>
              </select>
            </Field>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label={t("fields.name")} error={errors.name && eT("required")}>
              <input type="text" {...register("name")} className="qinput" autoComplete="name" />
            </Field>
            <Field label={t("fields.company")}>
              <input type="text" {...register("company")} className="qinput" autoComplete="organization" />
            </Field>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label={t("fields.email")} error={errors.email && eT("email")}>
              <input type="email" {...register("email")} className="qinput" autoComplete="email" />
            </Field>
            <Field label={t("fields.phone")} error={errors.phone && eT("phone")}>
              <input type="tel" {...register("phone")} className="qinput" autoComplete="tel" />
            </Field>
          </div>
          <Field label={t("fields.notes")}>
            <textarea
              {...register("notes")}
              rows={4}
              placeholder={t("fields.notesPlaceholder")}
              className="qinput resize-y min-h-[100px]"
            />
          </Field>
        </div>
      )}

      {status === "error" && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700 flex items-start gap-2">
          <AlertCircle className="h-4 w-4 mt-0.5" />
          <span>{t("messages.error")}</span>
        </div>
      )}

      <div className="flex items-center justify-between gap-3 pt-2">
        <Button
          type="button"
          variant="ghost"
          onClick={prev}
          disabled={step === 0}
          className={cn(step === 0 && "invisible")}
        >
          <ArrowLeft className="h-4 w-4 rtl:rotate-180" />
          {t("actions.previous")}
        </Button>
        {step < stepFields.length - 1 ? (
          <Button type="button" variant="secondary" onClick={next}>
            {t("actions.next")}
            <ArrowRight className="h-4 w-4 rtl:rotate-180" />
          </Button>
        ) : (
          <Button type="submit" variant="primary" disabled={status === "loading"}>
            {status === "loading" ? t("actions.sending") : t("actions.submit")}
          </Button>
        )}
      </div>

      <style>{`.qinput { width: 100%; border-radius: 0.75rem; border: 1px solid rgb(203 213 225); background-color: white; padding: 0.625rem 0.875rem; font-size: 0.95rem; color: rgb(15 23 42); outline: none; transition: border-color 0.15s, box-shadow 0.15s; } .qinput:focus { border-color: rgb(29 78 216); box-shadow: 0 0 0 3px rgba(29, 78, 216, 0.1); }`}</style>
    </form>
  );
}

function Stepper({
  currentStep,
  labels,
}: {
  currentStep: number;
  labels: string[];
}) {
  return (
    <ol className="flex items-center gap-2">
      {labels.map((label, i) => {
        const done = i < currentStep;
        const active = i === currentStep;
        return (
          <li key={i} className="flex items-center gap-2 flex-1">
            <div
              className={cn(
                "h-8 w-8 rounded-full grid place-items-center text-xs font-bold shrink-0",
                done && "bg-emerald-500 text-white",
                active && "bg-brand-700 text-white",
                !done && !active && "bg-slate-100 text-slate-500",
              )}
            >
              {done ? <Check className="h-4 w-4" /> : i + 1}
            </div>
            <span
              className={cn(
                "text-xs font-semibold hidden sm:inline",
                active ? "text-slate-900" : "text-slate-500",
              )}
            >
              {label}
            </span>
            {i < labels.length - 1 && (
              <div
                className={cn(
                  "h-px flex-1",
                  done ? "bg-emerald-500" : "bg-slate-200",
                )}
              />
            )}
          </li>
        );
      })}
    </ol>
  );
}

function Field({
  label,
  error,
  children,
}: {
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <label className="block">
      <span className="block text-sm font-semibold text-slate-700 mb-1.5">
        {label}
      </span>
      {children}
      {error && <span className="block mt-1 text-xs text-red-600">{error}</span>}
    </label>
  );
}
