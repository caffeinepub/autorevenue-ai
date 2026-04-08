import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Link, useParams } from "@tanstack/react-router";
import { ArrowLeft, Calendar, ExternalLink, Zap } from "lucide-react";
import { motion } from "motion/react";
import { useBlogPost } from "../hooks/useBackend";
import type { AffiliateLink } from "../types";

function formatDate(publishedAt: bigint): string {
  const ms = Number(publishedAt / BigInt(1_000_000));
  return new Date(ms).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function AffiliateLinkCard({
  link,
  index,
}: { link: AffiliateLink; index: number }) {
  return (
    <motion.a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, x: -16 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.35, delay: index * 0.1 }}
      className="group flex items-center justify-between gap-4 rounded-xl border border-primary/30 bg-primary/5 hover:bg-primary/10 hover:border-primary/60 hover:glow-primary px-5 py-4 transition-smooth"
      data-ocid="affiliate-link-btn"
    >
      <div className="flex items-center gap-3 min-w-0">
        <div className="shrink-0 w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center">
          <Zap className="w-4 h-4 text-primary" />
        </div>
        <span className="font-medium text-foreground truncate">
          {link.linkLabel}
        </span>
      </div>
      <ExternalLink className="w-4 h-4 text-primary shrink-0 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-smooth" />
    </motion.a>
  );
}

function PostSkeleton() {
  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <Skeleton className="h-5 w-32" />
      <Skeleton className="h-10 w-4/5" />
      <Skeleton className="h-4 w-40" />
      <div className="space-y-3 pt-6">
        {[1, 2, 3, 4].map((i) => (
          <Skeleton key={i} className="h-4 w-full" />
        ))}
        <Skeleton className="h-4 w-3/4" />
      </div>
    </div>
  );
}

export function BlogPostPage() {
  const { postId } = useParams({ from: "/layout/blog/$postId" });
  const id = postId ? BigInt(postId) : null;
  const { data: post, isLoading } = useBlogPost(id);

  return (
    <div className="min-h-screen bg-background">
      {/* Breadcrumb header */}
      <div className="bg-card border-b border-border">
        <div className="container mx-auto px-4 py-4 flex items-center gap-2 text-sm text-muted-foreground">
          <Link
            to="/blog"
            className="inline-flex items-center gap-1.5 hover:text-primary transition-smooth"
            data-ocid="blog-back-link"
          >
            <ArrowLeft className="w-4 h-4" />
            Blog
          </Link>
          {post && (
            <>
              <span>/</span>
              <span className="text-foreground truncate max-w-xs">
                {post.title}
              </span>
            </>
          )}
        </div>
      </div>

      <div className="container mx-auto px-4 py-12 md:py-16">
        {isLoading && <PostSkeleton />}

        {!isLoading && !post && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl mx-auto text-center py-20"
            data-ocid="blog-post-not-found"
          >
            <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center mx-auto mb-6">
              <Zap className="w-8 h-8 text-muted-foreground" />
            </div>
            <h2 className="font-display text-2xl font-bold text-foreground mb-3">
              Post Not Found
            </h2>
            <p className="text-muted-foreground mb-8">
              This post may have been removed or the link is incorrect.
            </p>
            <Button asChild variant="outline">
              <Link to="/blog">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Blog
              </Link>
            </Button>
          </motion.div>
        )}

        {!isLoading && post && (
          <div className="max-w-3xl mx-auto">
            {/* Article header */}
            <motion.header
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-10"
            >
              <Badge variant="secondary" className="mb-4 font-mono text-xs">
                <Calendar className="w-3 h-3 mr-1.5" />
                {formatDate(post.publishedAt)}
              </Badge>

              <h1 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-foreground leading-tight mb-6">
                {post.title}
              </h1>

              {/* Decorative divider */}
              <div className="h-px w-full bg-border relative overflow-hidden">
                <div className="absolute inset-0 gradient-accent opacity-50" />
              </div>
            </motion.header>

            {/* Article body */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.15 }}
              className="prose-zone mb-14"
              data-ocid="blog-post-body"
            >
              {post.body
                .split("\n\n")
                .filter((p) => p.trim().length > 0)
                .map((paragraph) => (
                  <p
                    key={paragraph.slice(0, 40)}
                    className="text-foreground/85 leading-relaxed text-base md:text-lg mb-5 last:mb-0"
                  >
                    {paragraph.trim()}
                  </p>
                ))}
            </motion.div>

            {/* Affiliate links */}
            {post.affiliateLinks.length > 0 && (
              <motion.section
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4 }}
                className="rounded-2xl border border-border bg-card p-6 md:p-8"
                data-ocid="affiliate-links-section"
              >
                <div className="flex items-center gap-2 mb-6">
                  <div className="w-7 h-7 rounded-lg gradient-accent flex items-center justify-center shrink-0">
                    <Zap className="w-4 h-4 text-white" />
                  </div>
                  <h2 className="font-display text-lg font-semibold text-foreground">
                    Recommended Resources
                  </h2>
                  <Badge className="ml-auto bg-accent/20 text-accent border-accent/30 text-xs">
                    {post.affiliateLinks.length} link
                    {post.affiliateLinks.length !== 1 ? "s" : ""}
                  </Badge>
                </div>

                <div className="space-y-3">
                  {post.affiliateLinks.map((link, index) => (
                    <AffiliateLinkCard
                      key={`${link.url}-${link.linkLabel}`}
                      link={link}
                      index={index}
                    />
                  ))}
                </div>
              </motion.section>
            )}

            {/* Back nav */}
            <div className="mt-10 pt-8 border-t border-border">
              <Button
                asChild
                variant="ghost"
                className="text-muted-foreground hover:text-primary"
              >
                <Link to="/blog" data-ocid="blog-back-bottom">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to all posts
                </Link>
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
