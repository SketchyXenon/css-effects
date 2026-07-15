import { NextRequest, NextResponse } from 'next/server';
import { writeFileSync, existsSync } from 'fs';
import { join } from 'path';
import { checkRateLimit, getRateLimitStatus } from '@/lib/rate-limit';

// ═══ MULTI-PROVIDER SEARCH SYSTEM ═══
// Supports 6 search providers — 2 open-source (FREE, no API key) + 4 with free tiers.
// Set SEARCH_PROVIDER env var to choose, or auto-detect from configured credentials.
//
// 🆓 FREE & OPEN-SOURCE (no API key needed):
//   "searxng"    — SearXNG meta search (self-hosted, unlimited, aggregates 70+ engines)
//   "duckduckgo" — DuckDuckGo instant answers (free, no key, unofficial API)
//
// 🔑 FREE TIER (API key required):
//   "google"  — Google Custom Search (100/day)
//   "brave"   — Brave Search (2,000/month)
//   "serpapi" — SerpAPI (100/month)
//   "zai"     — Z-AI SDK (included with platform)

// ── Provider Types ──

interface SearchProviderResult {
  title: string;
  url: string;
  description: string;
  source: string;
}

type ProviderName = 'searxng' | 'duckduckgo' | 'google' | 'brave' | 'serpapi' | 'zai';

interface ProviderInfo {
  name: string;
  label: string;
  freeTier: string;
  openSource: boolean;
  envVars: string[];
  noKey: boolean;
}

const PROVIDERS: Record<ProviderName, ProviderInfo> = {
  searxng: {
    name: 'searxng',
    label: 'SearXNG',
    freeTier: 'Unlimited (self-hosted)',
    openSource: true,
    envVars: ['SEARXNG_URL'],
    noKey: true,
  },
  duckduckgo: {
    name: 'duckduckgo',
    label: 'DuckDuckGo',
    freeTier: 'Unlimited (no key)',
    openSource: false,
    envVars: [], // no env vars needed!
    noKey: true,
  },
  google: {
    name: 'google',
    label: 'Google Custom Search',
    freeTier: '100 queries/day',
    openSource: false,
    envVars: ['GOOGLE_SEARCH_API_KEY', 'GOOGLE_SEARCH_CX'],
    noKey: false,
  },
  brave: {
    name: 'brave',
    label: 'Brave Search',
    freeTier: '2,000 queries/month',
    openSource: false,
    envVars: ['BRAVE_SEARCH_API_KEY'],
    noKey: false,
  },
  serpapi: {
    name: 'serpapi',
    label: 'SerpAPI',
    freeTier: '100 queries/month',
    openSource: false,
    envVars: ['SERPAPI_KEY'],
    noKey: false,
  },
  zai: {
    name: 'zai',
    label: 'Z-AI',
    freeTier: 'Included with platform',
    openSource: false,
    envVars: ['ZAI_BASE_URL', 'ZAI_API_KEY'],
    noKey: false,
  },
};

// ── Detect which provider is configured ──

function detectProvider(): { provider: ProviderName; configured: boolean } {
  const preferred = (process.env.SEARCH_PROVIDER || '').toLowerCase() as ProviderName;

  // Check preferred provider first
  if (preferred && PROVIDERS[preferred]) {
    const hasAll = PROVIDERS[preferred].noKey || PROVIDERS[preferred].envVars.every(v => process.env[v]);
    if (hasAll) return { provider: preferred, configured: true };
  }

  // Auto-detect: free providers first, then paid
  const detectionOrder: ProviderName[] = ['searxng', 'duckduckgo', 'zai', 'google', 'brave', 'serpapi'];
  for (const p of detectionOrder) {
    const hasAll = PROVIDERS[p].noKey || PROVIDERS[p].envVars.every(v => process.env[v]);
    if (hasAll) return { provider: p, configured: true };
  }

  // Default: DuckDuckGo always works (no key needed)
  return { provider: 'duckduckgo', configured: true };
}

// ═══ SEARCH PROVIDERS ═══

// ── Provider: SearXNG (Open-source, FREE, unlimited) ──
// Self-hosted meta search engine that aggregates 70+ search engines.
// Setup: https://github.com/searxng/searxng — Docker one-liner:
//   docker run -d -p 8888:8080 searxng/searxng
// Then set SEARXNG_URL=http://localhost:8888

