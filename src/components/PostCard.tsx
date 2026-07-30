import { Link } from "@tanstack/react-router";
import { Bookmark, Heart, MessageCircle } from "lucide-react";
import { toast } from "sonner";
import type { Post } from "@/data/mockData";
import { SafeImage } from "@/components/SafeImage";
import { Badge } from "@/components/ui/badge";
import { useHub } from "@/store/hub";
import { initials, relativeTime } from "@/lib/format";
import { cn } from "@/lib/utils";

export function PostCard({ post }: { post: Post }) {
  const { likedPosts, savedPosts, toggleLike, toggleSave } = useHub();
  const liked = likedPosts.includes(post.id);
  const saved = savedPosts.includes(post.id);

  return (
    <article className="surface hover-lift flex flex-col overflow-hidden">
      <header className="flex min-w-0 items-center gap-3 p-4">
        <span
          aria-hidden
          className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-xs font-semibold text-primary-foreground"
          style={{ backgroundColor: post.user.avatarColor }}
        >
          {initials(post.user.name)}
        </span>
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold">{post.user.name}</p>
          <p className="truncate text-xs text-muted-foreground">
            {post.user.handle} · {relativeTime(post.postedAt)}
          </p>
        </div>
        <Badge variant="secondary" className="ml-auto shrink-0">
          {post.category}
        </Badge>
      </header>

      <Link to="/community/$postId" params={{ postId: post.id }} className="block overflow-hidden">
        <SafeImage src={post.image} alt={post.caption} className="aspect-square w-full" />
      </Link>

      <div className="flex flex-1 flex-col gap-3 p-4">
        <p className="line-clamp-2 text-sm">{post.caption || "No caption provided."}</p>

        <div className="mt-auto flex items-center gap-1">
          <button
            type="button"
            onClick={() => toggleLike(post.id)}
            aria-pressed={liked}
            aria-label={liked ? "Unlike post" : "Like post"}
            className="flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <Heart className={cn("h-4 w-4", liked && "fill-destructive text-destructive")} />
            {post.likes + (liked ? 1 : 0)}
          </button>

          <Link
            to="/community/$postId"
            params={{ postId: post.id }}
            className="flex items-center gap-1.5 rounded-lg px-2 py-1.5 text-sm text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <MessageCircle className="h-4 w-4" />
            {post.comments.length}
          </Link>

          <button
            type="button"
            onClick={() => {
              toggleSave(post.id);
              toast.success(saved ? "Removed from saved posts" : "Post saved");
            }}
            aria-pressed={saved}
            aria-label={saved ? "Unsave post" : "Save post"}
            className="ml-auto rounded-lg px-2 py-1.5 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <Bookmark className={cn("h-4 w-4", saved && "fill-primary text-primary")} />
          </button>
        </div>
      </div>
    </article>
  );
}
