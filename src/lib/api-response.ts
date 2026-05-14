import { NextResponse } from "next/server";
import { z } from "zod";

export function ok<T>(data: T, init?: ResponseInit) {
  return NextResponse.json({ data }, init);
}

export function fail(message: string, status = 400, details?: unknown) {
  return NextResponse.json({ error: { message, details } }, { status });
}

export async function parseJson<TSchema extends z.ZodType>(
  request: Request,
  schema: TSchema,
) {
  const body = await request.json().catch(() => null);
  return schema.safeParse(body);
}
