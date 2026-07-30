import { Link } from "@tanstack/react-router";
import { MapPin } from "lucide-react";
import type { Listing } from "@/data/mockData";
import { SafeImage } from "@/components/SafeImage";
import { CollectActions } from "@/components/CollectActions";
import { Badge } from "@/components/ui/badge";
import { formatPrice, relativeTime } from "@/lib/format";
import { cn } from "@/lib/utils";

export function ListingCard({ listing, view }: { listing: Listing; view: "grid" | "list" }) {
  const list = view === "list";

  return (
    <article
      className={cn(
        "surface hover-lift group flex overflow-hidden",
        list ? "flex-col sm:flex-row" : "flex-col",
      )}
    >
      <Link
        to="/listing/$listingId"
        params={{ listingId: listing.id }}
        className={cn("block shrink-0 overflow-hidden", list ? "sm:w-56" : "")}
      >
        <SafeImage
          src={listing.image}
          alt={listing.title}
          className={cn(
            "w-full transition-transform duration-300 group-hover:scale-[1.03]",
            list ? "aspect-4/3 sm:h-full sm:aspect-auto" : "aspect-4/3",
          )}
        />
      </Link>

      <div className="flex min-w-0 flex-1 flex-col gap-3 p-4">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="secondary">{listing.category}</Badge>
          <Badge variant="outline">{listing.condition}</Badge>
          <span className="ml-auto text-xs text-muted-foreground">
            {relativeTime(listing.listedAt)}
          </span>
        </div>

        <Link to="/listing/$listingId" params={{ listingId: listing.id }} className="min-w-0">
          <h3 className="line-clamp-2 text-base leading-snug font-semibold hover:underline">
            {listing.title}
          </h3>
        </Link>

        <div className="min-w-0 text-sm text-muted-foreground">
          <p className="truncate">{listing.seller || "Unknown seller"}</p>
          <p className="flex items-center gap-1 truncate">
            <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden />
            {listing.location || "Location not shared"}
          </p>
        </div>

        <p className="font-display text-xl font-semibold">
          {formatPrice(listing.price, listing.currency)}
        </p>

        <div className="mt-auto pt-1">
          <CollectActions listing={listing} size="sm" />
        </div>
      </div>
    </article>
  );
}
