import { NextResponse } from "next/server";
import { getMessages, saveMessages } from "@/lib/db";
import { isAdmin } from "@/lib/auth";

export const dynamic = "force-dynamic";

export async function GET() {
  if (!(await isAdmin())) return NextResponse.json({ error: "Belum login" }, { status: 401 });
  return NextResponse.json(await getMessages());
}

export async function DELETE(req) {
  if (!(await isAdmin())) return NextResponse.json({ error: "Belum login" }, { status: 401 });
  const { id } = await req.json();
  await saveMessages((await getMessages()).filter((m) => m.id !== id));
  return NextResponse.json({ ok: true });
}
