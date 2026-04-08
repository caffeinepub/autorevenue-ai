import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "@tanstack/react-router";
import { ArrowRight, BookOpen, Rss } from "lucide-react";
import { motion } from "motion/react";
import { useBlogPosts } from "../hooks/useBackend";
import type { BlogPost } from "../types";

const SAMPLE_POSTS: BlogPost[] = [
  {
    id: BigInt(1),
    title: "10 AI Tools That Will 10x Your Productivity in 2026",
    body: "The landscape of AI-powered productivity tools has exploded in the past year. From automated content generation to intelligent workflow orchestration, the tools available today would have seemed like science fiction just five years ago. In this deep dive, we explore the ten AI tools that are genuinely transforming how professionals work, save time, and scale their output without burning out. Whether you're a solo creator, a startup founder, or an enterprise team lead, these tools are reshaping what's possible.",
    affiliateLinks: [
      { linkLabel: "Try AutoRevenue AI Tools →", url: "https://caffeine.ai" },
      {
        linkLabel: "Get the Full Productivity Stack",
        url: "https://caffeine.ai",
      },
    ],
    publishedAt:
      BigInt(Date.now() - 2 * 24 * 60 * 60 * 1000) * BigInt(1_000_000),
  },
  {
    id: BigInt(2),
    title: "Passive Income Streams: How to Build Revenue While You Sleep",
    body: "Building passive income used to mean buying rental properties or dividend stocks — options that required significant capital upfront. Today, digital passive income has leveled the playing field. With the right tools and a one-time setup investment, anyone can create streams of income that operate 24/7 without constant intervention. The key insight is that digital products, SaaS tools, and affiliate content all share one property: they decouple your time from your income.",
    affiliateLinks: [
      {
        linkLabel: "Start Your Passive Income Engine",
        url: "https://caffeine.ai",
      },
      { linkLabel: "Explore Digital Products", url: "https://caffeine.ai" },
    ],
    publishedAt:
      BigInt(Date.now() - 5 * 24 * 60 * 60 * 1000) * BigInt(1_000_000),
  },
  {
    id: BigInt(3),
    title: "The Future of Automated Business: AI Agents Running the Show",
    body: "We are entering an era where software agents — autonomous programs that pursue goals, adapt to feedback, and coordinate with each other — are becoming the backbone of digital businesses. The most forward-thinking entrepreneurs aren't just using AI as a tool; they're deploying it as a team. Imagine a business where an AI agent generates blog content, another optimizes it for SEO, a third manages customer queries — all running in parallel, all day, every day.",
    affiliateLinks: [
      { linkLabel: "Automate Your Business Today", url: "https://caffeine.ai" },
      { linkLabel: "Explore AI API Tools", url: "https://caffeine.ai" },
    ],
    publishedAt:
      BigInt(Date.now() - 10 * 24 * 60 * 60 * 1000) * BigInt(1_000_000),
  },
];

function formatDate(publishedAt: bigint): string {
  const ms = Number(publishedAt / BigInt(1_000_000));
  return new Date(ms).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function getExcerpt(body: string): string {
  return body.slice(0, 150).trimEnd() + (body.length > 150 ? "…" : "");
}

function PostCardSkeleton() {
  return (
    <div className="rounded-2xl border border-border bg-card p-6 space-y-3">
      <Skeleton className="h-5 w-24 rounded-full" />
      <Skeleton className="h-7 w-4/5" />
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-4 w-3/4" />
      <Skeleton className="h-4 w-20" />
    </div>
  );
}

function PostCard({ post, index }: { post: BlogPost; index: number }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
      className="group relative rounded-2xl border border-border bg-card hover:border-primary/40 hover:glow-primary transition-smooth overflow-hidden flex flex-col"
      data-ocid="blog-post-card"
    >
      <div className="h-0.5 w-full gradient-accent opacity-60 group-hover:opacity-100 transition-smooth" />

      <div className="p-6 flex flex-col flex-1 gap-4">
        <div className="flex items-center justify-between gap-2">
          <Badge variant="secondary" className="text-xs font-mono">
            {formatDate(post.publishedAt)}
          </Badge>
          {post.affiliateLinks.length > 0 && (
            <Badge className="text-xs bg-accent/20 text-accent border-accent/30">
              {post.affiliateLinks.length} resource
              {post.affiliateLinks.length !== 1 ? "s" : ""}
            </Badge>
          )}
        </div>

        <h2 className="font-display text-lg font-semibold leading-snug text-card-foreground group-hover:text-primary transition-smooth line-clamp-2">
          {post.title}
        </h2>

        <p className="text-sm text-muted-foreground leading-relaxed flex-1">
          {getExcerpt(post.body)}
        </p>

        <Link
          to="/blog/$postId"
          params={{ postId: post.id.toString() }}
          className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:text-accent transition-smooth mt-auto w-fit"
          data-ocid="blog-read-more"
        >
          Read More
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-smooth" />
        </Link>
      </div>
    </motion.article>
  );
}

export function BlogPage() {
  const { data: posts, isLoading } = useBlogPosts();
  const displayPosts = posts && posts.length > 0 ? posts : SAMPLE_POSTS;
  const isSample = !posts || posts.length === 0;

  return (
    <div className="min-h-screen bg-background">
      <section className="bg-card border-b border-border">
        <div className="container mx-auto px-4 py-16 md:py-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-2xl"
          >
            <div className="flex items-center gap-2 mb-4">
              <Rss className="w-5 h-5 text-primary" />
              <span className="text-sm font-mono text-muted-foreground uppercase tracking-widest">
                Affiliate Blog
              </span>
            </div>
            <h1 className="font-display text-4xl md:text-5xl font-bold text-foreground leading-tight mb-4">
              AI & Automation <span className="text-primary">Insights</span>
            </h1>
            <p className="text-muted-foreground text-lg leading-relaxed">
              Expert guides on AI tools, passive income strategies, and building
              automated businesses. Every article includes vetted resources to
              accelerate your journey.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="container mx-auto px-4 py-12 md:py-16">
        {isSample && !isLoading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mb-8 rounded-xl border border-accent/20 bg-accent/5 px-4 py-3 flex items-center gap-3"
          >
            <BookOpen className="w-4 h-4 text-accent shrink-0" />
            <p className="text-sm text-muted-foreground">
              Sample posts shown — add real posts from the Admin panel.
            </p>
          </motion.div>
        )}

        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <PostCardSkeleton key={i} />
            ))}
          </div>
        ) : (
          <div
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            data-ocid="blog-posts-grid"
          >
            {displayPosts.map((post, index) => (
              <PostCard key={post.id.toString()} post={post} index={index} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
