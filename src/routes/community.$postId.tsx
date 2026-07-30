import { createFileRoute, Link, useRouter } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { ArrowLeft, Bookmark, Heart, MessageCircle } from "lucide-react";
import { toast } from "sonner";
import { postQuery } from "@/lib/api";
import { SafeImage } from "@/components/SafeImage";
import { DetailSkeleton, ErrorState } from "@/components/States";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useHub } from "@/store/hub";
import { initials, relativeTime } from "@/lib/format";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/community/$postId")({
  head: () => ({
    meta: [
      { title: "Post details — Collector's Hub" },
      {
        name: "description",
        content: "Read the full caption, likes and comments on this community collectible post.",
      },
      { property: "og:title", content: "Post details — Collector's Hub" },
      {
        property: "og:description",
        content: "Full caption, likes and comments on a Collector's Hub community post.",
      },
    ],
  }),
  component: PostDetail,
});

function PostDetail() {
  const { postId } = Route.useParams();
  const router = useRouter();
  const { likedPosts, savedPosts, toggleLike, toggleSave } = useHub();
  const { data, isPending, isError, error, refetch } = useQuery(postQuery(postId));

  const liked = likedPosts.includes(postId);
  const saved = savedPosts.includes(postId);

  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6 sm:py-10">
      <div className="mb-6 flex flex-wrap items-center gap-2">
        <Button variant="ghost" size="sm" onClick={() => router.history.back()}>
          <ArrowLeft className="h-4 w-4" />
          Back
        </Button>
        <Button variant="ghost" size="sm" asChild>
          <Link to="/community">All posts</Link>
        </Button>
      </div>

      {isPending ? <DetailSkeleton /> : null}
      {isError ? <ErrorState message={(error as Error)?.message} onRetry={() => refetch()} /> : null}

      {data ? (
        <article className="grid gap-8 lg:grid-cols-[1.1fr_1fr]">
          <SafeImage
            src={data.image}
            alt={data.caption}
            eager
            className="aspect-square w-full rounded-xl border border-border"
          />

          <div className="flex flex-col gap-5">
            <header className="flex min-w-0 items-center gap-3">
              <span
                aria-hidden
                className="grid h-11 w-11 shrink-0 place-items-center rounded-full text-sm font-semibold text-primary-foreground"
                style={{ backgroundColor: data.user.avatarColor }}
              >
                {initials(data.user.name)}
              </span>
              <div className="min-w-0">
                <p className="truncate font-semibold">{data.user.name}</p>
                <p className="truncate text-sm text-muted-foreground">
                  {data.user.handle} · {relativeTime(data.postedAt)}
                </p>
              </div>
              <Badge variant="secondary" className="ml-auto shrink-0">
                {data.category}
              </Badge>
            </header>

            <h1 className="text-2xl leading-snug font-semibold">
              {data.caption || "No caption provided."}
            </h1>

            <div className="flex items-center gap-2">
              <Button variant={liked ? "default" : "outline"} onClick={() => toggleLike(data.id)}>
                <Heart className={cn("h-4 w-4", liked && "fill-current")} />
                {data.likes + (liked ? 1 : 0)} likes
              </Button>
              <Button
                variant={saved ? "default" : "outline"}
                onClick={() => {
                  toggleSave(data.id);
                  toast.success(saved ? "Removed from saved posts" : "Post saved");
                }}
              >
                <Bookmark className={cn("h-4 w-4", saved && "fill-current")} />
                {saved ? "Saved" : "Save"}
              </Button>
            </div>

            <section aria-label="Comments" className="surface p-4">
              <h2 className="mb-3 flex items-center gap-2 text-sm font-semibold">
                <MessageCircle className="h-4 w-4" aria-hidden />
                {data.comments.length} comment{data.comments.length === 1 ? "" : "s"}
              </h2>
              {data.comments.length === 0 ? (
                <p className="text-sm text-muted-foreground">
                  No comments yet — be the first to say something.
                </p>
              ) : (
                <ul className="space-y-3">
                  {data.comments.map((comment) => (
                    <li key={comment.id} className="text-sm">
                      <span className="font-medium">{comment.author}</span>{" "}
                      <span className="text-muted-foreground">{comment.text}</span>
                    </li>
                  ))}
                </ul>
              )}
            </section>
          </div>
        </article>
      ) : null}
    </div>
  );
}
