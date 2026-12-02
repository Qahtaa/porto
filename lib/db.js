import fs from "fs/promises";
import path from "path";

const FILE = path.join(process.cwd(), "data", "portfolio.json");

export async function getData() {
  return JSON.parse(await fs.readFile(FILE, "utf8"));
}

export async function saveData(data) {
  await fs.writeFile(FILE, JSON.stringify(data, null, 2), "utf8");
}

const MSG = path.join(process.cwd(), "data", "messages.json");

export async function getMessages() {
  try { return JSON.parse(await fs.readFile(MSG, "utf8")); } catch { return []; }
}

export async function saveMessages(list) {
  await fs.writeFile(MSG, JSON.stringify(list, null, 2), "utf8");
}
