import { LISTINGS, POSTS, type Listing, type Post } from "@/data/mockData";

/**
 * Mock data layer. Simulates network latency (and optional failures via
 * ?simulateError=1) so the UI can exercise real loading/error states.
 */
const LATENCY = 550;

function shouldFail(): boolean {
  if (typeof window === "undefined") return false;
  return new URLSearchParams(window.location.search).get("simulateError") === "1";
}

function respond<T>(data: T): Promise<T> {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (shouldFail()) {
        reject(new Error("Unable to reach the Collector's Hub service."));
        return;
      }
      resolve(data);
    }, LATENCY);
  });
}

export const api = {
  getListings: () => respond<Listing[]>(LISTINGS),
  getListing: async (id: string) => {
    const listing = LISTINGS.find((l) => l.id === id);
    if (!listing) throw new Error("Listing not found");
    return respond<Listing>(listing);
  },
  getPosts: () => respond<Post[]>(POSTS),
  getPost: async (id: string) => {
    const post = POSTS.find((p) => p.id === id);
    if (!post) throw new Error("Post not found");
    return respond<Post>(post);
  },
};

export const listingsQuery = {
  queryKey: ["listings"] as const,
  queryFn: api.getListings,
};

export const postsQuery = {
  queryKey: ["posts"] as const,
  queryFn: api.getPosts,
};

export const listingQuery = (id: string) => ({
  queryKey: ["listing", id] as const,
  queryFn: () => api.getListing(id),
});

export const postQuery = (id: string) => ({
  queryKey: ["post", id] as const,
  queryFn: () => api.getPost(id),
});
