import { createHash } from "node:crypto";
import { sql } from "./db";

const WINDOW_MS = 15 * 60 * 1000;
const MAX_REQUESTS = 5;

/** In-memory fallback for when the database is unavailable. */
const memory = new Map<string, number[]>();

function memoryLimit(ipHash: string) {
  const now = Date.now();
  const hits = (memory.get(ipHash) ?? []).filter((t) => now - t < WINDOW_MS);
  if (hits.length >= MAX_REQUESTS) return { allowed: false, remaining: 0 };
  hits.push(now);
  memory.set(ipHash, hits);
  return { allowed: true, remaining: MAX_REQUESTS - hits.length };
}

export async function checkQuoteRateLimit(ip: string): Promise<{
  allowed: boolean;
  remaining: number;
}> {
  const ipHash = createHash("sha256").update(ip || "unknown").digest("hex");
  try {
    return await dbLimit(ipHash);
  } catch (error) {
    console.warn("rate_limit_db_unavailable", error instanceof Error ? error.message : "unknown");
    return memoryLimit(ipHash);
  }
}

async function dbLimit(ipHash: string): Promise<{ allowed: boolean; remaining: number }> {
  const cutoff = new Date(Date.now() - WINDOW_MS).toISOString();

  await sql(`DELETE FROM quote_rate_limits WHERE created_at < $1`, [cutoff]);

  const rows = await sql<{ count: string }>(
    `SELECT COUNT(*)::text AS count FROM quote_rate_limits WHERE ip_hash = $1 AND created_at >= $2`,
    [ipHash, cutoff],
  );
  const count = Number(rows[0]?.count ?? 0);

  if (count >= MAX_REQUESTS) {
    return { allowed: false, remaining: 0 };
  }

  await sql(`INSERT INTO quote_rate_limits (ip_hash) VALUES ($1)`, [ipHash]);
  return { allowed: true, remaining: MAX_REQUESTS - count - 1 };
}
