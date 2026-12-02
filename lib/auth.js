import crypto from "crypto";
import { cookies } from "next/headers";

const secret = () => process.env.AUTH_SECRET || "dev-secret-ganti-di-env";

export function makeToken() {
  return crypto.createHmac("sha256", secret()).update("admin").digest("hex");
}

export async function isAdmin() {
  const c = (await cookies()).get("admin")?.value;
  if (!c) return false;
  const a = Buffer.from(c);
  const b = Buffer.from(makeToken());
  return a.length === b.length && crypto.timingSafeEqual(a, b);
}
