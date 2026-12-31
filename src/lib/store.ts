import fs from "fs/promises";
import path from "path";
import crypto from "crypto";
import { INITIAL_DB } from "@/data/seed";
import type { JyntraDatabase } from "@/lib/types";

const DATA_DIR = path.join(process.cwd(), ".data");
const DB_FILE = path.join(DATA_DIR, "jyntra-db.json");

let writeQueue: Promise<unknown> = Promise.resolve();

function clone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

async function ensureDbFile(): Promise<JyntraDatabase> {
  try {
    const raw = await fs.readFile(DB_FILE, "utf8");
    const parsed = JSON.parse(raw) as Partial<JyntraDatabase>;
    return {
      enquiries: parsed.enquiries ?? clone(INITIAL_DB.enquiries),
      projects: parsed.projects ?? clone(INITIAL_DB.projects),
      blogs: parsed.blogs ?? clone(INITIAL_DB.blogs),
      team: parsed.team ?? clone(INITIAL_DB.team),
      services: parsed.services ?? clone(INITIAL_DB.services),
      media: parsed.media ?? clone(INITIAL_DB.media),
      content: parsed.content ?? clone(INITIAL_DB.content),
      seo: parsed.seo ?? clone(INITIAL_DB.seo),
      testimonials: parsed.testimonials ?? clone(INITIAL_DB.testimonials),
      clientLogos: parsed.clientLogos ?? clone(INITIAL_DB.clientLogos),
    };
  } catch {
    const seeded = clone(INITIAL_DB);
    await fs.mkdir(DATA_DIR, { recursive: true });
    await fs.writeFile(DB_FILE, JSON.stringify(seeded, null, 2), "utf8");
    return seeded;
  }
}

export async function readDb(): Promise<JyntraDatabase> {
  return ensureDbFile();
}

export async function mutateDb<T>(mutator: (db: JyntraDatabase) => T | Promise<T>): Promise<T> {
  const next = writeQueue.then(async () => {
    const db = await ensureDbFile();
    const result = await mutator(db);
    await fs.mkdir(DATA_DIR, { recursive: true });
    await fs.writeFile(DB_FILE, JSON.stringify(db, null, 2), "utf8");
    return result;
  });
  writeQueue = next.catch(() => undefined);
  return next;
}

export function generateId(prefix: string): string {
  return `${prefix}-${crypto.randomBytes(4).toString("hex")}`;
}

export type CollectionKey = keyof JyntraDatabase;

export const ALLOWED_COLLECTIONS: CollectionKey[] = [
  "enquiries",
  "projects",
  "blogs",
  "team",
  "services",
  "media",
  "content",
  "seo",
  "testimonials",
  "clientLogos",
];

export function isValidCollection(value: string): value is CollectionKey {
  return (ALLOWED_COLLECTIONS as string[]).includes(value);
}
