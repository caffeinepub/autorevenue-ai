import { c as createLucideIcon, j as jsxRuntimeExports, u as useAuth, r as reactExports, B as Button, b as LogIn, S as Skeleton, Z as Zap } from "./index-BHf3qayU.js";
import { m as motion, B as Badge } from "./proxy-DfpnuRNy.js";
import { toast as ue } from "./index-BHLC3XIS.js";
import { n as useIsCallerAdmin, o as useRevenueStats, p as useRecentTransactions, q as useIsStripeConfigured, r as useAdminGenerateBlogPost, s as useSetStripeConfiguration, T as TransactionCategory } from "./useBackend-Bf3NWPxs.js";
import { S as Shield, T as TrendingUp } from "./trending-up-GmPTNvwW.js";
import { C as CircleX } from "./circle-x-CuRDL7Y_.js";
import { S as ShoppingCart } from "./shopping-cart-DAsQLkOO.js";
import { C as CreditCard } from "./credit-card-CrenEAwt.js";
import { B as BookOpen } from "./book-open-C8BfnB-S.js";
import { C as CircleCheckBig } from "./circle-check-big-K8qi8vSD.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["line", { x1: "12", x2: "12", y1: "2", y2: "22", key: "7eqyqh" }],
  ["path", { d: "M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6", key: "1b0p4s" }]
];
const DollarSign = createLucideIcon("dollar-sign", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  [
    "path",
    {
      d: "M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z",
      key: "1qme2f"
    }
  ],
  ["circle", { cx: "12", cy: "12", r: "3", key: "1v7zrd" }]
];
const Settings = createLucideIcon("settings", __iconNode$1);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode = [
  ["path", { d: "M12 20h.01", key: "zekei9" }],
  ["path", { d: "M2 8.82a15 15 0 0 1 20 0", key: "dnpr2z" }],
  ["path", { d: "M5 12.859a10 10 0 0 1 14 0", key: "1x1e6c" }],
  ["path", { d: "M8.5 16.429a5 5 0 0 1 7 0", key: "1bycff" }]
];
const Wifi = createLucideIcon("wifi", __iconNode);
function formatCents$1(cents) {
  return `$${(Number(cents) / 100).toFixed(2)}`;
}
function RevenueCard({
  label,
  amountCents,
  icon: Icon,
  accent = "primary",
  index = 0
}) {
  const iconColorClass = accent === "accent" ? "text-accent" : accent === "muted" ? "text-muted-foreground" : "text-primary";
  const glowClass = accent === "accent" ? "glow-accent" : accent === "primary" ? "glow-primary" : "";
  const borderAccent = accent === "accent" ? "border-accent/20 hover:border-accent/40" : accent === "primary" ? "border-primary/20 hover:border-primary/40" : "border-border hover:border-border";
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, y: 12 },
      animate: { opacity: 1, y: 0 },
      transition: { duration: 0.35, delay: index * 0.08 },
      "data-ocid": "admin-stat-card",
      className: `relative rounded-xl border bg-card p-5 overflow-hidden transition-smooth ${borderAccent}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          "div",
          {
            className: `absolute -top-4 -right-4 h-20 w-20 rounded-full opacity-10 blur-2xl ${accent === "accent" ? "bg-accent" : "bg-primary"}`
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "relative", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "div",
            {
              className: `inline-flex items-center justify-center h-9 w-9 rounded-lg mb-3 ${accent === "accent" ? "bg-accent/10 border border-accent/20" : accent === "primary" ? "bg-primary/10 border border-primary/20" : "bg-muted border border-border"}`,
              children: /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: `h-4 w-4 ${iconColorClass}` })
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx(
            "p",
            {
              className: `text-2xl font-display font-bold tracking-tight ${glowClass ? "" : ""}`,
              children: formatCents$1(amountCents)
            }
          ),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-1 font-medium uppercase tracking-wide", children: label })
        ] })
      ]
    }
  );
}
function categoryLabel(cat) {
  switch (cat) {
    case TransactionCategory.subscription:
      return "Subscription";
    case TransactionCategory.productSale:
      return "Product Sale";
    case TransactionCategory.payPerUse:
      return "Pay-per-use";
    default:
      return String(cat);
  }
}
function categoryColor(cat) {
  switch (cat) {
    case TransactionCategory.subscription:
      return "bg-primary/10 border-primary/20 text-primary";
    case TransactionCategory.productSale:
      return "bg-accent/10 border-accent/20 text-accent";
    case TransactionCategory.payPerUse:
      return "bg-secondary border-border text-muted-foreground";
    default:
      return "bg-muted border-border text-muted-foreground";
  }
}
function formatCents(cents) {
  return `$${(Number(cents) / 100).toFixed(2)}`;
}
function formatDate(ns) {
  try {
    return new Date(Number(ns / BigInt(1e6))).toLocaleDateString(
      "en-US",
      { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" }
    );
  } catch {
    return "Recently";
  }
}
function TransactionRow({ tx }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "tr",
    {
      className: "border-b border-border last:border-0 hover:bg-secondary/20 transition-colors",
      "data-ocid": "admin-tx-row",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("td", { className: "px-4 py-3 text-xs text-muted-foreground font-mono", children: [
          "#",
          tx.id.toString().slice(-6)
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-sm max-w-[200px] truncate", children: tx.description }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: `text-xs ${categoryColor(tx.category)}`, children: categoryLabel(tx.category) }) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-sm text-right font-mono font-semibold text-accent", children: formatCents(tx.amountInCents) }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("td", { className: "px-4 py-3 text-xs text-muted-foreground text-right whitespace-nowrap", children: formatDate(tx.occurredAt) })
      ]
    }
  );
}
function AdminPage() {
  const { isAuthenticated, login } = useAuth();
  const { data: isAdmin, isLoading: checkingAdmin } = useIsCallerAdmin();
  const { data: stats, isLoading: statsLoading } = useRevenueStats();
  const { data: transactions, isLoading: txLoading } = useRecentTransactions(20);
  const { data: stripeOk } = useIsStripeConfigured();
  const generatePost = useAdminGenerateBlogPost();
  const setStripe = useSetStripeConfiguration();
  const [blogTopic, setBlogTopic] = reactExports.useState("");
  const [stripeKey, setStripeKey] = reactExports.useState("");
  const [showStripeForm, setShowStripeForm] = reactExports.useState(false);
  async function handleGeneratePost() {
    if (!blogTopic.trim()) return;
    try {
      await generatePost.mutateAsync(blogTopic.trim());
      ue.success("Blog post generated and published!");
      setBlogTopic("");
    } catch {
      ue.error("Failed to generate blog post.");
    }
  }
  async function handleSaveStripe() {
    if (!stripeKey.trim()) return;
    try {
      await setStripe.mutateAsync({
        secretKey: stripeKey.trim(),
        allowedCountries: ["US", "GB", "CA", "AU", "DE", "FR"]
      });
      ue.success("Stripe configuration saved!");
      setStripeKey("");
      setShowStripeForm(false);
    } catch {
      ue.error("Failed to save Stripe configuration.");
    }
  }
  if (!isAuthenticated) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 py-24 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-16 w-16 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center mx-auto mb-6 glow-primary", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "h-7 w-7 text-primary" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl font-bold mb-3", children: "Admin Access Required" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mb-6 max-w-sm mx-auto", children: "Login with Internet Identity to access the admin dashboard." }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          onClick: login,
          className: "gap-2 bg-primary hover:bg-primary/90",
          "data-ocid": "admin-login",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(LogIn, { className: "h-4 w-4" }),
            "Login with Internet Identity"
          ]
        }
      )
    ] });
  }
  if (checkingAdmin) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 py-12 space-y-6", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-14 w-72" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 md:grid-cols-4 gap-4", children: [1, 2, 3, 4].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-28 rounded-xl" }, i)) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-64" })
    ] });
  }
  if (!isAdmin) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 py-24 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-16 w-16 rounded-2xl bg-destructive/10 border border-destructive/20 flex items-center justify-center mx-auto mb-6", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { className: "h-7 w-7 text-destructive" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl font-bold mb-3", children: "Access Denied" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground max-w-sm mx-auto", children: "Your account does not have admin permissions. Contact the platform owner to request access." })
    ] });
  }
  const totalRevenue = stats ? stats.totalSubscriptionRevenue + stats.totalProductSalesRevenue + stats.totalPayPerUseRevenue : BigInt(0);
  const revenueCards = [
    {
      label: "Total Revenue",
      value: totalRevenue,
      icon: DollarSign,
      accent: "primary"
    },
    {
      label: "Subscriptions",
      value: (stats == null ? void 0 : stats.totalSubscriptionRevenue) ?? BigInt(0),
      icon: TrendingUp,
      accent: "accent"
    },
    {
      label: "Product Sales",
      value: (stats == null ? void 0 : stats.totalProductSalesRevenue) ?? BigInt(0),
      icon: ShoppingCart,
      accent: "primary"
    },
    {
      label: "API Revenue",
      value: (stats == null ? void 0 : stats.totalPayPerUseRevenue) ?? BigInt(0),
      icon: Zap,
      accent: "accent"
    }
  ];
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 py-12", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 20 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.4 },
        className: "mb-10",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { className: "mb-3 bg-primary/10 border-primary/30 text-primary", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Shield, { className: "h-3 w-3 mr-1.5" }),
            "Admin Hub"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-4xl font-bold mb-2 tracking-tight", children: "Admin Dashboard" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: "Revenue overview, AI agent controls, and platform configuration." })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 md:grid-cols-4 gap-4 mb-10", children: statsLoading ? [1, 2, 3, 4].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-28 rounded-xl" }, i)) : revenueCards.map((card, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
      RevenueCard,
      {
        label: card.label,
        amountCents: card.value,
        icon: card.icon,
        accent: card.accent,
        index: i
      },
      card.label
    )) }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-3 gap-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "lg:col-span-2", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-border bg-card overflow-hidden", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-6 py-4 border-b border-border flex items-center justify-between", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-base font-semibold", children: "Recent Transactions" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-muted-foreground", children: "Last 20" })
        ] }),
        txLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-6 space-y-3", children: [1, 2, 3, 4, 5].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-9" }, i)) }) : !transactions || transactions.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "div",
          {
            className: "p-16 text-center text-muted-foreground text-sm",
            "data-ocid": "admin-tx-empty",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CreditCard, { className: "h-8 w-8 mx-auto mb-3 opacity-30" }),
              "No transactions yet. Revenue will appear here once payments come in."
            ]
          }
        ) : /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "overflow-x-auto", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("table", { className: "w-full", "data-ocid": "admin-tx-table", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("thead", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs("tr", { className: "border-b border-border bg-muted/30", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2.5 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider", children: "ID" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2.5 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider", children: "Description" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2.5 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider", children: "Category" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2.5 text-right text-xs font-medium text-muted-foreground uppercase tracking-wider", children: "Amount" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("th", { className: "px-4 py-2.5 text-right text-xs font-medium text-muted-foreground uppercase tracking-wider", children: "Date" })
          ] }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("tbody", { children: transactions.map((tx) => /* @__PURE__ */ jsxRuntimeExports.jsx(TransactionRow, { tx }, tx.id.toString())) })
        ] }) })
      ] }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, x: 20 },
            animate: { opacity: 1, x: 0 },
            transition: { delay: 0.2 },
            className: "rounded-xl border border-border bg-card p-5",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "font-display text-sm font-semibold mb-1 flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { className: "h-4 w-4 text-primary" }),
                "AI Agent: Blog Post"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-4", children: "Manually trigger the AI to generate and publish a blog post with affiliate links." }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "input",
                  {
                    type: "text",
                    value: blogTopic,
                    onChange: (e) => setBlogTopic(e.target.value),
                    onKeyDown: (e) => e.key === "Enter" && handleGeneratePost(),
                    placeholder: "e.g. Best AI tools for 2026...",
                    className: "w-full rounded-lg bg-background border border-input px-3 py-2 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-smooth",
                    "data-ocid": "admin-blog-topic"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    onClick: handleGeneratePost,
                    disabled: generatePost.isPending || !blogTopic.trim(),
                    size: "sm",
                    className: "w-full bg-primary hover:bg-primary/90 gap-2",
                    "data-ocid": "admin-generate-blog",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Wifi, { className: "h-3.5 w-3.5" }),
                      generatePost.isPending ? "Generating…" : "Generate & Publish"
                    ]
                  }
                )
              ] })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, x: 20 },
            animate: { opacity: 1, x: 0 },
            transition: { delay: 0.3 },
            className: "rounded-xl border border-border bg-card p-5",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("h3", { className: "font-display text-sm font-semibold mb-1 flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Settings, { className: "h-4 w-4 text-primary" }),
                "Stripe Configuration"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mb-4", children: "Connect Stripe to enable all payment features." }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "flex items-center gap-2 mb-4 text-sm", children: stripeOk ? /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "h-4 w-4 text-accent shrink-0" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-accent font-medium text-xs", children: "Stripe connected" })
              ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(jsxRuntimeExports.Fragment, { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { className: "h-4 w-4 text-destructive shrink-0" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-destructive font-medium text-xs", children: "Not configured — payments disabled" })
              ] }) }),
              !showStripeForm ? /* @__PURE__ */ jsxRuntimeExports.jsx(
                Button,
                {
                  variant: "outline",
                  size: "sm",
                  className: "w-full",
                  onClick: () => setShowStripeForm(true),
                  "data-ocid": "admin-stripe-configure",
                  children: stripeOk ? "Update API Key" : "Configure Stripe"
                }
              ) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "input",
                  {
                    type: "password",
                    value: stripeKey,
                    onChange: (e) => setStripeKey(e.target.value),
                    placeholder: "sk_live_...",
                    className: "w-full rounded-lg bg-background border border-input px-3 py-2 text-sm font-mono placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-smooth",
                    "data-ocid": "admin-stripe-key"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      size: "sm",
                      onClick: handleSaveStripe,
                      disabled: setStripe.isPending || !stripeKey.trim(),
                      className: "flex-1 bg-primary hover:bg-primary/90",
                      "data-ocid": "admin-stripe-save",
                      children: setStripe.isPending ? "Saving…" : "Save"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Button,
                    {
                      size: "sm",
                      variant: "ghost",
                      onClick: () => {
                        setShowStripeForm(false);
                        setStripeKey("");
                      },
                      children: "Cancel"
                    }
                  )
                ] })
              ] })
            ]
          }
        )
      ] })
    ] })
  ] });
}
export {
  AdminPage
};
