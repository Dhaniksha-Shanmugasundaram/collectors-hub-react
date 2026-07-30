import { useMemo } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { LayoutGrid, List, SlidersHorizontal } from "lucide-react";
import { listingsQuery } from "@/lib/api";
import { CATEGORIES, CONDITIONS } from "@/data/mockData";
import { ListingCard } from "@/components/ListingCard";
import { SearchInput } from "@/components/SearchInput";
import { FilterSelect } from "@/components/FilterSelect";
import { CardGridSkeleton, EmptyState, ErrorState } from "@/components/States";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface MarketplaceSearch {
  q: string;
  category: string;
  condition: string;
  sort: string;
  view: "grid" | "list";
}

export const Route = createFileRoute("/")({
  validateSearch: (search: Record<string, unknown>): MarketplaceSearch => ({
    q: typeof search.q === "string" ? search.q : "",
    category: typeof search.category === "string" ? search.category : "all",
    condition: typeof search.condition === "string" ? search.condition : "all",
    sort: typeof search.sort === "string" ? search.sort : "newest",
    view: search.view === "list" ? "list" : "grid",
  }),
  head: () => ({
    meta: [
      { title: "Marketplace — Collector's Hub" },
      {
        name: "description",
        content:
          "Browse collectible watches, comics, coins, vinyl and more. Search, filter by category and condition, and save finds to your collection.",
      },
      { property: "og:title", content: "Marketplace — Collector's Hub" },
      {
        property: "og:description",
        content: "Browse collectible watches, comics, coins, vinyl and more. Search, filter by category and condition, and save finds to your collection.",
      },
    ],
  }),
  component: Marketplace,
});

const SORTS = [
  { value: "newest", label: "Newest first" },
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
];

function Marketplace() {
  const search = Route.useSearch();
  const navigate = useNavigate({ from: Route.fullPath });
  const { data, isPending, isError, error, refetch } = useQuery(listingsQuery);

  const update = (patch: Partial<MarketplaceSearch>) =>
    navigate({ search: (prev: MarketplaceSearch) => ({ ...prev, ...patch }), replace: true });

  const results = useMemo(() => {
    if (!data) return [];
    const q = search.q.trim().toLowerCase();
    const filtered = data.filter((listing) => {
      const matchesQuery = !q || listing.title.toLowerCase().includes(q);
      const matchesCategory = search.category === "all" || listing.category === search.category;
      const matchesCondition = search.condition === "all" || listing.condition === search.condition;
      return matchesQuery && matchesCategory && matchesCondition;
    });

    return [...filtered].sort((a, b) => {
      if (search.sort === "price-asc") return a.price - b.price;
      if (search.sort === "price-desc") return b.price - a.price;
      return new Date(b.listedAt).getTime() - new Date(a.listedAt).getTime();
    });
  }, [data, search]);

  const filtersActive =
    search.q !== "" || search.category !== "all" || search.condition !== "all";

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 sm:py-10">
      <div className="mb-8 max-w-2xl">
        <p className="text-xs font-semibold tracking-[0.18em] text-muted-foreground uppercase">
          Marketplace
        </p>
        <h1 className="mt-2 text-3xl font-semibold sm:text-4xl">
          Find the piece your shelf is missing
        </h1>
        <p className="mt-3 text-sm text-muted-foreground sm:text-base">
          Vetted listings from collectors and dealers worldwide. Save anything to Owned, Wishlist or
          Selling in a single tap.
        </p>
      </div>

      <section aria-label="Filters" className="surface mb-6 flex flex-col gap-3 p-4">
        <SearchInput
          label="Search listings by title"
          placeholder="Search by title, e.g. chronometer"
          value={search.q}
          onChange={(value) => update({ q: value })}
        />
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
          <SlidersHorizontal className="hidden h-4 w-4 shrink-0 text-muted-foreground sm:block" />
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
            label="Filter by condition"
            value={search.condition}
            onChange={(value) => update({ condition: value })}
            options={[
              { value: "all", label: "Any condition" },
              ...CONDITIONS.map((c) => ({ value: c, label: c })),
            ]}
          />
          <FilterSelect
            label="Sort listings"
            value={search.sort}
            onChange={(value) => update({ sort: value })}
            options={SORTS}
          />

          <div className="flex items-center gap-1 sm:ml-auto">
            {filtersActive ? (
              <Button
                variant="ghost"
                size="sm"
                onClick={() => update({ q: "", category: "all", condition: "all" })}
              >
                Clear filters
              </Button>
            ) : null}
            <div className="flex rounded-lg border border-border p-0.5">
              {(["grid", "list"] as const).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  aria-label={`${mode} view`}
                  aria-pressed={search.view === mode}
                  onClick={() => update({ view: mode })}
                  className={cn(
                    "rounded-md p-2 transition-colors",
                    search.view === mode
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:bg-muted",
                  )}
                >
                  {mode === "grid" ? (
                    <LayoutGrid className="h-4 w-4" />
                  ) : (
                    <List className="h-4 w-4" />
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {isPending ? <CardGridSkeleton /> : null}

      {isError ? <ErrorState message={(error as Error)?.message} onRetry={() => refetch()} /> : null}

      {!isPending && !isError ? (
        results.length === 0 ? (
          filtersActive ? (
            <EmptyState
              icon="search"
              title="No listings match your filters"
              description="Try a different search term, or widen the category and condition filters."
              action={
                <Button
                  variant="outline"
                  onClick={() => update({ q: "", category: "all", condition: "all" })}
                >
                  Reset filters
                </Button>
              }
            />
          ) : (
            <EmptyState
              title="No listings yet"
              description="Nothing is up for sale right now. Check back soon."
            />
          )
        ) : (
          <>
            <p className="mb-4 text-sm text-muted-foreground" role="status">
              Showing {results.length} of {data?.length ?? 0} listings
            </p>
            <div
              className={cn(
                search.view === "grid"
                  ? "grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
                  : "flex flex-col gap-4",
              )}
            >
              {results.map((listing) => (
                <ListingCard key={listing.id} listing={listing} view={search.view} />
              ))}
            </div>
          </>
        )
      ) : null}
    </div>
  );
}
