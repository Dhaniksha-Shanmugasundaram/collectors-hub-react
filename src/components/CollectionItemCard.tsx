import { toast } from "sonner";
import { ArrowRightLeft, Trash2 } from "lucide-react";
import { SafeImage } from "@/components/SafeImage";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { formatDate, formatPrice } from "@/lib/format";
import {
  COLLECTIONS,
  COLLECTION_LABELS,
  useHub,
  type CollectionItem,
  type CollectionKey,
} from "@/store/hub";

export function CollectionItemCard({ item }: { item: CollectionItem }) {
  const { removeItem, moveItem } = useHub();

  const handleMove = (target: CollectionKey) => {
    const result = moveItem(item.id, target);
    if (result.ok) {
      toast.success(`Moved to ${COLLECTION_LABELS[target]}`, { description: item.title });
    } else {
      toast.info(`Already in ${COLLECTION_LABELS[target]}`, {
        description: "Nothing to move — the item is already there.",
      });
    }
  };

  return (
    <article className="surface hover-lift flex flex-col overflow-hidden">
      <SafeImage src={item.image} alt={item.title} className="aspect-4/3 w-full" />
      <div className="flex flex-1 flex-col gap-2.5 p-4">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="secondary">{item.category}</Badge>
          <Badge variant="outline">{item.condition}</Badge>
        </div>
        <h3 className="line-clamp-2 text-base leading-snug font-semibold">{item.title}</h3>
        <dl className="text-sm text-muted-foreground">
          <div className="flex justify-between gap-2">
            <dt>Date added</dt>
            <dd>{formatDate(item.dateAdded)}</dd>
          </div>
          <div className="flex justify-between gap-2">
            <dt>Est. value</dt>
            <dd className="font-semibold text-foreground">{formatPrice(item.estimatedValue)}</dd>
          </div>
        </dl>

        <div className="mt-auto flex items-center gap-2 pt-2">
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm" className="flex-1">
                <ArrowRightLeft className="h-4 w-4" />
                Move
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start">
              <DropdownMenuLabel>Move to</DropdownMenuLabel>
              {COLLECTIONS.filter((key) => key !== item.collection).map((key) => (
                <DropdownMenuItem key={key} onSelect={() => handleMove(key)}>
                  {COLLECTION_LABELS[key]}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          <Button
            variant="ghost"
            size="sm"
            aria-label={`Remove ${item.title}`}
            onClick={() => {
              removeItem(item.id);
              toast.success("Item removed", { description: item.title });
            }}
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </article>
  );
}
