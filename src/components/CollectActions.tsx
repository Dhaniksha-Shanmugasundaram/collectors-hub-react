import { toast } from "sonner";
import { Check, Heart, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Listing } from "@/data/mockData";
import { COLLECTION_LABELS, useHub, type CollectionKey } from "@/store/hub";
import { cn } from "@/lib/utils";

/** Add-to-collection / wishlist actions with duplicate-aware feedback. */
export function CollectActions({
  listing,
  size = "default",
}: {
  listing: Listing;
  size?: "default" | "sm";
}) {
  const { addToCollection, isInCollection } = useHub();
  const owned = isInCollection(listing.id, "owned");
  const wishlisted = isInCollection(listing.id, "wishlist");

  const handleAdd = (collection: CollectionKey) => {
    const result = addToCollection(listing, collection);
    if (result.ok) {
      toast.success(`Added to ${COLLECTION_LABELS[collection]}`, { description: listing.title });
    } else {
      toast.info(`Already in ${COLLECTION_LABELS[collection]}`, {
        description: "This item is already saved there.",
      });
    }
  };

  return (
    <div className="flex items-center gap-2">
      <Button
        size={size}
        variant={owned ? "secondary" : "default"}
        className="flex-1"
        onClick={() => handleAdd("owned")}
        aria-label={owned ? `${listing.title} is in your collection` : `Add ${listing.title} to collection`}
      >
        {owned ? <Check className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
        {owned ? "In collection" : "Add to collection"}
      </Button>
      <Button
        size={size === "sm" ? "sm" : "icon"}
        variant="outline"
        onClick={() => handleAdd("wishlist")}
        aria-label={wishlisted ? `${listing.title} is wishlisted` : `Add ${listing.title} to wishlist`}
        title="Add to wishlist"
      >
        <Heart className={cn("h-4 w-4", wishlisted && "fill-destructive text-destructive")} />
      </Button>
    </div>
  );
}
