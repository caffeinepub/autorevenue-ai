import { c as createLucideIcon, j as jsxRuntimeExports, S as Skeleton, L as Link } from "./index-B7XSbfWB.js";
import { m as motion, B as Badge } from "./proxy-whuL9X2s.js";
import { d as useBlogPosts } from "./useBackend-Da8Nj6aB.js";
import { B as BookOpen } from "./book-open-BsEL04Ax.js";
import { A as ArrowRight } from "./arrow-right-C8eDH_Mg.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M4 11a9 9 0 0 1 9 9", key: "pv89mb" }],
  ["path", { d: "M4 4a16 16 0 0 1 16 16", key: "k0647b" }],
  ["circle", { cx: "5", cy: "19", r: "1", key: "bfqh0e" }]
];
const Rss = createLucideIcon("rss", __iconNode);
const SAMPLE_POSTS = [
  {
    id: BigInt(1),
    title: "10 AI Tools That Will 10x Your Productivity in 2026",
    body: "The landscape of AI-powered productivity tools has exploded in the past year. From automated content generation to intelligent workflow orchestration, the tools available today would have seemed like science fiction just five years ago. In this deep dive, we explore the ten AI tools that are genuinely transforming how professionals work, save time, and scale their output without burning out. Whether you're a solo creator, a startup founder, or an enterprise team lead, these tools are reshaping what's possible.",
    affiliateLinks: [
      { linkLabel: "Try AutoRevenue AI Tools →", url: "https://caffeine.ai" },
      {
        linkLabel: "Get the Full Productivity Stack",
        url: "https://caffeine.ai"
      }
    ],
    publishedAt: BigInt(Date.now() - 2 * 24 * 60 * 60 * 1e3) * BigInt(1e6)
  },
  {
    id: BigInt(2),
    title: "Passive Income Streams: How to Build Revenue While You Sleep",
    body: "Building passive income used to mean buying rental properties or dividend stocks — options that required significant capital upfront. Today, digital passive income has leveled the playing field. With the right tools and a one-time setup investment, anyone can create streams of income that operate 24/7 without constant intervention. The key insight is that digital products, SaaS tools, and affiliate content all share one property: they decouple your time from your income.",
    affiliateLinks: [
      {
        linkLabel: "Start Your Passive Income Engine",
        url: "https://caffeine.ai"
      },
      { linkLabel: "Explore Digital Products", url: "https://caffeine.ai" }
    ],
    publishedAt: BigInt(Date.now() - 5 * 24 * 60 * 60 * 1e3) * BigInt(1e6)
  },
  {
    id: BigInt(3),
    title: "The Future of Automated Business: AI Agents Running the Show",
    body: "We are entering an era where software agents — autonomous programs that pursue goals, adapt to feedback, and coordinate with each other — are becoming the backbone of digital businesses. The most forward-thinking entrepreneurs aren't just using AI as a tool; they're deploying it as a team. Imagine a business where an AI agent generates blog content, another optimizes it for SEO, a third manages customer queries — all running in parallel, all day, every day.",
    affiliateLinks: [
      { linkLabel: "Automate Your Business Today", url: "https://caffeine.ai" },
      { linkLabel: "Explore AI API Tools", url: "https://caffeine.ai" }
    ],
    publishedAt: BigInt(Date.now() - 10 * 24 * 60 * 60 * 1e3) * BigInt(1e6)
  }
];
function formatDate(publishedAt) {
  const ms = Number(publishedAt / BigInt(1e6));
  return new Date(ms).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric"
  });
}
function getExcerpt(body) {
  return body.slice(0, 150).trimEnd() + (body.length > 150 ? "…" : "");
}
function PostCardSkeleton() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-2xl border border-border bg-card p-6 space-y-3", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-5 w-24 rounded-full" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-7 w-4/5" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-full" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-3/4" }),
    /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-4 w-20" })
  ] });
}
function PostCard({ post, index }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.article,
    {
      initial: { opacity: 0, y: 24 },
      whileInView: { opacity: 1, y: 0 },
      viewport: { once: true },
      transition: { duration: 0.4, delay: index * 0.1 },
      className: "group relative rounded-2xl border border-border bg-card hover:border-primary/40 hover:glow-primary transition-smooth overflow-hidden flex flex-col",
      "data-ocid": "blog-post-card",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-0.5 w-full gradient-accent opacity-60 group-hover:opacity-100 transition-smooth" }),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 flex flex-col flex-1 gap-4", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { variant: "secondary", className: "text-xs font-mono", children: formatDate(post.publishedAt) }),
            post.affiliateLinks.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { className: "text-xs bg-accent/20 text-accent border-accent/30", children: [
              post.affiliateLinks.length,
              " resource",
              post.affiliateLinks.length !== 1 ? "s" : ""
            ] })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-lg font-semibold leading-snug text-card-foreground group-hover:text-primary transition-smooth line-clamp-2", children: post.title }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground leading-relaxed flex-1", children: getExcerpt(post.body) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Link,
            {
              to: "/blog/$postId",
              params: { postId: post.id.toString() },
              className: "inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:text-accent transition-smooth mt-auto w-fit",
              "data-ocid": "blog-read-more",
              children: [
                "Read More",
                /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "w-4 h-4 group-hover:translate-x-1 transition-smooth" })
              ]
            }
          )
        ] })
      ]
    }
  );
}
function BlogPage() {
  const { data: posts, isLoading } = useBlogPosts();
  const displayPosts = posts && posts.length > 0 ? posts : SAMPLE_POSTS;
  const isSample = !posts || posts.length === 0;
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-h-screen bg-background", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-card border-b border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-4 py-16 md:py-20", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 20 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.5 },
        className: "max-w-2xl",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-4", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Rss, { className: "w-5 h-5 text-primary" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-mono text-muted-foreground uppercase tracking-widest", children: "Affiliate Blog" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "font-display text-4xl md:text-5xl font-bold text-foreground leading-tight mb-4", children: [
            "AI & Automation ",
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary", children: "Insights" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-lg leading-relaxed", children: "Expert guides on AI tools, passive income strategies, and building automated businesses. Every article includes vetted resources to accelerate your journey." })
        ]
      }
    ) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "container mx-auto px-4 py-12 md:py-16", children: [
      isSample && !isLoading && /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0 },
          animate: { opacity: 1 },
          className: "mb-8 rounded-xl border border-accent/20 bg-accent/5 px-4 py-3 flex items-center gap-3",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "w-4 h-4 text-accent shrink-0" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground", children: "Sample posts shown — add real posts from the Admin panel." })
          ]
        }
      ),
      isLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6", children: [1, 2, 3].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(PostCardSkeleton, {}, i)) }) : /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6",
          "data-ocid": "blog-posts-grid",
          children: displayPosts.map((post, index) => /* @__PURE__ */ jsxRuntimeExports.jsx(PostCard, { post, index }, post.id.toString()))
        }
      )
    ] })
  ] });
}
export {
  BlogPage
};
