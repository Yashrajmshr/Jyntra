import fs from "fs/promises";
import path from "path";
import crypto from "crypto";
import { INITIAL_DB } from "@/data/seed";
import type { JyntraDatabase } from "@/lib/types";

const DATA_DIR = path.join(process.cwd(), ".data");
const DB_FILE = path.join(DATA_DIR, "jyntra-db.json");

let writeQueue: Promise<unknown> = Promise.resolve();

// Upgrade only our legacy built-in assets, never custom media selected in Admin.
const LEGACY_ASSETS: Record<string, string> = {
  "/images/blog-seo.svg": "/images/srv-seo.webp",
  "/images/blog-nextjs.svg": "/images/srv-web.webp",
  "/images/blog-automation.svg": "/images/real-ai.jpg",
  "/images/blog-meta.svg": "/images/srv-mads.webp",
  "/images/blog-mobile.svg": "/images/srv-app.webp",
  "/images/blog-ml.svg": "/images/reel-ai.webp",
  "/images/blog-reels.svg": "/images/srv-video.webp",
  "/images/blog-ecommerce.svg": "/images/concept-ecommerce.webp",
  "/images/srv-web.svg": "/images/srv-web.webp",
  "/images/srv-app.svg": "/images/srv-app.webp",
  "/images/srv-dm.svg": "/images/srv-dm.webp",
  "/images/srv-seo.svg": "/images/srv-seo.webp",
  "/images/srv-smm.svg": "/images/srv-smm.webp",
  "/images/srv-gads.svg": "/images/srv-gads.webp",
  "/images/srv-mads.svg": "/images/srv-mads.webp",
  "/images/srv-video.svg": "/images/srv-video.webp",
};
const upgradeAsset = (url: string) => LEGACY_ASSETS[url] ?? url;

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
      blogs: (parsed.blogs ?? clone(INITIAL_DB.blogs)).map((post) => ({ ...post, coverImage: upgradeAsset(post.coverImage) })),
      team: parsed.team ?? clone(INITIAL_DB.team),
      services: (parsed.services ?? clone(INITIAL_DB.services)).map((service) => ({ ...service, image: service.image ? upgradeAsset(service.image) : service.image })),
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
