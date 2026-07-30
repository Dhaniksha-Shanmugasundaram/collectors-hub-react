# Collector's Hub

A responsive web app for collectors with three modules: **Marketplace**, **Community Feed**, and **My Collection**.

## Setup

```bash
bun install      # or: npm install
bun run dev      # http://localhost:8080
bun run build    # production build
```

## Tech / libraries

- React 19 + TypeScript
- TanStack Router (file-based routing, typed URL search params)
- TanStack Query (data fetching, caching, loading/error states)
- Tailwind CSS v4 + shadcn/ui primitives (Radix)
- lucide-react (icons), sonner (toasts)

## Architecture

```
src/data/mockData.ts     mock listings + community posts
src/lib/api.ts           mock API layer (latency, failures, query options)
src/store/hub.tsx        collection/like/save state + localStorage persistence
src/components/          reusable UI (cards, filters, states, safe image)
src/routes/              /, /listing/$id, /community, /community/$id, /collection
```

## Assumptions

- No authentication; a single implicit local user.
- Data is mocked in-memory with simulated network latency instead of a real API.
- Estimated value is a mock valuation (listed price × 1.08).
- Item identity in a collection is `listingId + collection`, so the same listing can exist in
  Owned and Wishlist but never twice on the same shelf.

## Edge cases handled

- Duplicate protection when adding or moving items, with informative toasts.
- Distinct empty states for "nothing here yet" vs "no results for these filters".
- Missing/broken images fall back to a labelled placeholder (`SafeImage`).
- Missing seller/location/description/caption fall back to readable copy.
- Filters, search, sort, tab and grid/list view live in the URL, so they survive
  navigation, back/forward and page reloads.
- Skeleton loaders while fetching; error state with retry (`?simulateError=1` forces failures).
- localStorage reads/writes are guarded so private-mode failures don't break the app.

## Additional features

- Debounced search (300 ms), grid/list toggle, lazy-loaded images.
- Saved-posts filter in the feed, per-shelf estimated total value.
- Optimistic local like/save with persistence.
- Responsive from 320 px up; no horizontal scrolling.
- SEO metadata per route, sitemap.xml and robots.txt.
