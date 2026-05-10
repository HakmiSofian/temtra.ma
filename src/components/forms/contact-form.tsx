"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "@/components/ui/button";
import { Check, AlertCircle } from "lucide-react";

const schema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(6),
  subject: z.string().min(2),
  message: z.string().min(10),
});

type ContactValues = z.infer<typeof schema>;

export function ContactForm() {
  const t = useTranslations("contact.form");
  const eT = useTranslations("errors");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactValues>({ resolver: zodResolver(schema) });

  const onSubmit = async (values: ContactValues) => {
    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      if (!res.ok) throw new Error("Failed");
      setStatus("success");
      reset();
    } catch {
      setStatus("error");
    }
  };

  if (status === "success") {
    return (
      <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6 text-emerald-800 flex items-start gap-3">
        <Check className="h-5 w-5 mt-0.5 shrink-0" />
        <p>{t("success")}</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field label={t("name")} error={errors.name && eT("required")}>
          <input
            type="text"
            {...register("name")}
            className="input"
            autoComplete="name"
          />
        </Field>
        <Field label={t("phone")} error={errors.phone && eT("phone")}>
          <input
            type="tel"
            {...register("phone")}
            className="input"
            autoComplete="tel"
          />
        </Field>
      </div>
      <Field label={t("email")} error={errors.email && eT("email")}>
        <input
          type="email"
          {...register("email")}
          className="input"
          autoComplete="email"
        />
      </Field>
      <Field label={t("subject")} error={errors.subject && eT("required")}>
        <input type="text" {...register("subject")} className="input" />
      </Field>
      <Field label={t("message")} error={errors.message && eT("min")}>
        <textarea
          {...register("message")}
          rows={5}
          className="input resize-y min-h-[120px]"
        />
      </Field>

      {status === "error" && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700 flex items-start gap-2">
          <AlertCircle className="h-4 w-4 mt-0.5" />
          <span>{t("error")}</span>
        </div>
      )}

      <Button
        type="submit"
        size="lg"
        variant="secondary"
        disabled={status === "loading"}
        className="w-full sm:w-auto"
      >
        {status === "loading" ? t("sending") : t("submit")}
      </Button>

      <style>{`.input { width: 100%; border-radius: 0.75rem; border: 1px solid rgb(203 213 225); background-color: white; padding: 0.625rem 0.875rem; font-size: 0.95rem; color: rgb(15 23 42); outline: none; transition: border-color 0.15s, box-shadow 0.15s; } .input:focus { border-color: rgb(29 78 216); box-shadow: 0 0 0 3px rgba(29, 78, 216, 0.1); }`}</style>
    </form>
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
