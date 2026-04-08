const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/index-YWWltUvz.js","assets/index-B7XSbfWB.js","assets/index-ZE_w1kRX.css"])))=>i.map(i=>d[i]);
import { c as createLucideIcon, u as useAuth, j as jsxRuntimeExports, U as User, B as Button, b as LogIn, S as Skeleton, Z as Zap, L as Link, _ as __vitePreload } from "./index-B7XSbfWB.js";
import { m as motion, B as Badge } from "./proxy-whuL9X2s.js";
import { u as useMySubscription, c as useMyPurchases, f as useMyUsageHistory, b as useProducts, S as SubscriptionStatus, A as AiToolType } from "./useBackend-Da8Nj6aB.js";
import { C as CircleCheckBig } from "./circle-check-big-BYMu0m20.js";
import { C as CircleX } from "./circle-x-CzSmQxZ5.js";
import { S as ShoppingBag } from "./shopping-bag-D16sr5bT.js";
import { C as CodeXml } from "./code-xml-BD6rVkIJ.js";
import { D as Download } from "./download-DSlFDNAK.js";
import { C as Clock } from "./clock-r4iMNlRO.js";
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
      d: "M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z",
      key: "1vdc57"
    }
  ],
  ["path", { d: "M5 21h14", key: "11awu3" }]
];
const Crown = createLucideIcon("crown", __iconNode);
function formatDate(ns) {
  try {
    return new Date(Number(ns / BigInt(1e6))).toLocaleDateString(
      "en-US",
      { month: "short", day: "numeric", year: "numeric" }
    );
  } catch {
    return "Recently";
  }
}
function toolLabel(t) {
  return t === AiToolType.summarize ? "Text Summarizer" : "Keyword Extractor";
}
function AccountPage() {
  const { isAuthenticated, login, logout, principalText } = useAuth();
  const { data: subscription, isLoading: subLoading } = useMySubscription();
  const { data: purchases, isLoading: purchasesLoading } = useMyPurchases();
  const { data: usageHistory, isLoading: usageLoading } = useMyUsageHistory();
  const { data: products } = useProducts();
  const productMap = new Map((products ?? []).map((p) => [p.id.toString(), p]));
  if (!isAuthenticated) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 py-24 text-center", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-16 w-16 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center mx-auto mb-6 glow-primary", children: /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "h-7 w-7 text-primary" }) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-2xl font-bold mb-3", children: "My Account" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground mb-6 max-w-sm mx-auto", children: "Login to view your account details, purchases, and API usage history." }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs(
        Button,
        {
          onClick: login,
          className: "gap-2 bg-primary hover:bg-primary/90",
          "data-ocid": "account-login",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(LogIn, { className: "h-4 w-4" }),
            "Login with Internet Identity"
          ]
        }
      )
    ] });
  }
  const isSubscribed = (subscription == null ? void 0 : subscription.status) === SubscriptionStatus.active;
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
            /* @__PURE__ */ jsxRuntimeExports.jsx(User, { className: "h-3 w-3 mr-1.5" }),
            "My Account"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-4xl font-bold mb-2 tracking-tight", children: "Account Overview" }),
          principalText && /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground font-mono text-xs break-all max-w-lg opacity-60", children: principalText })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-3 gap-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-5", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, x: -16 },
            animate: { opacity: 1, x: 0 },
            transition: { delay: 0.1 },
            className: "rounded-xl border border-border bg-card p-5",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display text-sm font-semibold mb-4 flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Crown, { className: "h-4 w-4 text-primary" }),
                "Subscription Status"
              ] }),
              subLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-20" }) : isSubscribed ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2.5", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-accent", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "h-4 w-4" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-sm", children: "Active Plan" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg bg-accent/5 border border-accent/15 p-3 space-y-1", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-xs", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "AI calls / month" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono font-semibold text-foreground", children: (subscription == null ? void 0 : subscription.monthlyAiCallCount.toString()) ?? "0" })
                  ] }),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex justify-between text-xs", children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Member since" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-mono text-foreground", children: subscription ? formatDate(subscription.periodStart) : "—" })
                  ] })
                ] })
              ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-muted-foreground", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { className: "h-4 w-4" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm", children: "No active subscription" })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-lg bg-accent/5 border border-accent/15 px-3 py-2.5 flex items-center gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "h-3.5 w-3.5 text-accent shrink-0" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: "All AI tools are free to use — no subscription needed right now." })
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/tools", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    size: "sm",
                    variant: "outline",
                    className: "w-full gap-2 border-primary/30 text-primary hover:bg-primary/10",
                    "data-ocid": "account-try-tools",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "h-3.5 w-3.5" }),
                      "Try AI Tools Free"
                    ]
                  }
                ) })
              ] })
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, x: -16 },
            animate: { opacity: 1, x: 0 },
            transition: { delay: 0.18 },
            className: "rounded-xl border border-border bg-card p-5",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-sm font-semibold mb-4", children: "Quick Actions" }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/tools", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    variant: "outline",
                    size: "sm",
                    className: "w-full justify-start gap-2",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Crown, { className: "h-3.5 w-3.5 text-primary" }),
                      "AI Writing Tools"
                    ]
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/store", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    variant: "outline",
                    size: "sm",
                    className: "w-full justify-start gap-2",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingBag, { className: "h-3.5 w-3.5 text-primary" }),
                      "Digital Store"
                    ]
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/api-tool", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    variant: "outline",
                    size: "sm",
                    className: "w-full justify-start gap-2",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(CodeXml, { className: "h-3.5 w-3.5 text-primary" }),
                      "API Tools"
                    ]
                  }
                ) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  Button,
                  {
                    variant: "ghost",
                    size: "sm",
                    className: "w-full justify-start gap-2 text-muted-foreground hover:text-foreground",
                    onClick: logout,
                    "data-ocid": "account-logout",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(CircleX, { className: "h-3.5 w-3.5" }),
                      "Logout"
                    ]
                  }
                )
              ] })
            ]
          }
        )
      ] }),
      /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "lg:col-span-2 space-y-6", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: 16 },
            animate: { opacity: 1, y: 0 },
            transition: { delay: 0.15 },
            className: "rounded-xl border border-border bg-card overflow-hidden",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-6 py-4 border-b border-border flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingBag, { className: "h-4 w-4 text-primary" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-base font-semibold", children: "My Purchases" }),
                purchases && purchases.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsx(Badge, { className: "ml-auto bg-primary/10 border-primary/20 text-primary text-xs", children: purchases.length })
              ] }),
              purchasesLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-6 space-y-3", children: [1, 2].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-14" }, i)) }) : !purchases || purchases.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "p-14 text-center text-muted-foreground",
                  "data-ocid": "account-purchases-empty",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingBag, { className: "h-10 w-10 mx-auto mb-3 opacity-20" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium mb-1", children: "No purchases yet" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs mb-4", children: "Browse the Digital Store — purchases activate once payments launch." }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/store", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      Button,
                      {
                        variant: "outline",
                        size: "sm",
                        className: "gap-2",
                        "data-ocid": "account-shop-cta",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(ShoppingBag, { className: "h-3.5 w-3.5" }),
                          "Browse Store"
                        ]
                      }
                    ) })
                  ]
                }
              ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "divide-y divide-border",
                  "data-ocid": "account-purchases-list",
                  children: purchases.map((purchase) => {
                    const product = productMap.get(purchase.productId.toString());
                    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "div",
                      {
                        className: "px-6 py-4 flex items-center justify-between gap-4",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium truncate", children: (product == null ? void 0 : product.title) ?? `Product #${purchase.productId.toString()}` }),
                            /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground", children: [
                              "Purchased ",
                              formatDate(purchase.purchasedAt)
                            ] })
                          ] }),
                          /* @__PURE__ */ jsxRuntimeExports.jsxs(
                            Button,
                            {
                              size: "sm",
                              variant: "outline",
                              className: "shrink-0 gap-1.5 text-xs border-accent/30 text-accent hover:bg-accent/10 hover:border-accent/50",
                              "data-ocid": "account-download-btn",
                              onClick: () => {
                                var _a, _b;
                                const fileUrl = (_b = (_a = product == null ? void 0 : product.fileKey) == null ? void 0 : _a.getDirectURL) == null ? void 0 : _b.call(_a);
                                if (fileUrl && fileUrl !== "#") {
                                  window.open(
                                    fileUrl,
                                    "_blank",
                                    "noopener,noreferrer"
                                  );
                                } else {
                                  __vitePreload(async () => {
                                    const { toast } = await import("./index-YWWltUvz.js");
                                    return { toast };
                                  }, true ? __vite__mapDeps([0,1,2]) : void 0).then(
                                    ({ toast }) => toast.info(
                                      "Download link is being prepared. Please try again shortly."
                                    )
                                  );
                                }
                              },
                              children: [
                                /* @__PURE__ */ jsxRuntimeExports.jsx(Download, { className: "h-3.5 w-3.5" }),
                                "Download"
                              ]
                            }
                          )
                        ]
                      },
                      purchase.productId.toString()
                    );
                  })
                }
              )
            ]
          }
        ),
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: 16 },
            animate: { opacity: 1, y: 0 },
            transition: { delay: 0.22 },
            className: "rounded-xl border border-border bg-card overflow-hidden",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "px-6 py-4 border-b border-border flex items-center gap-2", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "h-4 w-4 text-primary" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-base font-semibold", children: "API Usage History" }),
                usageHistory && usageHistory.length > 0 && /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { className: "ml-auto bg-accent/10 border-accent/20 text-accent text-xs", children: [
                  usageHistory.length,
                  " calls"
                ] })
              ] }),
              usageLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-6 space-y-3", children: [1, 2].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-14" }, i)) }) : !usageHistory || usageHistory.length === 0 ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "div",
                {
                  className: "p-14 text-center text-muted-foreground",
                  "data-ocid": "account-usage-empty",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(CodeXml, { className: "h-10 w-10 mx-auto mb-3 opacity-20" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium mb-1", children: "No API usage yet" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs mb-4", children: "Use the AI analysis tools — they're free during preview." }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Link, { to: "/api-tool", children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      Button,
                      {
                        variant: "outline",
                        size: "sm",
                        className: "gap-2",
                        "data-ocid": "account-api-cta",
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(CodeXml, { className: "h-3.5 w-3.5" }),
                          "Try API Tools Free"
                        ]
                      }
                    ) })
                  ]
                }
              ) : /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: "divide-y divide-border",
                  "data-ocid": "account-usage-list",
                  children: usageHistory.map((record) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    "div",
                    {
                      className: "px-6 py-4 flex items-center justify-between gap-4",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium truncate", children: toolLabel(record.toolType) }),
                          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground", children: formatDate(record.usedAt) })
                        ] }),
                        /* @__PURE__ */ jsxRuntimeExports.jsx(
                          Badge,
                          {
                            variant: "outline",
                            className: "text-xs border-accent/30 text-accent shrink-0",
                            children: "Free"
                          }
                        )
                      ]
                    },
                    record.stripeSessionId
                  ))
                }
              )
            ]
          }
        )
      ] })
    ] })
  ] });
}
export {
  AccountPage
};
