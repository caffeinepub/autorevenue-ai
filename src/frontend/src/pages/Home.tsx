import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BookOpen,
  Bot,
  Code2,
  Shield,
  ShoppingBag,
  Star,
  TrendingUp,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";

const REVENUE_STREAMS = [
  {
    icon: Zap,
    label: "AI Writing Tools",
    description:
      "Enhance, expand, summarize, or fix any text with AI. All enhancement modes freely accessible — no subscription required.",
    href: "/tools",
    cta: "Try Free",
    badge: "Free Access",
    badgeColor: "bg-accent/10 text-accent border-accent/30",
    metric: "4",
    metricLabel: "Enhancement modes",
  },
  {
    icon: ShoppingBag,
    label: "Digital Store",
    description:
      "Browse AI-generated eBooks, templates, and guides. Payment collection activates soon — explore the full catalog now.",
    href: "/store",
    cta: "Explore Store",
    badge: "Coming Soon",
    badgeColor: "bg-primary/10 text-primary border-primary/30",
    metric: "100+",
    metricLabel: "Digital products",
  },
  {
    icon: BookOpen,
    label: "Affiliate Blog",
    description:
      "AI-generated content with embedded affiliate links. Passive income as readers click and buy. Content posts automatically.",
    href: "/blog",
    cta: "Read Blog",
    badge: "Live Now",
    badgeColor: "bg-accent/10 text-accent border-accent/30",
    metric: "24/7",
    metricLabel: "Auto-generated",
  },
  {
    icon: Code2,
    label: "Pay-per-use API",
    description:
      "Powerful AI analysis tools on demand — text summarization and keyword extraction. Free preview with unlimited usage.",
    href: "/api-tool",
    cta: "Try API Tools",
    badge: "Free Preview",
    badgeColor: "bg-primary/10 text-primary border-primary/30",
    metric: "∞",
    metricLabel: "Free until launch",
  },
];

const STATS = [
  { label: "Revenue Streams", value: "4", icon: TrendingUp },
  { label: "Security Level", value: "A+", icon: Shield },
  { label: "AI Agents Active", value: "12", icon: Bot },
  { label: "Platform Rating", value: "4.9★", icon: Star },
];

export function HomePage() {
  return (
    <div className="flex flex-col">
      {/* Hero */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden bg-background">
        {/* Background image */}
        <div className="absolute inset-0 z-0">
          <img
            src="/assets/generated/hero-dashboard.dim_1200x600.jpg"
            alt="AutoRevenue AI Dashboard"
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/40 via-background/70 to-background" />
        </div>

        {/* Decorative grid */}
        <div
          className="absolute inset-0 z-0 opacity-10"
          style={{
            backgroundImage:
              "linear-gradient(oklch(var(--primary) / 0.3) 1px, transparent 1px), linear-gradient(90deg, oklch(var(--primary) / 0.3) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />

        <div className="container relative z-10 mx-auto px-4 py-24">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <Badge className="mb-6 border border-primary/30 bg-primary/10 text-primary px-3 py-1 font-mono text-xs tracking-widest uppercase">
              <span className="h-1.5 w-1.5 rounded-full bg-primary inline-block mr-2 pulse-soft" />
              All systems active
            </Badge>

            <h1 className="font-display text-5xl md:text-7xl font-bold leading-tight tracking-tight mb-6">
              Four Revenue Streams.{" "}
              <span className="gradient-accent bg-clip-text text-transparent">
                One Platform.
              </span>
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-10 max-w-2xl">
              AutoRevenue AI combines subscription SaaS tools, a digital product
              store, an AI-powered affiliate blog, and pay-per-use API tools —
              all automated and running 24/7 on the Internet Computer.
            </p>

            <div className="flex flex-wrap gap-4">
              <Link to="/tools">
                <Button
                  size="lg"
                  className="gap-2 bg-primary hover:bg-primary/90 glow-primary text-base font-semibold px-8"
                  data-ocid="hero-cta-primary"
                >
                  Try Free — No Setup
                  <ArrowRight className="h-5 w-5" />
                </Button>
              </Link>
              <Link to="/admin">
                <Button
                  size="lg"
                  variant="outline"
                  className="gap-2 border-border hover:border-primary/50 text-base"
                  data-ocid="hero-cta-admin"
                >
                  Admin Dashboard
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats bar */}
      <section className="bg-card border-y border-border">
        <div className="container mx-auto px-4 py-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {STATS.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex items-center gap-3"
              >
                <div className="h-10 w-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
                  <stat.icon className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="text-2xl font-display font-bold text-foreground">
                    {stat.value}
                  </p>
                  <p className="text-xs text-muted-foreground">{stat.label}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Revenue Streams */}
      <section className="py-24 bg-muted/30">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-display text-4xl font-bold mb-4">
              Four Ways to Earn,{" "}
              <span className="text-primary">Fully Automated</span>
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Each revenue stream runs independently with zero manual
              intervention. Set it up once, earn continuously.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {REVENUE_STREAMS.map((stream, i) => (
              <motion.div
                key={stream.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group relative rounded-2xl border border-border bg-card p-6 hover:border-primary/30 transition-smooth"
              >
                <div
                  className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-smooth"
                  style={{
                    background:
                      "radial-gradient(ellipse at top left, oklch(var(--primary) / 0.04), transparent 60%)",
                  }}
                />
                <div className="relative">
                  <div className="flex items-start justify-between mb-4">
                    <div className="h-12 w-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center group-hover:border-primary/40 transition-smooth">
                      <stream.icon className="h-6 w-6 text-primary" />
                    </div>
                    <Badge className={`border ${stream.badgeColor} text-xs`}>
                      {stream.badge}
                    </Badge>
                  </div>

                  <h3 className="font-display text-xl font-semibold mb-2">
                    {stream.label}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                    {stream.description}
                  </p>

                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-2xl font-display font-bold text-foreground">
                        {stream.metric}
                      </span>
                      <span className="text-xs text-muted-foreground ml-2">
                        {stream.metricLabel}
                      </span>
                    </div>
                    <Link to={stream.href}>
                      <Button
                        size="sm"
                        variant="outline"
                        className="gap-2 border-border hover:border-primary/50 hover:text-primary group-hover:border-primary/40 transition-smooth"
                        data-ocid={`stream-cta-${stream.label.toLowerCase().replace(/\s+/g, "-")}`}
                      >
                        {stream.cta}
                        <ArrowRight className="h-3.5 w-3.5" />
                      </Button>
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-background relative overflow-hidden">
        <div
          className="absolute inset-0 opacity-5"
          style={{
            backgroundImage:
              "radial-gradient(circle at 50% 50%, oklch(var(--primary)), transparent 70%)",
          }}
        />
        <div className="container relative mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="font-display text-4xl font-bold mb-4">
              Start Exploring on Autopilot
            </h2>
            <p className="text-muted-foreground text-lg mb-8 max-w-xl mx-auto">
              Login with Internet Identity and explore all four revenue streams
              for free. No credit card, no setup required.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link to="/tools">
                <Button
                  size="lg"
                  className="bg-primary hover:bg-primary/90 glow-primary gap-2 px-8"
                  data-ocid="bottom-cta"
                >
                  Explore Platform Free
                  <ArrowRight className="h-5 w-5" />
                </Button>
              </Link>
              <Link to="/blog">
                <Button
                  size="lg"
                  variant="ghost"
                  className="gap-2 text-muted-foreground hover:text-foreground"
                >
                  Read Blog
                  <BookOpen className="h-4 w-4" />
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
