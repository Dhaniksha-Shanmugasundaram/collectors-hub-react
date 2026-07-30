import { useMemo } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { CATEGORIES } from "@/data/mockData";
import { CollectionItemCard } from "@/components/CollectionItemCard";
import { SearchInput } from "@/components/SearchInput";
import { FilterSelect } from "@/components/FilterSelect";
import { CardGridSkeleton, EmptyState } from "@/components/States";
import { Button } from "@/components/ui/button";
import { formatPrice } from "@/lib/format";
import { COLLECTIONS, COLLECTION_LABELS, useHub, type CollectionKey } from "@/store/hub";
import { cn } from "@/lib/utils";

interface CollectionSearch {
  tab: CollectionKey;
  q: string;
  category: string;
  sort: string;
}

function parseTab(value: unknown): CollectionKey {
  return COLLECTIONS.includes(value as CollectionKey) ? (value as CollectionKey) : "owned";
}

export const Route = createFileRoute("/collection")({
  validateSearch: (search: Record<string, unknown>): CollectionSearch => ({
    tab: parseTab(search.tab),
    q: typeof search.q === "string" ? search.q : "",
    category: typeof search.category === "string" ? search.category : "all",
    sort: typeof search.sort === "string" ? search.sort : "recent",
  }),
  head: () => ({
    meta: [
      { title: "My Collection — Collector's Hub" },
      {
        name: "description",
        content:
          "Track what you own, what you want and what you're selling, with estimated values and dates added.",
      },
      { property: "og:title", content: "My Collection — Collector's Hub" },
      {
        property: "og:description",
        content: "Owned, Wishlist and Selling collections with search, filters and sorting.",
      },
    ],
  }),
  component: MyCollection,
});

const SORTS = [
  { value: "recent", label: "Recently added" },
  { value: "oldest", label: "Oldest first" },
  { value: "value-desc", label: "Value: high to low" },
  { value: "value-asc", label: "Value: low to high" },
  { value: "title", label: "Title A–Z" },
];

function MyCollection() {
  const search = Route.useSearch() as CollectionSearch;
  const navigate = useNavigate({ from: Route.fullPath });
  const { items, hydrated } = useHub();

  const update = (patch: Partial<CollectionSearch>) =>
    navigate({ search: (prev: CollectionSearch) => ({ ...prev, ...patch }), replace: true });

  const tabItems = useMemo(
    () => items.filter((item) => item.collection === search.tab),
    [items, search.tab],
  );

  const results = useMemo(() => {
    const q = search.q.trim().toLowerCase();
    const filtered = tabItems.filter((item) => {
      const matchesQuery = !q || item.title.toLowerCase().includes(q);
      const matchesCategory = search.category === "all" || item.category === search.category;
      return matchesQuery && matchesCategory;
    });

    return [...filtered].sort((a, b) => {
      switch (search.sort) {
        case "oldest":
          return new Date(a.dateAdded).getTime() - new Date(b.dateAdded).getTime();
        case "value-desc":
          return b.estimatedValue - a.estimatedValue;
        case "value-asc":
          return a.estimatedValue - b.estimatedValue;
        case "title":
          return a.title.localeCompare(b.title);
        default:
          return new Date(b.dateAdded).getTime() - new Date(a.dateAdded).getTime();
      }
    });
  }, [tabItems, search]);

  const totalValue = tabItems.reduce((sum, item) => sum + item.estimatedValue, 0);
  const filtersActive = search.q !== "" || search.category !== "all";

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 sm:py-10">
      <div className="mb-8 max-w-2xl">
        <p className="text-xs font-semibold tracking-[0.18em] text-muted-foreground uppercase">
          My Collection
        </p>
        <h1 className="mt-2 text-3xl font-semibold sm:text-4xl">Everything you're tracking</h1>
        <p className="mt-3 text-sm text-muted-foreground sm:text-base">
          Three shelves: what you own, what you're hunting, and what's up for sale. Saved locally on
          this device.
        </p>
      </div>

      <div
        role="tablist"
        aria-label="Collections"
        className="mb-6 flex w-full gap-1 overflow-x-auto rounded-xl border border-border bg-card p-1"
      >
        {COLLECTIONS.map((key) => {
          const count = items.filter((item) => item.collection === key).length;
          const active = search.tab === key;
          return (
            <button
              key={key}
              role="tab"
              aria-selected={active}
              onClick={() => update({ tab: key })}
              className={cn(
                "flex-1 rounded-lg px-3 py-2.5 text-sm font-medium whitespace-nowrap transition-colors",
                active
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground",
              )}
            >
              {COLLECTION_LABELS[key]} ({count})
            </button>
          );
        })}
      </div>

      <section aria-label="Collection filters" className="surface mb-6 flex flex-col gap-3 p-4">
        <SearchInput
          label="Search collection items"
          placeholder="Search your items"
          value={search.q}
          onChange={(value) => update({ q: value })}
        />
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          <FilterSelect
            label="Filter by category"
            value={search.category}
            onChange={(value) => update({ category: value })}
            options={[
              { value: "all", label: "All categories" },
              ...CATEGORIES.map((c) => ({ value: c, label: c })),
            ]}
          />
          <FilterSelect
            label="Sort items"
            value={search.sort}
            onChange={(value) => update({ sort: value })}
            options={SORTS}
          />
          <p className="text-sm text-muted-foreground sm:ml-auto">
            {COLLECTION_LABELS[search.tab]} value:{" "}
            <span className="font-semibold text-foreground">{formatPrice(totalValue)}</span>
          </p>
        </div>
      </section>

      {!hydrated ? (
        <CardGridSkeleton count={4} />
      ) : results.length === 0 ? (
        tabItems.length === 0 ? (
          <EmptyState
            title={`Your ${COLLECTION_LABELS[search.tab]} shelf is empty`}
            description="Browse the marketplace and add items — they'll show up here with a date added and an estimated value."
            action={
              <Button asChild>
                <Link to="/">Browse marketplace</Link>
              </Button>
            }
          />
        ) : (
          <EmptyState
            icon="search"
            title="No items match your filters"
            description="Nothing on this shelf matches the current search or category."
            action={
              filtersActive ? (
                <Button variant="outline" onClick={() => update({ q: "", category: "all" })}>
                  Reset filters
                </Button>
              ) : undefined
            }
          />
        )
      ) : (
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {results.map((item) => (
            <CollectionItemCard key={item.id} item={item} />
          ))}
        </div>
      )}
    </div>
  );
}
