import watch from "@/assets/item-watch.jpg";
import comic from "@/assets/item-comic.jpg";
import coins from "@/assets/item-coins.jpg";
import vinyl from "@/assets/item-vinyl.jpg";
import figure from "@/assets/item-figure.jpg";
import card from "@/assets/item-card.jpg";
import camera from "@/assets/item-camera.jpg";
import stamps from "@/assets/item-stamps.jpg";

export const CATEGORIES = [
  "Watches",
  "Comics",
  "Coins",
  "Vinyl",
  "Figures",
  "Trading Cards",
  "Cameras",
  "Stamps",
] as const;

export type Category = (typeof CATEGORIES)[number];

export const CONDITIONS = ["Mint", "Near Mint", "Good", "Fair", "Restored"] as const;
export type Condition = (typeof CONDITIONS)[number];

export interface Listing {
  id: string;
  title: string;
  category: Category;
  condition: Condition;
  price: number;
  currency: "USD";
  seller: string;
  location: string;
  image: string | null;
  description: string;
  year?: number;
  listedAt: string;
}

export interface Post {
  id: string;
  user: { name: string; handle: string; avatarColor: string };
  image: string | null;
  caption: string;
  category: Category;
  likes: number;
  comments: { id: string; author: string; text: string }[];
  postedAt: string;
}

export const LISTINGS: Listing[] = [
  {
    id: "l1",
    title: "1968 Rose Gold Automatic Chronometer",
    category: "Watches",
    condition: "Near Mint",
    price: 2450,
    currency: "USD",
    seller: "Halcyon Timepieces",
    location: "Geneva, CH",
    image: watch,
    description:
      "Serviced last spring, original crown and dial. Runs +2s/day on the timegrapher. Comes with a replacement leather strap.",
    year: 1968,
    listedAt: "2026-07-24T09:12:00Z",
  },
  {
    id: "l2",
    title: "Marvels Comics #1 — First Print",
    category: "Comics",
    condition: "Good",
    price: 780,
    currency: "USD",
    seller: "Panel & Page",
    location: "Portland, OR",
    image: comic,
    description:
      "Spine has light rolling, colours remain strong. Stored bagged and boarded since 1994.",
    year: 1962,
    listedAt: "2026-07-26T14:40:00Z",
  },
  {
    id: "l3",
    title: "Mixed European Gold & Silver Lot (12 pcs)",
    category: "Coins",
    condition: "Mint",
    price: 5400,
    currency: "USD",
    seller: "Aurum Numismatics",
    location: "Vienna, AT",
    image: coins,
    description: "Uncirculated lot, individually capsuled. Certificate of authenticity included.",
    listedAt: "2026-07-19T08:00:00Z",
  },
  {
    id: "l4",
    title: "Riverly — Debut Pressing LP",
    category: "Vinyl",
    condition: "Near Mint",
    price: 145,
    currency: "USD",
    seller: "Groove Archive",
    location: "Manchester, UK",
    image: vinyl,
    description: "Original inner sleeve, vinyl plays clean with no surface noise on either side.",
    year: 1974,
    listedAt: "2026-07-27T18:25:00Z",
  },
  {
    id: "l5",
    title: "Walland Adventure Figure — Sealed Box",
    category: "Figures",
    condition: "Mint",
    price: 320,
    currency: "USD",
    seller: "Attic Finds Co.",
    location: "Austin, TX",
    image: figure,
    description: "Never removed from packaging. Slight shelf wear to the box corners.",
    year: 1983,
    listedAt: "2026-07-12T11:05:00Z",
  },
  {
    id: "l6",
    title: "Holo Rare Prism Card — Graded Slab",
    category: "Trading Cards",
    condition: "Mint",
    price: 1290,
    currency: "USD",
    seller: "SlabVault",
    location: "Tokyo, JP",
    image: card,
    description: "Centering is excellent, no whitening on the reverse edges.",
    listedAt: "2026-07-28T07:45:00Z",
  },
  {
    id: "l7",
    title: "Rekemi 35mm Rangefinder Body",
    category: "Cameras",
    condition: "Good",
    price: 410,
    currency: "USD",
    seller: "Shutter & Grain",
    location: "Lisbon, PT",
    image: camera,
    description: "Light seals replaced, shutter accurate at all speeds. Cosmetic brassing present.",
    year: 1971,
    listedAt: "2026-07-22T16:30:00Z",
  },
  {
    id: "l8",
    title: "Mid-Century Definitives Full Sheet",
    category: "Stamps",
    condition: "Mint",
    price: 96,
    currency: "USD",
    seller: "Perforation House",
    location: "Bruges, BE",
    image: stamps,
    description: "Never hinged, gum intact. Stored flat in an archival folder.",
    listedAt: "2026-07-15T10:10:00Z",
  },
  {
    id: "l9",
    title: "Diver's Watch, Restored Case",
    category: "Watches",
    condition: "Restored",
    price: 890,
    currency: "USD",
    seller: "Halcyon Timepieces",
    location: "Geneva, CH",
    image: watch,
    description: "Case relumed and polished, movement original. Great daily wearer.",
    year: 1979,
    listedAt: "2026-07-08T13:00:00Z",
  },
  {
    id: "l10",
    title: "Silver Proof Commemorative",
    category: "Coins",
    condition: "Near Mint",
    price: 220,
    currency: "USD",
    seller: "Aurum Numismatics",
    location: "Vienna, AT",
    image: null,
    description:
      "Photographs pending — listing published from the seller's inventory feed with no image.",
    listedAt: "2026-07-29T06:20:00Z",
  },
  {
    id: "l11",
    title: "Jazz Quartet Reissue, 180g",
    category: "Vinyl",
    condition: "Mint",
    price: 62,
    currency: "USD",
    seller: "Groove Archive",
    location: "Manchester, UK",
    image: vinyl,
    description: "Sealed reissue pressed at 45rpm across two discs.",
    listedAt: "2026-07-05T09:55:00Z",
  },
  {
    id: "l12",
    title: "Golden Age Anthology, Reader Copy",
    category: "Comics",
    condition: "Fair",
    price: 130,
    currency: "USD",
    seller: "Panel & Page",
    location: "Portland, OR",
    image: comic,
    description: "Tape repair to the spine, complete interior. Priced as a reading copy.",
    year: 1951,
    listedAt: "2026-07-02T12:15:00Z",
  },
];