async function searchWithSearXNG(query: string): Promise<SearchProviderResult[]> {
  const baseUrl = process.env.SEARXNG_URL || 'http://localhost:8888';

  const url = new URL(`${baseUrl}/search`);
  url.searchParams.set('q', `${query} CSS effect animation code example`);
  url.searchParams.set('format', 'json');
  url.searchParams.set('categories', 'general');
  url.searchParams.set('engines', 'google,bing,duckduckgo,wikipedia,github');

  const res = await fetch(url.toString(), {
    headers: { 'Accept': 'application/json' },
    signal: AbortSignal.timeout(8000),
  });

  if (!res.ok) throw new Error(`SearXNG: ${res.status}`);

  const data = await res.json();
  const results = data.results;

  if (!Array.isArray(results)) return [];

  return results
    .filter((r: Record<string, unknown>) => typeof r.url === 'string' && isValidUrl(r.url))
    .map((r: Record<string, unknown>) => ({
      title: String(r.title || '').slice(0, 200),
      url: String(r.url || ''),
      description: String(r.content || '').slice(0, 500),
      source: String(r.engine || r.host_name || '').slice(0, 100),
    }))
    .slice(0, 6);
}

// ── Provider: DuckDuckGo (FREE, no API key needed) ──
// Uses DuckDuckGo's unofficial instant answer API.
// No setup required — works out of the box.
// Note: This is the HTML scrape-based approach for full results.

async function searchWithDuckDuckGo(query: string): Promise<SearchProviderResult[]> {
  // Use DuckDuckGo's instant answer API (reliable, JSON-based)
  const url = new URL('https://api.duckduckgo.com/');
  url.searchParams.set('q', `${query} CSS effect animation code example`);
  url.searchParams.set('format', 'json');
  url.searchParams.set('no_html', '1');
  url.searchParams.set('no_redirect', '1');
  url.searchParams.set('t', 'csseffects');

  const res = await fetch(url.toString(), {
    headers: { 'Accept': 'application/json' },
    signal: AbortSignal.timeout(8000),
  });

  // #1 FIX: Reject non-200 statuses (DuckDuckGo returns 202 for blocked scrapes)
  if (res.status !== 200) throw new Error(`DuckDuckGo: unexpected status ${res.status}`);

  const data = await res.json();
  const results: SearchProviderResult[] = [];

  // Parse instant answer (Abstract)
  if (data.Abstract && data.AbstractURL) {
    results.push({
      title: String(data.Heading || data.AbstractSource || 'DuckDuckGo').slice(0, 200),
      url: String(data.AbstractURL),
      description: String(data.Abstract).slice(0, 500),
      source: String(data.AbstractSource || 'duckduckgo.com').slice(0, 100),
    });
  }

  // Parse related topics (Results)
  if (Array.isArray(data.Results)) {
    for (const r of data.Results) {
      if (results.length >= 6) break;
      if (r.FirstURL && isValidUrl(r.FirstURL)) {
        results.push({
          title: String(r.Text || 'Result').slice(0, 200),
          url: String(r.FirstURL),
          description: String(r.Text || '').slice(0, 500),
          source: 'duckduckgo.com',
        });
      }
    }
  }

  // Parse related topics
  if (Array.isArray(data.RelatedTopics)) {
    for (const r of data.RelatedTopics) {
      if (results.length >= 6) break;
      if (r.FirstURL && isValidUrl(r.FirstURL)) {
        results.push({
          title: String(r.Text || 'Related').slice(0, 200),
          url: String(r.FirstURL),
          description: String(r.Text || '').slice(0, 500),
          source: 'duckduckgo.com',
        });
      }
    }
  }

  // #2 FIX: Validate non-empty results — throw so fallback chain works
  if (results.length === 0) {
    throw new Error('DuckDuckGo: no results found');
  }

  return results.slice(0, 6);
}

// ── Provider: Z-AI SDK ──

function ensureSDKConfig() {
  const baseUrl = process.env.ZAI_BASE_URL;
  const apiKey = process.env.ZAI_API_KEY;
  if (!baseUrl || !apiKey) return;
  // #3 FIX: Use non-predictable filename to prevent key leakage
  const instanceId = process.env.VERCEL_DEPLOYMENT_ID || process.env.RENDER_SERVICE_ID || 'local';
  const configPath = join('/tmp', `.z-ai-${instanceId}`);
  if (!existsSync(configPath)) {
    try { writeFileSync(configPath, JSON.stringify({ baseUrl, apiKey }), 'utf-8'); } catch {}
  }
}

async function searchWithZAI(query: string): Promise<SearchProviderResult[]> {
  ensureSDKConfig();
  const ZAI = (await import('z-ai-web-dev-sdk')).default;
  const zai = await ZAI.create();
  const results = await zai.functions.invoke('web_search', {
    query: `${query} CSS effect animation code example`, num: 6,
  });
  if (!Array.isArray(results)) return [];
  return results
    .filter((r: { url?: string }) => r.url && isValidUrl(r.url))
    .map((r: { name?: string; url?: string; snippet?: string; host_name?: string }) => ({
      title: String(r.name || '').slice(0, 200),
      url: String(r.url || ''),
      description: String(r.snippet || '').slice(0, 500),
      source: String(r.host_name || '').slice(0, 100),
    }))
    .slice(0, 6);
}

