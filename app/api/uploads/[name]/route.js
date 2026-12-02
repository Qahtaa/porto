import fs from "fs/promises";
import path from "path";

const TYPES = { ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".png": "image/png", ".webp": "image/webp", ".pdf": "application/pdf" };

export async function GET(_req, { params }) {
  const { name } = await params;
  const safe = path.basename(name);
  try {
    const buf = await fs.readFile(path.join(process.cwd(), "data", "uploads", safe));
    return new Response(buf, { headers: { "Content-Type": TYPES[path.extname(safe).toLowerCase()] || "application/octet-stream", "Cache-Control": "public, max-age=3600" } });
  } catch {
    return new Response("Tidak ditemukan", { status: 404 });
  }
}
