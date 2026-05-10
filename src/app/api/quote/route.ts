import { NextResponse } from "next/server";
import { z } from "zod";
import { getSupabaseAdmin, supabaseConfigured } from "@/lib/supabase";

const schema = z.object({
  cargoType: z.string().min(2).max(200),
  weight: z.string().optional(),
  volume: z.string().optional(),
  packaging: z.enum(["pallets", "bulk", "boxes", "other"]),
  origin: z.string().min(2).max(120),
  destination: z.string().min(2).max(120),
  pickupDate: z.string().optional(),
  vehicleType: z.enum(["any", "light", "medium", "heavy", "flatbed"]),
  name: z.string().min(2).max(120),
  company: z.string().max(160).optional(),
  email: z.string().email().max(160),
  phone: z.string().min(6).max(40),
  notes: z.string().max(2000).optional(),
});

function parseNumber(v?: string) {
  if (!v) return null;
  const n = Number(v);
  return Number.isFinite(n) ? n : null;
}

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

  const d = parsed.data;

  if (!supabaseConfigured) {
    console.info("[quote] received (no backend configured):", d);
    return NextResponse.json({ ok: true, persisted: false });
  }

  const supabase = getSupabaseAdmin();
  const { error } = await supabase.from("quote_requests").insert({
    cargo_type: d.cargoType,
    weight_kg: parseNumber(d.weight),
    volume_m3: parseNumber(d.volume),
    packaging: d.packaging,
    origin: d.origin,
    destination: d.destination,
    pickup_date: d.pickupDate || null,
    vehicle_type: d.vehicleType,
    contact_name: d.name,
    company: d.company || null,
    email: d.email,
    phone: d.phone,
    notes: d.notes || null,
  });

  if (error) {
    console.error("[quote] supabase error", error);
    return NextResponse.json({ error: "storage" }, { status: 500 });
  }

  return NextResponse.json({ ok: true, persisted: true });
}