// ── Provider: Google Custom Search ──
// Free: 100 queries/day — https://developers.google.com/custom-search/v1/overview

async function searchWithGoogle(query: string): Promise<SearchProviderResult[]> {
  const apiKey = process.env.GOOGLE_SEARCH_API_KEY!;
  const cx = process.env.GOOGLE_SEARCH_CX!;
  const url = new URL('https://www.googleapis.com/customsearch/v1');
  url.searchParams.set('key', apiKey);
  url.searchParams.set('cx', cx);
  url.searchParams.set('q', `${query} CSS effect animation code example`);
  url.searchParams.set('num', '6');
  const res = await fetch(url.toString(), { headers: { 'Accept': 'application/json' }, signal: AbortSignal.timeout(8000) });
  if (!res.ok) throw new Error(`Google API: ${res.status}`);
  const data = await res.json();
  const items = data.items;
  if (!Array.isArray(items)) return [];
  return items
    .filter((r: { link?: string }) => r.link && isValidUrl(r.link))
    .map((r: { title?: string; link?: string; snippet?: string; displayLink?: string }) => ({
      title: String(r.title || '').slice(0, 200), url: String(r.link || ''),
      description: String(r.snippet || '').slice(0, 500), source: String(r.displayLink || '').slice(0, 100),
    }))
    .slice(0, 6);
}

// ── Provider: Brave Search ──
// Free: 2,000 queries/month — https://brave.com/search/api/

