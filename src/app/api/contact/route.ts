import { NextResponse } from "next/server";
import { z } from "zod";
import { getSupabaseAdmin, supabaseConfigured } from "@/lib/supabase";

const schema = z.object({
  name: z.string().min(2).max(120),
  email: z.string().email().max(160),
  phone: z.string().min(6).max(40),
  subject: z.string().min(2).max(200),
  message: z.string().min(10).max(4000),
});

export async function POST(req: Request) {
  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "invalid_body" }, { status: 400 });
  }

  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "validation" }, { status: 422 });
  }

  if (!supabaseConfigured) {
    console.info("[contact] received (no backend configured):", parsed.data);
    return NextResponse.json({ ok: true, persisted: false });
  }

  const supabase = getSupabaseAdmin();
  const { error } = await supabase.from("contact_messages").insert({
    name: parsed.data.name,
    email: parsed.data.email,
    phone: parsed.data.phone,
    subject: parsed.data.subject,
    message: parsed.data.message,
  });

  if (error) {
    console.error("[contact] supabase error", error);
    return NextResponse.json({ error: "storage" }, { status: 500 });
  }

  return NextResponse.json({ ok: true, persisted: true });
}