export const POSTS: Post[] = [
  {
    id: "p1",
    user: { name: "Nadia Iversen", handle: "@caseback", avatarColor: "oklch(0.55 0.12 45)" },
    image: watch,
    caption: "Twelve months of hunting and the rose gold finally landed. Original crown intact.",
    category: "Watches",
    likes: 214,
    comments: [
      { id: "c1", author: "@tickmark", text: "That dial is unreal. Congrats!" },
      { id: "c2", author: "@geneva_finds", text: "Did it come with papers?" },
    ],
    postedAt: "2026-07-28T19:00:00Z",
  },
  {
    id: "p2",
    user: { name: "Owen Cassidy", handle: "@panelrunner", avatarColor: "oklch(0.5 0.11 160)" },
    image: comic,
    caption: "Estate sale box turned up a first print under a stack of magazines.",
    category: "Comics",
    likes: 178,
    comments: [{ id: "c3", author: "@inkwash", text: "The colours held up remarkably well." }],
    postedAt: "2026-07-27T10:30:00Z",
  },
  {
    id: "p3",
    user: { name: "Marta Kovac", handle: "@aurum", avatarColor: "oklch(0.52 0.13 85)" },
    image: coins,
    caption: "Sorting the European lot before capsuling. The 1976 strike is my favourite.",
    category: "Coins",
    likes: 96,
    comments: [],
    postedAt: "2026-07-26T08:15:00Z",
  },
  {
    id: "p4",
    user: { name: "Devon Reyes", handle: "@grooveheap", avatarColor: "oklch(0.48 0.1 300)" },
    image: vinyl,
    caption: "Sunday spin. Picked this up for the price of a coffee at a church fair.",
    category: "Vinyl",
    likes: 342,
    comments: [
      { id: "c4", author: "@needledrop", text: "Best kind of find." },
      { id: "c5", author: "@sleevenotes", text: "Is the inner original?" },
      { id: "c6", author: "@wax_and_wane", text: "Jealous." },
    ],
    postedAt: "2026-07-25T16:45:00Z",
  },
  {
    id: "p5",
    user: { name: "Priya Raman", handle: "@boxfresh", avatarColor: "oklch(0.5 0.12 20)" },
    image: figure,
    caption: "Still sealed after forty years. Debating whether to open it — thoughts?",
    category: "Figures",
    likes: 511,
    comments: [{ id: "c7", author: "@shelfwear", text: "Leave it sealed!" }],
    postedAt: "2026-07-24T12:00:00Z",
  },
  {
    id: "p6",
    user: { name: "Kenji Aoki", handle: "@slabvault", avatarColor: "oklch(0.45 0.1 240)" },
    image: card,
    caption: "Graded and back home. Centering came out better than expected.",
    category: "Trading Cards",
    likes: 268,
    comments: [],
    postedAt: "2026-07-23T21:20:00Z",
  },
  {
    id: "p7",
    user: { name: "Ana Duarte", handle: "@grainandshutter", avatarColor: "oklch(0.44 0.08 140)" },
    image: camera,
    caption: "New light seals, first roll loaded. Meter still dead accurate.",
    category: "Cameras",
    likes: 133,
    comments: [{ id: "c8", author: "@filmstock", text: "Post the scans when you develop." }],
    postedAt: "2026-07-21T09:40:00Z",
  },
  {
    id: "p8",
    user: { name: "Bram Hendriks", handle: "@perforation", avatarColor: "oklch(0.47 0.09 60)" },
    image: null,
    caption:
      "Album page three, never hinged. Uploading photos once the scanner is back from repair.",
    category: "Stamps",
    likes: 41,
    comments: [],
    postedAt: "2026-07-20T07:05:00Z",
  },
];
