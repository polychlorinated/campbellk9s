const WORDPRESS_URL = (
  import.meta.env.WORDPRESS_URL || "https://cms.campbellk9s.com"
).replace(/\/$/, "");
const WP_API = `${WORDPRESS_URL}/wp-json/wp/v2`;

export function getPostsUrl(perPage = 12): string {
  return `${WP_API}/posts?_embed&per_page=${perPage}&status=publish&orderby=date&order=desc`;
}

export interface WPPost {
  id: number;
  slug: string;
  date: string;
  modified?: string;
  title: { rendered: string };
  excerpt: { rendered: string };
  content: { rendered: string };
  featured_media: number;
  categories: number[];
  _embedded?: {
    "wp:featuredmedia"?: Array<{
      source_url: string;
      alt_text: string;
    }>;
    "wp:term"?: Array<Array<{ id: number; name: string; slug: string }>>;
  };
}

const fallbackPosts: WPPost[] = [
  {
    id: 6,
    slug: "participation-trophy-dog-training-earned-affection",
    date: "2026-07-09T18:40:53",
    title: {
      rendered: "Don&#8217;t Be a Participation Trophy: Why Your Dog Should Earn Your Affection",
    },
    excerpt: {
      rendered:
        "<p>Are you a &#8220;participation trophy&#8221; to your dog? Discover how shifting to earned affection builds real leadership, respect, and a rock-solid off-leash bond.</p>",
    },
    content: { rendered: "" },
    featured_media: 8,
    categories: [1],
    _embedded: {
      "wp:featuredmedia": [
        {
          source_url:
            "https://cms.campbellk9s.com/wp-content/uploads/2026/07/participation-trophy-blog.png",
          alt_text:
            "A woman stands on a rocky cliff next to her dog who might see her as a participation trophy",
        },
      ],
      "wp:term": [[{ id: 1, name: "Uncategorized", slug: "uncategorized" }]],
    },
  },
];

export async function getPosts(perPage = 12): Promise<WPPost[]> {
  const url = getPostsUrl(perPage);

  for (let attempt = 1; attempt <= 2; attempt++) {
    try {
      const res = await fetch(url, {
        cache: "no-store",
        headers: { Accept: "application/json" },
        signal: AbortSignal.timeout(8000),
      });
      if (!res.ok) throw new Error(`WordPress returned ${res.status}`);

      const posts: unknown = await res.json();
      if (!Array.isArray(posts)) throw new Error("WordPress returned invalid post data");
      return posts as WPPost[];
    } catch (error) {
      console.error(`[wordpress] Post list attempt ${attempt} failed`, error);
      if (attempt < 2) await new Promise((resolve) => setTimeout(resolve, 350));
    }
  }

  console.warn("[wordpress] Using the last known post index");
  return fallbackPosts;
}

export function featuredImage(post: WPPost): string | null {
  return post._embedded?.["wp:featuredmedia"]?.[0]?.source_url ?? null;
}

export function featuredImageAlt(post: WPPost): string {
  return post._embedded?.["wp:featuredmedia"]?.[0]?.alt_text ?? "";
}

export function postCategories(
  post: WPPost
): Array<{ id: number; name: string; slug: string }> {
  return post._embedded?.["wp:term"]?.[0] ?? [];
}

export function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export function plainText(html: string): string {
  return html
    .replace(/<[^>]+>/g, " ")
    .replace(/&#(\d+);/g, (_, code) => String.fromCodePoint(Number(code)))
    .replace(/&#x([\da-f]+);/gi, (_, code) => String.fromCodePoint(parseInt(code, 16)))
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#0?39;|&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&hellip;/g, "…")
    .replace(/&nbsp;/g, " ")
    .replace(/&mdash;/g, "—")
    .replace(/&ndash;/g, "–")
    .replace(/&rsquo;/g, "’")
    .replace(/&lsquo;/g, "‘")
    .replace(/&ldquo;/g, "“")
    .replace(/&rdquo;/g, "”")
    .replace(/\s+/g, " ")
    .trim();
}

const SEO_OVERRIDES: Record<string, { title: string; description: string }> = {
  "campbell-k9s-pro-tip-stop-teaching-your-dog-to-anticipate": {
    title: "Stop Teaching Your Dog to Anticipate | Campbell K9s",
    description:
      "Duration means a dog stays in place until released. Learn why anticipating the next command creates a dog who waits for cues instead of relaxing in place.",
  },
  "participation-trophy-dog-training-earned-affection": {
    title: "Don’t Be a Participation Trophy | Campbell K9s",
    description:
      "Are you a “participation trophy” to your dog? See how earned affection builds leadership, respect, and a reliable off-leash bond with your dog.",
  },
  "the-best-dog-training-eventually-becomes-invisible": {
    title: "The Best Dog Training Becomes Invisible | Campbell K9s",
    description:
      "The best dog training is the training nobody notices. See why clear communication and quiet structure beat constant commands and management.",
  },
  "your-dog-probably-doesnt-need-more-training-they-need-less": {
    title: "Your Dog Probably Needs Less Training | Campbell K9s",
    description:
      "Dog training gets complicated. See why talking less, meaning more, and keeping clear expectations can help your dog actually listen.",
  },
  "your-small-dog-is-still-a-dog": {
    title: "Your Small Dog Is Still a Dog | Campbell K9s",
    description:
      "Small dogs get away with behavior we would never accept from a big dog. See why treating your small dog like a dog matters for safety and calm.",
  },
};

function truncateAtWord(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  const cut = text.slice(0, maxLength - 1);
  const lastSpace = cut.lastIndexOf(" ");
  return `${cut.slice(0, lastSpace > 60 ? lastSpace : maxLength - 1).trimEnd()}…`;
}

export function seoTitle(post: WPPost): string {
  const override = SEO_OVERRIDES[post.slug]?.title;
  if (override) return override;

  const title = plainText(post.title.rendered);
  const branded = `${title} | Campbell K9s`;
  return branded.length <= 60 ? branded : truncateAtWord(title, 60);
}

export function seoDescription(post: WPPost): string {
  const override = SEO_OVERRIDES[post.slug]?.description;
  if (override) return override;

  const excerpt = plainText(post.excerpt.rendered)
    .replace(/\s*\[(?:…|\.\.\.)\]\s*$/, "")
    .trim();
  return excerpt
    ? truncateAtWord(excerpt, 158)
    : "A training field note from Campbell K9's Journal.";
}
