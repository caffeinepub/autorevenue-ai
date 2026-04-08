import { c as createLucideIcon, j as jsxRuntimeExports, u as useAuth, r as reactExports, B as Button, b as LogIn, S as Skeleton, Z as Zap, E as ExternalLink } from "./index-B7XSbfWB.js";
import { m as motion, B as Badge } from "./proxy-whuL9X2s.js";
import { toast as ue } from "./index-YWWltUvz.js";
import { i as useIsCallerAdmin, j as useRevenueStats, k as useRecentTransactions, l as useAdminGenerateBlogPost, T as TransactionCategory } from "./useBackend-Da8Nj6aB.js";
import { S as Shield, T as TrendingUp } from "./trending-up-kLY4ERJ6.js";
import { C as CircleX } from "./circle-x-CzSmQxZ5.js";
import { S as ShoppingCart } from "./shopping-cart-Btq9LluW.js";
import { C as CircleCheckBig } from "./circle-check-big-BYMu0m20.js";
import { B as BookOpen } from "./book-open-BsEL04Ax.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$4 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3", key: "1u773s" }],
  ["path", { d: "M12 17h.01", key: "p32p05" }]
];
const CircleHelp = createLucideIcon("circle-help", __iconNode$4);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  ["rect", { width: "20", height: "14", x: "2", y: "5", rx: "2", key: "ynyp8z" }],
  ["line", { x1: "2", x2: "22", y1: "10", y2: "10", key: "1b3vmo" }]
];
const CreditCard = createLucideIcon("credit-card", __iconNode$3);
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
      d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",
      key: "wmoenq"
    }
  ],
  ["path", { d: "M12 9v4", key: "juzpu7" }],
  ["path", { d: "M12 17h.01", key: "p32p05" }]
];
const TriangleAlert = createLucideIcon("triangle-alert", __iconNode$1);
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
const STRIPE_STEPS = [
  {
    step: 1,
    title: "Visit stripe.com and click 'Start now'",
    detail: "Use the global Stripe site (not Stripe India which is invite-only)"
  },
  {
    step: 2,
    title: "Create account with your business email",
    detail: "Use a professional email address — this becomes your Stripe login"
  },
  {
    step: 3,
    title: "Select India as your country",
    detail: "Choose India during account setup for INR payouts"
  },
  {
    step: 4,
    title: "Complete identity verification with PAN card and Aadhaar",
    detail: "Individual KYC — no business registration documents needed"
  },
  {
    step: 5,
    title: "Add your bank account (IFSC code required for INR payouts)",
    detail: "Your bank IFSC and account number for automatic settlement"
  },
  {
    step: 6,
    title: "Request invite access — Stripe is invite-only in India currently",
    detail: "Fill out the invite request form; approval typically takes 3–10 business days"
  },
  {
    step: 7,
    title: "Once approved, add your Stripe publishable and secret keys",
    detail: "Keys go in the Admin settings panel to enable payment collection"
  }
];
const STRIPE_FAQ = [
  {
    q: "Why Stripe?",
    a: "Stripe is the only supported payment processor on this platform. It supports Indian bank accounts (PAN + Aadhaar verification) for automatic payouts in INR."
  },
  {
    q: "Do I need business documents?",
    a: "No. Individual verification with PAN and Aadhaar is sufficient for Indian Stripe accounts. No company registration needed."
  },
  {
    q: "How long does approval take?",
    a: "Stripe India invite requests typically take 3–10 business days. You'll receive an email once approved."
  },
  {
    q: "What happens to revenue until then?",
    a: "All revenue streams are fully built and ready. The moment Stripe keys are added, payment collection activates automatically across all four streams."
  }
];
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
  const generatePost = useAdminGenerateBlogPost();
  const [blogTopic, setBlogTopic] = reactExports.useState("");
  const [faqOpenIndex, setFaqOpenIndex] = reactExports.useState(null);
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
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 py-12 space-y-10", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 20 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.4 },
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
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 8 },
        animate: { opacity: 1, y: 0 },
        transition: { delay: 0.05 },
        className: "flex items-center gap-4 rounded-xl border border-amber-500/40 bg-amber-500/8 px-5 py-4",
        "data-ocid": "admin-payment-banner",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-9 w-9 rounded-lg bg-amber-500/15 border border-amber-500/30 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(TriangleAlert, { className: "h-5 w-5 text-amber-500" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex-1 min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground text-sm", children: "Payment collection is currently paused. Complete Stripe setup below to enable real payments." }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: "All revenue streams are built and ready. Once Stripe keys are added, payments activate automatically." })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 shrink-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-2 w-2 rounded-full bg-amber-500 pulse-soft" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-medium text-amber-500 whitespace-nowrap", children: "Pending Stripe" })
          ] })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "grid grid-cols-2 md:grid-cols-4 gap-4 mb-2", children: statsLoading ? [1, 2, 3, 4].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-28 rounded-xl" }, i)) : revenueCards.map((card, i) => /* @__PURE__ */ jsxRuntimeExports.jsx(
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
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground text-right", children: "(Pending Payment Gateway — Ready to launch)" })
    ] }),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 16 },
        animate: { opacity: 1, y: 0 },
        transition: { delay: 0.15 },
        className: "rounded-2xl border border-amber-500/25 bg-card overflow-hidden",
        "data-ocid": "admin-payment-setup",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-6 py-5 border-b border-border flex items-center justify-between gap-4 flex-wrap", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-10 w-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CreditCard, { className: "h-5 w-5 text-amber-500" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-lg font-semibold", children: "Payment Setup — Get Stripe Invite" }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 mt-0.5", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "h-1.5 w-1.5 rounded-full bg-amber-500" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs text-amber-500 font-medium", children: "Payment Gateway: Pending Stripe verification" })
                ] })
              ] })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "a",
              {
                href: "https://stripe.com",
                target: "_blank",
                rel: "noopener noreferrer",
                "data-ocid": "admin-stripe-invite-btn",
                children: /* @__PURE__ */ jsxRuntimeExports.jsxs(Button, { className: "gap-2 bg-amber-500 hover:bg-amber-500/90 text-white font-semibold shrink-0", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ExternalLink, { className: "h-4 w-4" }),
                  "Request Stripe Invite"
                ] })
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "p-6 space-y-8", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-start gap-3 rounded-xl border border-border bg-muted/30 px-4 py-3.5 text-sm", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "h-4 w-4 text-accent shrink-0 mt-0.5" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground", children: "All revenue streams are ready and will automatically collect payments once your Stripe account is verified and keys are added. No additional development is needed." })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-base mb-4", children: "Step-by-Step: Getting Your Stripe Account (India)" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: STRIPE_STEPS.map(({ step, title, detail }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "flex items-start gap-4 rounded-xl border border-border bg-background px-4 py-3.5",
                  "data-ocid": `stripe-step-${step}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-7 w-7 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0 mt-0.5", children: /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-xs font-bold text-primary", children: step }) }),
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground", children: title }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: detail })
                    ] })
                  ]
                },
                step
              )) })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              "a",
              {
                href: "https://stripe.com",
                target: "_blank",
                rel: "noopener noreferrer",
                className: "block",
                children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-amber-500/30 bg-amber-500/5 px-5 py-4 flex items-center justify-between gap-4 hover:bg-amber-500/10 transition-smooth cursor-pointer", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-semibold text-foreground text-sm", children: "Start your Stripe invite request" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: "Opens stripe.com in a new tab — click 'Start now' to begin" })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Button,
                    {
                      className: "gap-2 bg-amber-500 hover:bg-amber-500/90 text-white shrink-0",
                      "data-ocid": "admin-stripe-cta-bottom",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(ExternalLink, { className: "h-4 w-4" }),
                        "Go to Stripe"
                      ]
                    }
                  )
                ] })
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-4", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(CircleHelp, { className: "h-4 w-4 text-muted-foreground" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h3", { className: "font-display font-semibold text-base", children: "FAQ" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-2", children: STRIPE_FAQ.map(({ q, a }, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "rounded-xl border border-border overflow-hidden",
                  "data-ocid": `faq-item-${idx}`,
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "button",
                      {
                        type: "button",
                        className: "w-full flex items-center justify-between gap-3 px-4 py-3.5 text-left hover:bg-muted/30 transition-smooth",
                        onClick: () => setFaqOpenIndex(faqOpenIndex === idx ? null : idx),
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-semibold text-foreground", children: q }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground text-lg leading-none shrink-0", children: faqOpenIndex === idx ? "−" : "+" })
                        ]
                      }
                    ),
                    faqOpenIndex === idx && /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "px-4 pb-4 pt-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground leading-relaxed", children: a }) })
                  ]
                },
                q
              )) })
            ] })
          ] })
        ]
      }
    ),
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
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "font-medium mb-1", children: "Ready to Launch" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs max-w-xs mx-auto", children: "Revenue will appear here once your Stripe account is connected and the first payment comes in." })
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
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-4", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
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
      ) })
    ] })
  ] });
}
export {
  AdminPage
};
