import { NextResponse } from "next/server";
import { getMessages, saveMessages } from "@/lib/db";

const hits = new Map();

export async function POST(req) {
  const ip = req.headers.get("x-forwarded-for") || "local";
  const now = Date.now();
  const recent = (hits.get(ip) || []).filter((t) => now - t < 10 * 60 * 1000);
  if (recent.length >= 5) return NextResponse.json({ error: "Terlalu banyak pesan. Coba lagi nanti." }, { status: 429 });
  hits.set(ip, [...recent, now]);

  const b = await req.json();
  if (b.website) return NextResponse.json({ ok: true }); // honeypot
  const name = String(b.name || "").trim().slice(0, 80);
  const email = String(b.email || "").trim().slice(0, 120);
  const text = String(b.message || "").trim().slice(0, 2000);
  if (!name || !text) return NextResponse.json({ error: "Nama dan pesan wajib diisi" }, { status: 400 });

  const list = await getMessages();
  list.unshift({ id: String(now), name, email, text, date: new Date().toISOString() });
  await saveMessages(list.slice(0, 500));
  return NextResponse.json({ ok: true });
}
