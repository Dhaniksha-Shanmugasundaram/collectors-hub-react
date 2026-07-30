import { useMemo } from "react";
import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { postsQuery } from "@/lib/api";
import { CATEGORIES } from "@/data/mockData";
import { PostCard } from "@/components/PostCard";
import { SearchInput } from "@/components/SearchInput";
import { FilterSelect } from "@/components/FilterSelect";
import { CardGridSkeleton, EmptyState, ErrorState } from "@/components/States";
import { Button } from "@/components/ui/button";
import { useHub } from "@/store/hub";

interface CommunitySearch {
  q: string;
  category: string;
  saved: boolean;
}

export const Route = createFileRoute("/community/")({
  validateSearch: (search: Record<string, unknown>): CommunitySearch => ({
    q: typeof search.q === "string" ? search.q : "",
    category: typeof search.category === "string" ? search.category : "all",
    saved: search.saved === true || search.saved === "true",
  }),
  head: () => ({
    meta: [
      { title: "Community Feed — Collector's Hub" },
      {
        name: "description",
        content:
          "See what collectors are finding: photos, captions, likes and comments from the Collector's Hub community.",
      },
      { property: "og:title", content: "Community Feed — Collector's Hub" },
      {
        property: "og:description",
        content: "Browse, search and save posts shared by fellow collectors.",
      },
    ],
  }),
  component: CommunityFeed,
});

function CommunityFeed() {
  const search = Route.useSearch();
  const navigate = useNavigate({ from: Route.fullPath });
  const { savedPosts } = useHub();
  const { data, isPending, isError, error, refetch } = useQuery(postsQuery);

  const update = (patch: Partial<CommunitySearch>) =>
    navigate({ search: (prev: CommunitySearch) => ({ ...prev, ...patch }), replace: true });

  const results = useMemo(() => {
    if (!data) return [];
    const q = search.q.trim().toLowerCase();
    return data.filter((post) => {
      const matchesQuery =
        !q ||
        post.caption.toLowerCase().includes(q) ||
        post.user.name.toLowerCase().includes(q) ||
        post.user.handle.toLowerCase().includes(q);
      const matchesCategory = search.category === "all" || post.category === search.category;
      const matchesSaved = !search.saved || savedPosts.includes(post.id);
      return matchesQuery && matchesCategory && matchesSaved;
    });
  }, [data, search, savedPosts]);

  const filtersActive = search.q !== "" || search.category !== "all" || search.saved;

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 sm:py-10">
      <div className="mb-8 max-w-2xl">
        <p className="text-xs font-semibold tracking-[0.18em] text-muted-foreground uppercase">
          Community
        </p>
        <h1 className="mt-2 text-3xl font-semibold sm:text-4xl">What collectors found this week</h1>
        <p className="mt-3 text-sm text-muted-foreground sm:text-base">
          Finds, restorations and shelf shots from people who care about the details.
        </p>
      </div>

      <section aria-label="Feed filters" className="surface mb-6 flex flex-col gap-3 p-4">
        <SearchInput
          label="Search posts"
          placeholder="Search captions or collectors"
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
          <Button
            variant={search.saved ? "default" : "outline"}
            className="h-11"
            aria-pressed={search.saved}
            onClick={() => update({ saved: !search.saved })}
          >
            Saved posts ({savedPosts.length})
          </Button>
          {filtersActive ? (
            <Button
              variant="ghost"
              className="h-11 sm:ml-auto"
              onClick={() => update({ q: "", category: "all", saved: false })}
            >
              Clear filters
            </Button>
          ) : null}
        </div>
      </section>

      {isPending ? <CardGridSkeleton count={6} /> : null}
      {isError ? <ErrorState message={(error as Error)?.message} onRetry={() => refetch()} /> : null}

      {!isPending && !isError ? (
        results.length === 0 ? (
          <EmptyState
            icon={filtersActive ? "search" : "empty"}
            title={filtersActive ? "No posts match your filters" : "The feed is quiet"}
            description={
              search.saved && savedPosts.length === 0
                ? "You haven't saved any posts yet. Tap the bookmark on a post to keep it here."
                : "Try another search term or switch category to see more from the community."
            }
            action={
              filtersActive ? (
                <Button
                  variant="outline"
                  onClick={() => update({ q: "", category: "all", saved: false })}
                >
                  Reset filters
                </Button>
              ) : undefined
            }
          />
        ) : (
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {results.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        )
      ) : null}
    </div>
  );
}
