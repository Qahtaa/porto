import { NextResponse } from "next/server";
import { getData, saveData } from "@/lib/db";
import { isAdmin } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function GET() {
  return NextResponse.json(await getData());
}

export async function PUT(req) {
  if (!(await isAdmin())) return NextResponse.json({ error: "Belum login" }, { status: 401 });
  await saveData(await req.json());
  return NextResponse.json({ ok: true });
}
