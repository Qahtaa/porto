import { NextResponse } from "next/server";
import fs from "fs/promises";
import path from "path";
import { isAdmin } from "@/lib/auth";

const ALLOWED = [".jpg", ".jpeg", ".png", ".webp", ".pdf"];

export async function POST(req) {
  if (!(await isAdmin())) return NextResponse.json({ error: "Belum login" }, { status: 401 });
  const form = await req.formData();
  const file = form.get("file");
  if (!file || typeof file === "string") return NextResponse.json({ error: "File tidak ada" }, { status: 400 });
  const ext = path.extname(file.name).toLowerCase();
  if (!ALLOWED.includes(ext)) return NextResponse.json({ error: "Format harus JPG, PNG, WEBP, atau PDF" }, { status: 400 });
  if (file.size > 8 * 1024 * 1024) return NextResponse.json({ error: "Maksimal 8 MB" }, { status: 400 });
  const name = `${Date.now()}${ext}`;
  const dir = path.join(process.cwd(), "data", "uploads");
  await fs.mkdir(dir, { recursive: true });
  await fs.writeFile(path.join(dir, name), Buffer.from(await file.arrayBuffer()));
  return NextResponse.json({ url: `/api/uploads/${name}` });
}