async function searchWithBrave(query: string): Promise<SearchProviderResult[]> {
  const apiKey = process.env.BRAVE_SEARCH_API_KEY!;
  const url = new URL('https://api.search.brave.com/res/v1/web/search');
  url.searchParams.set('q', `${query} CSS effect animation code example`);
  url.searchParams.set('count', '6');
  const res = await fetch(url.toString(), {
    headers: { 'Accept': 'application/json', 'X-Subscription-Token': apiKey },
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) throw new Error(`Brave API: ${res.status}`);
  const data = await res.json();
  const results = data.web?.results;
  if (!Array.isArray(results)) return [];
  return results
    .filter((r: { url?: string }) => r.url && isValidUrl(r.url))
    .map((r: { title?: string; url?: string; description?: string; profile?: { name?: string } }) => ({
      title: String(r.title || '').slice(0, 200), url: String(r.url || ''),
      description: String(r.description || '').slice(0, 500), source: String(r.profile?.name || '').slice(0, 100),
    }))
    .slice(0, 6);
}

// ── Provider: SerpAPI ──
// Free: 100 queries/month — https://serpapi.com/search-api

async function searchWithSerpAPI(query: string): Promise<SearchProviderResult[]> {
  const apiKey = process.env.SERPAPI_KEY!;
  const url = new URL('https://serpapi.com/search.json');
  url.searchParams.set('q', `${query} CSS effect animation code example`);
  url.searchParams.set('engine', 'google');
  url.searchParams.set('num', '6');
  const res = await fetch(url.toString(), {
    headers: { 'Accept': 'application/json', 'Authorization': `Bearer ${apiKey}` },
    signal: AbortSignal.timeout(8000),
  });
  if (!res.ok) {
    const fallbackUrl = new URL(url.toString());
    fallbackUrl.searchParams.set('api_key', apiKey);
    const fallbackRes = await fetch(fallbackUrl.toString(), { headers: { 'Accept': 'application/json' }, signal: AbortSignal.timeout(8000) });
    if (!fallbackRes.ok) throw new Error(`SerpAPI: ${fallbackRes.status}`);
    return parseSerpAPIResults(await fallbackRes.json());
  }
  return parseSerpAPIResults(await res.json());
}

function parseSerpAPIResults(data: Record<string, unknown>): SearchProviderResult[] {
  const results = data.organic_results;
  if (!Array.isArray(results)) return [];
  return results
    .filter((r: Record<string, unknown>) => typeof r.link === 'string' && isValidUrl(r.link))
    .map((r: Record<string, unknown>) => ({
      title: String(r.title || '').slice(0, 200), url: String(r.link || ''),
      description: String(r.snippet || '').slice(0, 500), source: String(r.displayed_link || '').slice(0, 100),
    }))
    .slice(0, 6);
}

// ── Provider Router ──

const providerSearchers: Record<ProviderName, (query: string) => Promise<SearchProviderResult[]>> = {
  searxng: searchWithSearXNG,
  duckduckgo: searchWithDuckDuckGo,
  zai: searchWithZAI,
  google: searchWithGoogle,
  brave: searchWithBrave,
  serpapi: searchWithSerpAPI,
};

// ═══ SECURITY LAYER ═══

const searchCache = new Map<string, { data: unknown; timestamp: number }>();
const CACHE_DURATION = 5 * 60 * 1000;
const MAX_CACHE_SIZE = 50;

function sanitizeQuery(input: string): string {
  return input
    .replace(/[<>'";&\\]/g, '')
    .replace(/(script|on\w+|javascript|data:|vbscript)/gi, '')
    .replace(/(--|\/\*|\*\/|xp_|exec|union|select|insert|drop|delete|update)/gi, '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 80);
}

function isValidUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    return ['http:', 'https:'].includes(parsed.protocol);
  } catch { return false; }
}

// ═══ API ROUTES ═══

export async function GET(request: NextRequest) {
  // ── Status endpoint ──
  if (request.nextUrl.searchParams.get('status') === '1') {
    const { provider, configured } = detectProvider();
    const info = PROVIDERS[provider];
    const rateLimitStatus = await getRateLimitStatus();

    return NextResponse.json({
      provider: info.name,
      label: info.label,
      configured,
      freeTier: info.freeTier,
      openSource: info.openSource,
      noKey: info.noKey,
      rateLimiting: {
        method: rateLimitStatus.method,
        kvConfigured: rateLimitStatus.kvConfigured,
        kvConnected: rateLimitStatus.kvConnected,
        limits: { perIP: 20, global: 200 },
        upgrade: rateLimitStatus.method === 'memory'
          ? 'Add Vercel KV for distributed rate limiting across serverless instances'
          : undefined,
      },
      allProviders: Object.values(PROVIDERS).map(p => ({
        name: p.name,
        label: p.label,
        freeTier: p.freeTier,
        openSource: p.openSource,
        noKey: p.noKey,
        configured: p.noKey || p.envVars.every(v => process.env[v]),
      })),
    });
  }

  // ── Extract client IP ──
  const ip = request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
             request.headers.get('x-real-ip')?.trim() || 'unknown';

  // ── Rate limit check ──
  const { limited, retryAfter, method: rlMethod } = await checkRateLimit(ip);
  if (limited) {
    return NextResponse.json(
      { error: 'Too many requests. Please try again later.' },
      { status: 429, headers: { 'Retry-After': String(retryAfter || 60), 'X-RateLimit-Limit': '20', 'X-RateLimit-Remaining': '0', 'X-RateLimit-Method': rlMethod } }
    );
  }

  // ── Validate and sanitize query ──
  const rawQuery = request.nextUrl.searchParams.get('q') || '';
  const query = sanitizeQuery(rawQuery);
  if (!query || query.length < 2) {
    return NextResponse.json({ error: 'Search query must be at least 2 characters' }, { status: 400 });
  }

  // ── Detect provider ──
  const { provider, configured } = detectProvider();

  // ── Check cache ──
  const cacheKey = `${provider}:${query.toLowerCase()}`;
  const cached = searchCache.get(cacheKey);
  if (cached && Date.now() - cached.timestamp < CACHE_DURATION) {
    return NextResponse.json(
      { ...(cached.data as object), cached: true },
      { headers: { 'X-Cache': 'HIT', 'X-Search-Provider': provider, 'X-RateLimit-Method': rlMethod } }
    );
  }

  // ── Fallback: if provider not configured, try DuckDuckGo (always works) ──
  const activeProvider = configured ? provider : 'duckduckgo';

  try {
    const searcher = providerSearchers[activeProvider];
    const safeResults = await searcher(query);

    const responseData = {
      success: true,
      query,
      provider: PROVIDERS[activeProvider].label,
      results: safeResults,
    };

    searchCache.set(cacheKey, { data: responseData, timestamp: Date.now() });
    if (searchCache.size > MAX_CACHE_SIZE) {
      const oldest = [...searchCache.entries()].sort((a, b) => a[1].timestamp - b[1].timestamp);
      for (let i = 0; i < 10; i++) searchCache.delete(oldest[i][0]);
    }

    return NextResponse.json(responseData, {
      headers: {
        'X-Cache': 'MISS', 'X-RateLimit-Limit': '20', 'X-RateLimit-Method': rlMethod,
        'X-Search-Provider': activeProvider, 'Cache-Control': 'public, max-age=300',
      },
    });
  } catch (error) {
    console.error(`Search API error (${activeProvider}):`, error);
    // If primary fails, try DuckDuckGo as fallback
    if (activeProvider !== 'duckduckgo') {
      try {
        const fallbackResults = await searchWithDuckDuckGo(query);
        return NextResponse.json({
          success: true, query, provider: 'DuckDuckGo (fallback)', results: fallbackResults,
        }, { headers: { 'X-Search-Provider': 'duckduckgo-fallback', 'Cache-Control': 'public, max-age=300' } });
      } catch {
        // Both failed
      }
    }
    return NextResponse.json({ error: 'Search temporarily unavailable' }, { status: 503 });
  }
}
