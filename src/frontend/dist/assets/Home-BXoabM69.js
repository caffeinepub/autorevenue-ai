import { c as createLucideIcon, j as jsxRuntimeExports, L as Link, B as Button, a as Bot, Z as Zap } from "./index-Ck_WLmR4.js";
import { B as Badge } from "./badge-B7u9iuU3.js";
import { m as motion } from "./proxy-9DECdQl-.js";
import { A as ArrowRight } from "./arrow-right-De4TBBVL.js";
import { T as TrendingUp, S as Shield } from "./trending-up-thT6eokJ.js";
import { S as ShoppingBag } from "./shopping-bag-DbNP_-2M.js";
import { B as BookOpen } from "./book-open-DhomqbRH.js";
import { C as CodeXml } from "./code-xml-DELB5ic7.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  [
    "path",
    {
      d: "M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",
      key: "r04s7s"
    }
  ]
];
const Star = createLucideIcon("star", __iconNode);
const REVENUE_STREAMS = [
  {
    icon: Zap,
    label: "AI Writing Tools",
    description: "Enhance, expand, summarize, or fix any text with AI. All enhancement modes freely accessible — no subscription required.",
    href: "/tools",
    cta: "Try Free",
    badge: "Free Access",
    badgeColor: "bg-accent/10 text-accent border-accent/30",
    metric: "4",
    metricLabel: "Enhancement modes"
  },
  {
    icon: ShoppingBag,
    label: "Digital Store",
    description: "Browse AI-generated eBooks, templates, and guides. Payment collection activates soon — explore the full catalog now.",
    href: "/store",
    cta: "Explore Store",
    badge: "Coming Soon",
    badgeColor: "bg-primary/10 text-primary border-primary/30",
    metric: "100+",
    metricLabel: "Digital products"
  },
  {
    icon: BookOpen,
    label: "Affiliate Blog",
    description: "AI-generated content with embedded affiliate links. Passive income as readers click and buy. Content posts automatically.",
    href: "/blog",
    cta: "Read Blog",
    badge: "Live Now",
    badgeColor: "bg-accent/10 text-accent border-accent/30",
    metric: "24/7",
    metricLabel: "Auto-generated"
  },
  {
    icon: CodeXml,
    label: "Pay-per-use API",
    description: "Powerful AI analysis tools on demand — text summarization and keyword extraction. Free preview with unlimited usage.",
    href: "/api-tool",
    cta: "Try API Tools",
    badge: "Free Preview",
    badgeColor: "bg-primary/10 text-primary border-primary/30",
    metric: "∞",
    metricLabel: "Free until launch"
  }
];
const STATS = [
  { label: "Revenue Streams", value: "4", icon: TrendingUp },
  { label: "Security Level", value: "A+", icon: Shield },
  { label: "AI Agents Active", value: "12", icon: Bot },
  { label: "Platform Rating", value: "4.9★", icon: Star }
];
function HomePage() {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-col", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "relative min-h-[90vh] flex items-center overflow-hidden bg-background", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "absolute inset-0 z-0", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "img",
          {
            src: "/assets/generated/hero-dashboard.dim_1200x600.jpg",
            alt: "AutoRevenue AI Dashboard",
            className: "w-full h-full object-cover opacity-20"
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-0 bg-gradient-to-b from-background/40 via-background/70 to-background" })
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "absolute inset-0 z-0 opacity-10",
          style: {
            backgroundImage: "linear-gradient(oklch(var(--primary) / 0.3) 1px, transparent 1px), linear-gradient(90deg, oklch(var(--primary) / 0.3) 1px, transparent 1px)",
            backgroundSize: "60px 60px"
          }
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container relative z-10 mx-auto px-4 py-24", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 30 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.6 },
          className: "max-w-3xl",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { className: "mb-6 border border-primary/30 bg-primary/10 text-primary px-3 py-1 font-mono text-xs tracking-widest uppercase", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-1.5 w-1.5 rounded-full bg-primary inline-block mr-2 pulse-soft" }),
              "All systems active"
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("h1", { className: "font-display text-5xl md:text-7xl font-bold leading-tight tracking-tight mb-6", children: [
              "Four Revenue Streams.",
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "gradient-accent bg-clip-text text-transparent", children: "One Platform." })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-lg md:text-xl text-muted-foreground leading-relaxed mb-10 max-w-2xl", children: "AutoRevenue AI combines subscription SaaS tools, a digital product store, an AI-powered affiliate blog, and pay-per-use API tools — all automated and running 24/7 on the Internet Computer." }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/tools", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  size: "lg",
                  className: "gap-2 bg-primary hover:bg-primary/90 glow-primary text-base font-semibold px-8",
                  "data-ocid": "hero-cta-primary",
                  children: [
                    "Try Free — No Setup",
                    /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "h-5 w-5" })
                  ]
                }
              ) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/admin", children: /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  size: "lg",
                  variant: "outline",
                  className: "gap-2 border-border hover:border-primary/50 text-base",
                  "data-ocid": "hero-cta-admin",
                  children: "Admin Dashboard"
                }
              ) })
            ] })
          ]
        }
      ) })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "bg-card border-y border-border", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container mx-auto px-4 py-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 md:grid-cols-4 gap-6", children: STATS.map((stat, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 10 },
        whileInView: { opacity: 1, y: 0 },
        viewport: { once: true },
        transition: { delay: i * 0.1 },
        className: "flex items-center gap-3",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-10 w-10 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(stat.icon, { className: "h-5 w-5 text-primary" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-2xl font-display font-bold text-foreground", children: stat.value }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: stat.label })
          ] })
        ]
      },
      stat.label
    )) }) }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsx("section", { className: "py-24 bg-muted/30", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 20 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          className: "text-center mb-16",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display text-4xl font-bold mb-4", children: [
              "Four Ways to Earn,",
              " ",
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-primary", children: "Fully Automated" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-lg max-w-2xl mx-auto", children: "Each revenue stream runs independently with zero manual intervention. Set it up once, earn continuously." })
          ]
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-1 md:grid-cols-2 gap-6", children: REVENUE_STREAMS.map((stream, i) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, y: 20 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true },
          transition: { delay: i * 0.1 },
          className: "group relative rounded-2xl border border-border bg-card p-6 hover:border-primary/30 transition-smooth",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "div",
              {
                className: "absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-smooth",
                style: {
                  background: "radial-gradient(ellipse at top left, oklch(var(--primary) / 0.04), transparent 60%)"
                }
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start justify-between mb-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-12 w-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center group-hover:border-primary/40 transition-smooth", children: /* @__PURE__ */ jsxRuntimeExports.jsx(stream.icon, { className: "h-6 w-6 text-primary" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: `border ${stream.badgeColor} text-xs`, children: stream.badge })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display text-xl font-semibold mb-2", children: stream.label }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm leading-relaxed mb-4", children: stream.description }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-2xl font-display font-bold text-foreground", children: stream.metric }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground ml-2", children: stream.metricLabel })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: stream.href, children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    size: "sm",
                    variant: "outline",
                    className: "gap-2 border-border hover:border-primary/50 hover:text-primary group-hover:border-primary/40 transition-smooth",
                    "data-ocid": `stream-cta-${stream.label.toLowerCase().replace(/\s+/g, "-")}`,
                    children: [
                      stream.cta,
                      /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "h-3.5 w-3.5" })
                    ]
                  }
                ) })
              ] })
            ] })
          ]
        },
        stream.label
      )) })
    ] }) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("section", { className: "py-24 bg-background relative overflow-hidden", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(
        "div",
        {
          className: "absolute inset-0 opacity-5",
          style: {
            backgroundImage: "radial-gradient(circle at 50% 50%, oklch(var(--primary)), transparent 70%)"
          }
        }
      ),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "container relative mx-auto px-4 text-center", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, scale: 0.96 },
          whileInView: { opacity: 1, scale: 1 },
          viewport: { once: true },
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-4xl font-bold mb-4", children: "Start Exploring on Autopilot" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-lg mb-8 max-w-xl mx-auto", children: "Login with Internet Identity and explore all four revenue streams for free. No credit card, no setup required." }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex flex-wrap gap-4 justify-center", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/tools", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  size: "lg",
                  className: "bg-primary hover:bg-primary/90 glow-primary gap-2 px-8",
                  "data-ocid": "bottom-cta",
                  children: [
                    "Explore Platform Free",
                    /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "h-5 w-5" })
                  ]
                }
              ) }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/blog", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  size: "lg",
                  variant: "ghost",
                  className: "gap-2 text-muted-foreground hover:text-foreground",
                  children: [
                    "Read Blog",
                    /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "h-4 w-4" })
                  ]
                }
              ) })
            ] })
          ]
        }
      ) })
    ] })
  ] });
}
export {
  HomePage
};
