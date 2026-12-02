import { NextResponse } from "next/server";
import { makeToken } from "@/lib/auth";

export async function POST(req) {
  const { password } = await req.json();
  const real = process.env.ADMIN_PASSWORD || "admin123";
  if (password !== real) return NextResponse.json({ error: "Password salah" }, { status: 401 });
  const res = NextResponse.json({ ok: true });
  res.cookies.set("admin", makeToken(), { httpOnly: true, sameSite: "lax", path: "/", maxAge: 60 * 60 * 8 });
  return res;
}

export async function DELETE() {
  const res = NextResponse.json({ ok: true });
  res.cookies.set("admin", "", { path: "/", maxAge: 0 });
  return res;
}
