# CSS Effects Library — Setup & Configuration Guide

Complete guide to configure, deploy, and customize the CSS Effects Library.

---

## Table of Contents

1. [Quick Start (Zero Config)](#1-quick-start-zero-config)
2. [Search Providers](#2-search-providers)
3. [Rate Limiting](#3-rate-limiting)
4. [Security Headers](#4-security-headers)
5. [Vercel Deployment](#5-vercel-deployment)
6. [Customization](#6-customization)
7. [Environment Variables Reference](#7-environment-variables-reference)

---

## 1. Quick Start (Zero Config)

The app works out of the box — **no environment variables required**.

```bash
# Clone the repo
git clone <your-repo-url>
cd css-effects-library

# Install dependencies
bun install

# Start development server
bun run dev

# Open in browser
# → http://localhost:3000
```

**What works without any config:**
- ✅ All 37 CSS effects with live demos
- ✅ Copy-to-clipboard for CSS code
- ✅ Category filtering & search
- ✅ Web search (DuckDuckGo — free, no key)
- ✅ In-memory rate limiting
- ✅ Security headers (CSP, HSTS, etc.)

---

## 2. Search Providers

The web search feature supports 6 providers. DuckDuckGo works by default.
Set `SEARCH_PROVIDER` to choose, or it auto-detects from available credentials.

### Priority Order (Auto-Detection)

```
SearXNG → DuckDuckGo → Z-AI → Google → Brave → SerpAPI
```

---

### Option A: DuckDuckGo (Default — No Setup)

| Detail | Value |
|--------|-------|
| **Cost** | Free forever |
| **API key** | Not needed |
| **Setup** | None — works out of the box |
| **Env vars** | None |
| **Quality** | Good for general CSS queries |
| **Limit** | Unlimited (rate-limited server-side: 20/min per IP) |

No configuration needed. If no `SEARCH_PROVIDER` is set and no other provider has credentials, DuckDuckGo is used automatically.

---

### Option B: SearXNG (Recommended — Best Quality)

| Detail | Value |
|--------|-------|
| **Cost** | Free forever |
| **API key** | Not needed |
| **Setup** | Self-hosted (Docker one-liner) |
| **Env vars** | `SEARXNG_URL` |
| **Quality** | ★★★★★ Best — aggregates 70+ search engines |
| **Limit** | Unlimited |

**Step-by-step setup:**

```bash
# 1. Run SearXNG with Docker
docker run -d \
  --name searxng \
  -p 8888:8080 \
  -e SEARXNG_BASE_URL=http://localhost:8888 \
  searxng/searxng

# 2. Verify it's running
curl http://localhost:8888/search?q=test&format=json

# 3. Set environment variable
# In .env.local:
SEARCH_PROVIDER=searxng
SEARXNG_URL=http://localhost:8888
```

**For production (Vercel + external SearXNG):**

Deploy SearXNG to a cloud host, then set the URL:

| Host | Command |
|------|---------|
| **Railway** | `railway init` → connect SearXNG repo → deploy |
| **Fly.io** | `fly launch` from SearXNG repo |
| **VPS** | `docker run -d -p 8888:8080 searxng/searxng` |

Then on Vercel, set:
```
SEARCH_PROVIDER=searxng
SEARXNG_URL=https://your-searxng-instance.railway.app
```

**With Docker Compose (recommended for development):**

```yaml
# docker-compose.yml
version: '3'
services:
  searxng:
    image: searxng/searxng
    ports:
      - "8888:8080"
    environment:
      - SEARXNG_BASE_URL=http://localhost:8888
```

```bash
docker compose up -d
```

---

### Option C: Google Custom Search

| Detail | Value |
|--------|-------|
| **Cost** | Free tier: 100 queries/day |
| **Setup** | ~5 minutes |
| **Env vars** | `GOOGLE_SEARCH_API_KEY`, `GOOGLE_SEARCH_CX` |

**Step-by-step setup:**

1. **Create API Key**
   - Go to [Google Cloud Console](https://console.cloud.google.com/)
   - Create a new project (or select existing)
   - Navigate to **APIs & Services → Credentials**
   - Click **Create Credentials → API Key**
   - Copy the key

2. **Enable Custom Search API**
   - Go to **APIs & Services → Library**
   - Search for "Custom Search API"
   - Click **Enable**

3. **Create Custom Search Engine**
   - Go to [Programmable Search Engine](https://cse.google.com/cse/all)
   - Click **Add** to create a new search engine
   - Under "Sites to search", select **Search the entire web**
   - Click **Create**
   - Copy the **Search Engine ID** (this is your CX)

4. **Set environment variables**
   ```
   SEARCH_PROVIDER=google
   GOOGLE_SEARCH_API_KEY=AIzaSy...your-key
   GOOGLE_SEARCH_CX=a1b2c3...your-cx
   ```

---

### Option D: Brave Search

| Detail | Value |
|--------|-------|
| **Cost** | Free tier: 2,000 queries/month |
| **Setup** | ~2 minutes |
| **Env vars** | `BRAVE_SEARCH_API_KEY` |

**Step-by-step setup:**

1. Go to [Brave Search API](https://brave.com/search/api/)
2. Click **Get Started** (Free plan)
3. Sign up / Log in
4. Copy your API key from the dashboard
5. Set environment variable:
   ```
   SEARCH_PROVIDER=brave
   BRAVE_SEARCH_API_KEY=BSA...your-key
   ```

---

### Option E: SerpAPI

| Detail | Value |
|--------|-------|
| **Cost** | Free tier: 100 queries/month |
| **Setup** | ~2 minutes |
| **Env vars** | `SERPAPI_KEY` |

**Step-by-step setup:**

1. Go to [SerpAPI](https://serpapi.com/search-api)
2. Sign up for free account
3. Copy your API key from the dashboard
4. Set environment variable:
   ```
   SEARCH_PROVIDER=serpapi
   SERPAPI_KEY=your-key
   ```

---

### Option F: Z-AI SDK

| Detail | Value |
|--------|-------|
| **Cost** | Included with Z-AI platform |
| **Setup** | Set credentials |
| **Env vars** | `ZAI_BASE_URL`, `ZAI_API_KEY` |

**Step-by-step setup:**

1. Get your Z-AI platform credentials
2. Set environment variables:
   ```
   SEARCH_PROVIDER=zai
   ZAI_BASE_URL=https://your-api-url/v1
   ZAI_API_KEY=your-api-key
   ```

The SDK config file is auto-created in `/tmp` on serverless — no manual file management needed.

---

### Fallback Behavior

If your primary search provider fails, the system automatically falls back:

```
Your Provider → DuckDuckGo (always works) → Error message
```

This means even if you configure Google and it hits the daily limit, users still get results from DuckDuckGo.

---

## 3. Rate Limiting

Two modes available: **In-Memory** (default) and **Vercel KV** (production).

### In-Memory (Default — No Setup)

| Detail | Value |
|--------|-------|
| **Cost** | Free |
| **Setup** | None |
| **Effectiveness** | Best-effort on serverless (per-instance) |
| **Limits** | 20 req/min per IP, 200 req/min global |

Works out of the box. On Vercel, each serverless function instance has separate memory, so rate limiting is approximate.

### Vercel KV (Production — Recommended)

| Detail | Value |
|--------|-------|
| **Cost** | Free: 3,000 commands/day (Hobby plan) |
| **Setup** | 2 clicks on Vercel |
| **Effectiveness** | Strict distributed rate limiting across all instances |
| **Limits** | Same: 20 req/min per IP, 200 req/min global |

**Step-by-step setup:**

1. Go to your **Vercel Dashboard**
2. Select your project
3. Click **Storage** tab
4. Click **Create Database**
5. Select **KV (Redis)**
6. Click **Continue** → **Create**
7. Click **Connect to Project** — env vars are auto-set

That's it. The app auto-detects KV and switches from in-memory to distributed rate limiting.

**Manual setup (if not using Vercel's auto-connect):**

```
KV_REST_API_URL=https://your-kv-instance.upstash.io
KV_REST_API_TOKEN=your-token
```

---

## 4. Security Headers

All security headers are pre-configured in `next.config.ts`. No setup required.

| Header | Value | Purpose |
|--------|-------|---------|
| `Content-Security-Policy` | Strict CSP with frame-ancestors none | Prevents XSS, clickjacking |
| `Strict-Transport-Security` | max-age=31536000; includeSubDomains | Forces HTTPS |
| `X-Frame-Options` | DENY | Prevents iframe embedding |
| `X-Content-Type-Options` | nosniff | Prevents MIME sniffing |
| `X-XSS-Protection` | 1; mode=block | XSS filter |
| `Referrer-Policy` | strict-origin-when-cross-origin | Limits referrer leakage |
| `Permissions-Policy` | All sensitive APIs disabled | Blocks camera, mic, etc. |
| `X-Permitted-Cross-Domain-Policies` | none | Prevents cross-domain data access |

**API-specific headers** (auto-applied to `/api/*`):
- `Cache-Control: no-store` — prevents caching of API responses
- `Pragma: no-cache` — HTTP/1.0 fallback

**To modify**: Edit `next.config.ts` → `securityHeaders` array.

---

## 5. Vercel Deployment

### One-Click Deploy

1. Push your code to GitHub
2. Go to [vercel.com/new](https://vercel.com/new)
3. Import your repository
4. Click **Deploy**

### Environment Variables on Vercel

After deploying, go to **Settings → Environment Variables** and add:

**Minimum (DuckDuckGo — works with zero vars):**
```
# Nothing needed — DuckDuckGo is the default
```

**Recommended (SearXNG + KV):**
```
SEARCH_PROVIDER=searxng
SEARXNG_URL=https://your-searxng-instance.railway.app
# KV_REST_API_URL → auto-set when you connect KV storage
# KV_REST_API_TOKEN → auto-set when you connect KV storage
```

**Full setup (all providers):**
```
SEARCH_PROVIDER=searxng
SEARXNG_URL=https://your-searxng-instance.railway.app
ZAI_BASE_URL=https://your-api-url/v1
ZAI_API_KEY=your-zai-key
GOOGLE_SEARCH_API_KEY=your-google-key
GOOGLE_SEARCH_CX=your-google-cx
BRAVE_SEARCH_API_KEY=your-brave-key
SERPAPI_KEY=your-serpapi-key
KV_REST_API_URL=https://your-kv.upstash.io
KV_REST_API_TOKEN=your-kv-token
```

### GitHub Push Checklist

```bash
# 1. Verify build passes locally
bun run lint
npx next build

# 2. Initialize git (if not already)
git init
git add .
git commit -m "CSS Effects Library - production ready"

# 3. Add remote and push
git remote add origin https://github.com/your-username/css-effects-library.git
git branch -M main
git push -u origin main

# 4. Import on Vercel
# → https://vercel.com/new
```

---

## 6. Customization

### Adding New Effects

1. Add keyframes to `src/app/globals.css`
2. Add effect data to `src/lib/effects-data.ts`
3. Add demo component to `src/app/page.tsx` → `effectDemoMap`

### Changing Colors

Edit CSS variables in `src/app/globals.css`:
```css
:root {
  --color-amber-400: #fbbf24;  /* Primary accent */
  --color-amber-500: #f59e0b;  /* Primary hover */
  --color-green-400: #4ade80;   /* Secondary accent */
  --color-green-500: #22c55e;   /* Secondary hover */
}
```

### Changing Fonts

Edit `src/app/layout.tsx`:
```tsx
import { Your_Font } from "next/font/google";

const yourFont = Your_Font({
  variable: "--font-heading",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});
```

---

## 7. Environment Variables Reference

| Variable | Required | Default | Description |
|----------|----------|---------|-------------|
| `SEARCH_PROVIDER` | No | Auto-detect | Which search provider to use |
| `SEARXNG_URL` | No | — | SearXNG instance URL |
| `ZAI_BASE_URL` | No | — | Z-AI API base URL |
| `ZAI_API_KEY` | No | — | Z-AI API key |
| `GOOGLE_SEARCH_API_KEY` | No | — | Google Custom Search API key |
| `GOOGLE_SEARCH_CX` | No | — | Google Custom Search Engine ID |
| `BRAVE_SEARCH_API_KEY` | No | — | Brave Search API key |
| `SERPAPI_KEY` | No | — | SerpAPI key |
| `KV_REST_API_URL` | No | — | Vercel KV Redis URL |
| `KV_REST_API_TOKEN` | No | — | Vercel KV Redis token |
| `DATABASE_URL` | No | — | Database URL (not used by this project) |

---

## Quick Decision Matrix

| I want... | Use this | Setup time |
|-----------|----------|------------|
| Search that just works | DuckDuckGo | 0 minutes |
| Best search quality, free | SearXNG | 5 minutes (Docker) |
| Google-quality results | Google Custom Search | 5 minutes |
| Privacy-focused search | Brave Search | 2 minutes |
| Strict production rate limiting | Vercel KV | 2 clicks |
| Deploy to Vercel | Push to GitHub | 2 minutes |
