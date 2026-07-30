import { createFileRoute, Link, useRouter } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { ArrowLeft, CalendarDays, MapPin, Store } from "lucide-react";
import { listingQuery } from "@/lib/api";
import { SafeImage } from "@/components/SafeImage";
import { CollectActions } from "@/components/CollectActions";
import { DetailSkeleton, ErrorState } from "@/components/States";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { formatDate, formatPrice } from "@/lib/format";

export const Route = createFileRoute("/listing/$listingId")({
  head: () => ({
    meta: [
      { title: "Listing details — Collector's Hub" },
      {
        name: "description",
        content:
          "Full details for a marketplace listing: condition, price, seller and location, plus one-tap saving to your collection.",
      },
      { property: "og:title", content: "Listing details — Collector's Hub" },
      {
        property: "og:description",
        content: "Condition, price, seller and location for this collectible listing.",
      },
    ],
  }),
  component: ListingDetail,
});

function ListingDetail() {
  const { listingId } = Route.useParams();
  const router = useRouter();
  const { data, isPending, isError, error, refetch } = useQuery(listingQuery(listingId));

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <div className="mb-6 flex flex-wrap items-center gap-2">
        <Button variant="ghost" size="sm" onClick={() => router.history.back()}>
          <ArrowLeft className="h-4 w-4" />
          Back
        </Button>
        <Button variant="ghost" size="sm" asChild>
          <Link to="/">All listings</Link>
        </Button>
      </div>

      {isPending ? <DetailSkeleton /> : null}
      {isError ? <ErrorState message={(error as Error)?.message} onRetry={() => refetch()} /> : null}

      {data ? (
        <div className="grid gap-8 lg:grid-cols-2">
          <SafeImage
            src={data.image}
            alt={data.title}
            eager
            className="aspect-square w-full rounded-xl border border-border"
          />

          <div className="flex flex-col gap-5">
            <div className="flex flex-wrap gap-2">
              <Badge variant="secondary">{data.category}</Badge>
              <Badge variant="outline">{data.condition}</Badge>
              {data.year ? <Badge variant="outline">{data.year}</Badge> : null}
            </div>

            <div>
              <h1 className="text-3xl font-semibold sm:text-4xl">{data.title}</h1>
              <p className="mt-3 font-display text-3xl font-semibold text-primary">
                {formatPrice(data.price, data.currency)}
              </p>
            </div>

            <p className="text-sm leading-relaxed text-muted-foreground">
              {data.description || "The seller has not added a description for this item yet."}
            </p>

            <dl className="surface grid gap-3 p-4 text-sm">
              <div className="flex items-center gap-2">
                <Store className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden />
                <dt className="sr-only">Seller</dt>
                <dd className="min-w-0 truncate">{data.seller || "Unknown seller"}</dd>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden />
                <dt className="sr-only">Location</dt>
                <dd className="min-w-0 truncate">{data.location || "Location not shared"}</dd>
              </div>
              <div className="flex items-center gap-2">
                <CalendarDays className="h-4 w-4 shrink-0 text-muted-foreground" aria-hidden />
                <dt className="sr-only">Listed</dt>
                <dd>Listed {formatDate(data.listedAt)}</dd>
              </div>
            </dl>

            <CollectActions listing={data} />
          </div>
        </div>
      ) : null}
    </div>
  );
}
