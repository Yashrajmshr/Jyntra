import { NextResponse } from "next/server";
import { getSessionFromCookies } from "@/lib/auth";
import { generateId, isValidCollection, mutateDb, readDb } from "@/lib/store";

async function requireAuth() {
  const session = await getSessionFromCookies();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized. Please sign in." }, { status: 401 });
  }
  return null;
}

export async function GET(
  _req: Request,
  context: { params: Promise<{ collection: string }> }
) {
  const authError = await requireAuth();
  if (authError) return authError;

  const { collection } = await context.params;
  if (!isValidCollection(collection)) {
    return NextResponse.json({ error: "Unknown collection." }, { status: 404 });
  }

  const db = await readDb();
  return NextResponse.json({ items: db[collection] });
}

export async function POST(
  request: Request,
  context: { params: Promise<{ collection: string }> }
) {
  const authError = await requireAuth();
  if (authError) return authError;

  const { collection } = await context.params;
  if (!isValidCollection(collection)) {
    return NextResponse.json({ error: "Unknown collection." }, { status: 404 });
  }

  try {
    const payload = (await request.json()) as Record<string, unknown>;
    const now = new Date().toISOString();
    const record = {
      ...payload,
      id: typeof payload.id === "string" && payload.id ? payload.id : generateId(collection.slice(0, 3)),
      createdAt: typeof payload.createdAt === "string" ? payload.createdAt : now,
      updatedAt: now,
    };

    await mutateDb((db) => {
      (db[collection] as unknown as Record<string, unknown>[]).unshift(record);
    });

    return NextResponse.json({ ok: true, item: record }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }
}

export async function PUT(
  request: Request,
  context: { params: Promise<{ collection: string }> }
) {
  const authError = await requireAuth();
  if (authError) return authError;

  const { collection } = await context.params;
  if (!isValidCollection(collection)) {
    return NextResponse.json({ error: "Unknown collection." }, { status: 404 });
  }

  try {
    const payload = (await request.json()) as Record<string, unknown>;
    const id = typeof payload.id === "string" ? payload.id : "";
    if (!id) {
      return NextResponse.json({ error: "Missing record id." }, { status: 400 });
    }

    let updated: Record<string, unknown> | null = null;
    await mutateDb((db) => {
      const list = db[collection] as unknown as Record<string, unknown>[];
      const idx = list.findIndex((item) => item.id === id);
      if (idx >= 0) {
        updated = { ...list[idx], ...payload, id, updatedAt: new Date().toISOString() };
        list[idx] = updated;
      }
    });

    if (!updated) {
      return NextResponse.json({ error: "Record not found." }, { status: 404 });
    }
    return NextResponse.json({ ok: true, item: updated });
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }
}

export async function DELETE(
  request: Request,
  context: { params: Promise<{ collection: string }> }
) {
  const authError = await requireAuth();
  if (authError) return authError;

  const { collection } = await context.params;
  if (!isValidCollection(collection)) {
    return NextResponse.json({ error: "Unknown collection." }, { status: 404 });
  }

  const url = new URL(request.url);
  const id = url.searchParams.get("id");
  if (!id) {
    return NextResponse.json({ error: "Missing ?id query parameter." }, { status: 400 });
  }

  let removed = false;
  await mutateDb((db) => {
    const list = db[collection] as unknown as Record<string, unknown>[];
    const before = list.length;
    const filtered = list.filter((item) => item.id !== id);
    removed = filtered.length < before;
    (db[collection] as unknown as Record<string, unknown>[]) = filtered;
  });

  if (!removed) {
    return NextResponse.json({ error: "Record not found." }, { status: 404 });
  }
  return NextResponse.json({ ok: true, deletedId: id });
}
