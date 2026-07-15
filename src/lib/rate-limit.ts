// ═══ HYBRID RATE LIMITER ═══
// Uses Vercel KV (Redis) when configured for strict distributed rate limiting.
// Falls back to in-memory when KV is not set up (best-effort on serverless).
//
// Setup: Add Vercel KV store to your project → https://vercel.com/docs/kv
// Or set KV_REST_API_URL + KV_REST_API_TOKEN env vars (Upstash compatible)
//
// Free tier: 3,000 commands/day on Vercel Hobby plan — more than enough
// for rate limiting checks.

import { kv } from '@vercel/kv';

// ── Configuration ──

const RATE_WINDOW = 60 * 1000; // 1 minute sliding window
const RATE_MAX = 20; // max 20 requests per minute per IP
const GLOBAL_RATE_MAX = 200; // max 200 requests per minute globally

// ── Detect if KV is available ──
// #7 FIX: Added TTL to KV availability cache — re-checks every 60s

let kvAvailable: boolean | null = null;
let kvCheckedAt = 0;
const KV_CACHE_TTL = 60_000; // re-check every 60s

async function isKVAvailable(): Promise<boolean> {
  if (kvAvailable !== null && Date.now() - kvCheckedAt < KV_CACHE_TTL) return kvAvailable;
  try {
    await kv.ping();
    kvAvailable = true;
  } catch {
    kvAvailable = false;
  }
  kvCheckedAt = Date.now();
  return kvAvailable;
}

// ── In-Memory Fallback ──

const memoryRateStore = new Map<string, { timestamps: number[] }>();
let memoryGlobalCount = 0;
let memoryGlobalReset = Date.now() + 60_000;

function memoryRateLimit(ip: string): { limited: boolean; retryAfter?: number } {
  const now = Date.now();

  // Global check
  if (now > memoryGlobalReset) {
    memoryGlobalCount = 1;
    memoryGlobalReset = now + 60_000;
  } else {
    memoryGlobalCount++;
    if (memoryGlobalCount > GLOBAL_RATE_MAX) {
      return { limited: true, retryAfter: Math.ceil((memoryGlobalReset - now) / 1000) };
    }
  }

  // Per-IP sliding window
  const entry = memoryRateStore.get(ip) || { timestamps: [] };
  entry.timestamps = entry.timestamps.filter((t) => now - t < RATE_WINDOW);

  if (entry.timestamps.length >= RATE_MAX) {
    memoryRateStore.set(ip, entry);
    const oldest = entry.timestamps[0];
    return { limited: true, retryAfter: Math.ceil((oldest + RATE_WINDOW - now) / 1000) };
  }

  entry.timestamps.push(now);
  memoryRateStore.set(ip, entry);
  return { limited: false };
}

// #11 FIX: Lowered prune threshold from 5000 to 500
function pruneMemoryStore() {
  const now = Date.now();
  if (memoryRateStore.size > 500) {
    for (const [ip, entry] of memoryRateStore) {
      entry.timestamps = entry.timestamps.filter((t) => now - t < RATE_WINDOW);
      if (entry.timestamps.length === 0) memoryRateStore.delete(ip);
    }
  }
}

// ── Vercel KV Rate Limiting (Distributed) ──

async function kvRateLimit(ip: string): Promise<{ limited: boolean; retryAfter?: number }> {
  const now = Date.now();
  const windowStart = now - RATE_WINDOW;

  // Use Redis sorted sets for sliding window
  const key = `ratelimit:${ip}`;
  const globalKey = 'ratelimit:global';

  // ── Global rate limit ──
  const globalCount = await kv.incr(globalKey);
  if (globalCount === 1) {
    await kv.expire(globalKey, 60);
  }
  if (globalCount > GLOBAL_RATE_MAX) {
    const ttl = await kv.ttl(globalKey);
    return { limited: true, retryAfter: Math.max(ttl, 1) };
  }

  // ── Per-IP sliding window ──
  await kv.zremrangebyscore(key, 0, windowStart);

  const count = await kv.zcard(key);

  if (count >= RATE_MAX) {
    const oldest = await kv.zrange(key, 0, 0, { withScores: true });
    const oldestTime = Array.isArray(oldest) && oldest.length > 1
      ? Number((oldest as [string, number])[1])
      : now;
    const retryAfter = Math.ceil((oldestTime + RATE_WINDOW - now) / 1000);

    await kv.expire(key, 120);
    return { limited: true, retryAfter: Math.max(retryAfter, 1) };
  }

  await kv.zadd(key, { score: now, member: `${now}:${Math.random().toString(36).slice(2)}` });
  await kv.expire(key, 120);

  return { limited: false };
}

// ── Hybrid Rate Limiter (Main Export) ──

export async function checkRateLimit(ip: string): Promise<{
  limited: boolean;
  retryAfter?: number;
  method: 'kv' | 'memory';
}> {
  const useKV = await isKVAvailable();

  if (useKV) {
    try {
      const result = await kvRateLimit(ip);
      return { ...result, method: 'kv' };
    } catch {
      // KV failed — fall back to memory
      const result = memoryRateLimit(ip);
      pruneMemoryStore();
      return { ...result, method: 'memory' };
    }
  }

  const result = memoryRateLimit(ip);
  pruneMemoryStore();
  return { ...result, method: 'memory' };
}

// ── Status Check (for UI/admin) ──

export async function getRateLimitStatus(): Promise<{
  method: 'kv' | 'memory';
  kvConfigured: boolean;
  kvConnected: boolean;
}> {
  const useKV = await isKVAvailable();
  const hasEnvVars = !!(process.env.KV_REST_API_URL && process.env.KV_REST_API_TOKEN);

  return {
    method: useKV ? 'kv' : 'memory',
    kvConfigured: hasEnvVars,
    kvConnected: useKV,
  };
}
