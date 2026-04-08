import { c as createLucideIcon, u as useAuth, r as reactExports, j as jsxRuntimeExports, Z as Zap, b as LogIn, B as Button, S as Skeleton } from "./index-BHf3qayU.js";
import { m as motion, B as Badge } from "./proxy-DfpnuRNy.js";
import { toast as ue } from "./index-BHLC3XIS.js";
import { u as useMySubscription, a as useEnhanceText, b as useCreateSubscriptionCheckout, c as useActivateSubscription, S as SubscriptionStatus } from "./useBackend-Bf3NWPxs.js";
import { C as Crown } from "./crown-CEZIyv0y.js";
import { C as CircleCheckBig } from "./circle-check-big-K8qi8vSD.js";
import { A as ArrowRight } from "./arrow-right-DU8OvJDh.js";
import { S as Sparkles } from "./sparkles-DlM-oOL6.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  ["path", { d: "M15 12H3", key: "6jk70r" }],
  ["path", { d: "M17 18H3", key: "1amg6g" }],
  ["path", { d: "M21 6H3", key: "1jwq7v" }]
];
const AlignLeft = createLucideIcon("align-left", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "m14 10 7-7", key: "oa77jy" }],
  ["path", { d: "M20 10h-6V4", key: "mjg0md" }],
  ["path", { d: "m3 21 7-7", key: "tjx5ai" }],
  ["path", { d: "M4 14h6v6", key: "rmj7iw" }]
];
const Minimize2 = createLucideIcon("minimize-2", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "m6 16 6-12 6 12", key: "1b4byz" }],
  ["path", { d: "M8 12h8", key: "1wcyev" }],
  ["path", { d: "m16 20 2 2 4-4", key: "13tcca" }]
];
const SpellCheck = createLucideIcon("spell-check", __iconNode$1);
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
      d: "m21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72",
      key: "ul74o6"
    }
  ],
  ["path", { d: "m14 7 3 3", key: "1r5n42" }],
  ["path", { d: "M5 6v4", key: "ilb8ba" }],
  ["path", { d: "M19 14v4", key: "blhpug" }],
  ["path", { d: "M10 2v2", key: "7u0qdc" }],
  ["path", { d: "M7 8H3", key: "zfb6yr" }],
  ["path", { d: "M21 16h-4", key: "1cnmox" }],
  ["path", { d: "M11 3H9", key: "1obp7u" }]
];
const WandSparkles = createLucideIcon("wand-sparkles", __iconNode);
const ENHANCE_MODES = [
  { value: "enhance", label: "Enhance", icon: Sparkles },
  { value: "expand", label: "Expand", icon: AlignLeft },
  { value: "summarize", label: "Summarize", icon: Minimize2 },
  { value: "grammar", label: "Fix Grammar", icon: SpellCheck }
];
const PLAN_FEATURES = [
  "Unlimited AI text enhancement",
  "4 enhancement modes",
  "Priority processing speed",
  "Export to Markdown & HTML",
  "Access to all AI writing models",
  "Monthly usage analytics"
];
function ToolsPage() {
  const { isAuthenticated, login } = useAuth();
  const [inputText, setInputText] = reactExports.useState("");
  const [outputText, setOutputText] = reactExports.useState("");
  const [mode, setMode] = reactExports.useState("enhance");
  const sessionId = new URLSearchParams(window.location.search).get(
    "session_id"
  );
  const { data: subscription, isLoading: subLoading } = useMySubscription();
  const enhance = useEnhanceText();
  const createCheckout = useCreateSubscriptionCheckout();
  const { mutate: activateSubscriptionMutate } = useActivateSubscription();
  const isSubscribed = (subscription == null ? void 0 : subscription.status) === SubscriptionStatus.active;
  const callCount = (subscription == null ? void 0 : subscription.monthlyAiCallCount) ? Number(subscription.monthlyAiCallCount) : 0;
  reactExports.useEffect(() => {
    if (!sessionId || !isAuthenticated) return;
    activateSubscriptionMutate(sessionId, {
      onSuccess: () => {
        ue.success("Subscription activated! Welcome to Pro.");
        window.history.replaceState({}, "", "/tools");
      },
      onError: () => {
        ue.error("Could not activate subscription. Please contact support.");
      }
    });
  }, [sessionId, isAuthenticated, activateSubscriptionMutate]);
  async function handleEnhance() {
    if (!inputText.trim()) return;
    try {
      const result = await enhance.mutateAsync(inputText);
      setOutputText(result);
      ue.success("Text enhanced successfully.");
    } catch {
      ue.error("Enhancement failed. Please try again.");
    }
  }
  async function handleSubscribe() {
    if (!isAuthenticated) {
      login();
      return;
    }
    try {
      const url = await createCheckout.mutateAsync({
        successUrl: `${window.location.origin}/tools?session_id={CHECKOUT_SESSION_ID}`,
        cancelUrl: `${window.location.origin}/tools`
      });
      window.location.href = url;
    } catch {
      ue.error("Could not start checkout. Please try again.");
    }
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 py-12", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 20 },
        animate: { opacity: 1, y: 0 },
        className: "mb-10",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs(Badge, { className: "mb-3 bg-primary/10 border-primary/30 text-primary", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "h-3 w-3 mr-1" }),
            " AI Writing Tools"
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-4xl font-bold mb-3", children: "AI Writing Assistant" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-lg max-w-xl", children: "Enhance, expand, summarize, or fix any text with AI. Subscribe for unlimited access at $9.99/month." })
        ]
      }
    ),
    !isAuthenticated && /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        initial: { opacity: 0, scale: 0.97 },
        animate: { opacity: 1, scale: 1 },
        className: "max-w-md mx-auto text-center py-20",
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-2xl border border-border bg-card p-10 flex flex-col items-center gap-5", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(LogIn, { className: "h-7 w-7 text-primary" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-2xl font-bold", children: "Sign In to Access" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: "Create a free account or sign in with Internet Identity to use the AI Writing Assistant." }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs(
            Button,
            {
              onClick: login,
              className: "gap-2 bg-primary hover:bg-primary/90 glow-primary w-full",
              "data-ocid": "tools-login",
              children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(LogIn, { className: "h-4 w-4" }),
                "Sign In to Access"
              ]
            }
          )
        ] })
      }
    ),
    isAuthenticated && /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "grid grid-cols-1 lg:grid-cols-3 gap-8", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "lg:col-span-2 space-y-4", children: subLoading ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "rounded-xl border border-border bg-card p-6 space-y-4", children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-6 w-48" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-32 w-full" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 w-full" })
      ] }) : !isSubscribed ? (
        /* Subscription offer card */
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: 16 },
            animate: { opacity: 1, y: 0 },
            className: "rounded-xl border border-primary/30 bg-card p-8 space-y-6",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Crown, { className: "h-5 w-5 text-primary" }) }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-xl font-semibold", children: "Unlock AI Writing Tools" }),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: "Activate your Pro subscription to get started" })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-end gap-1", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display text-5xl font-bold text-foreground", children: "$9.99" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground mb-1.5", children: "/month" })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "grid grid-cols-1 sm:grid-cols-2 gap-2.5", children: PLAN_FEATURES.map((f) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                "li",
                {
                  className: "flex items-center gap-2 text-sm text-muted-foreground",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "h-4 w-4 text-accent shrink-0" }),
                    f
                  ]
                },
                f
              )) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  onClick: handleSubscribe,
                  disabled: createCheckout.isPending,
                  className: "w-full gap-2 bg-primary hover:bg-primary/90 glow-primary text-base h-12",
                  "data-ocid": "tools-subscribe-offer",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Crown, { className: "h-4 w-4" }),
                    createCheckout.isPending ? "Redirecting to checkout..." : "Subscribe Now — $9.99/mo",
                    !createCheckout.isPending && /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "h-4 w-4 ml-auto" })
                  ]
                }
              )
            ]
          }
        )
      ) : (
        /* Active subscriber — tool interface */
        /* @__PURE__ */ jsxRuntimeExports.jsxs(
          motion.div,
          {
            initial: { opacity: 0, y: 16 },
            animate: { opacity: 1, y: 0 },
            className: "rounded-xl border border-border bg-card p-6 space-y-5",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsxs("h2", { className: "font-display text-lg font-semibold flex items-center gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(WandSparkles, { className: "h-5 w-5 text-primary" }),
                  "Text Enhancer"
                ] }),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Badge,
                    {
                      variant: "outline",
                      className: "border-accent/40 text-accent bg-accent/10 text-xs",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "h-3 w-3 mr-1" }),
                        "Active"
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-xs text-muted-foreground", children: [
                    callCount,
                    " calls this month"
                  ] })
                ] })
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("fieldset", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("legend", { className: "text-sm font-medium text-muted-foreground mb-2 block", children: "Enhancement Mode" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "div",
                  {
                    className: "grid grid-cols-2 sm:grid-cols-4 gap-2",
                    "data-ocid": "tools-mode-selector",
                    children: ENHANCE_MODES.map(({ value, label, icon: Icon }) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
                      "button",
                      {
                        type: "button",
                        onClick: () => setMode(value),
                        className: `flex items-center gap-2 px-3 py-2.5 rounded-lg border text-sm font-medium transition-smooth ${mode === value ? "border-primary/60 bg-primary/10 text-primary" : "border-border bg-background text-muted-foreground hover:border-border/80 hover:text-foreground"}`,
                        "data-ocid": `tools-mode-${value}`,
                        children: [
                          /* @__PURE__ */ jsxRuntimeExports.jsx(Icon, { className: "h-4 w-4 shrink-0" }),
                          label
                        ]
                      },
                      value
                    ))
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "label",
                  {
                    htmlFor: "tools-input-area",
                    className: "text-sm font-medium text-muted-foreground mb-1.5 block",
                    children: "Your Text"
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "textarea",
                  {
                    id: "tools-input-area",
                    value: inputText,
                    onChange: (e) => setInputText(e.target.value),
                    placeholder: "Paste or type your text here...",
                    rows: 7,
                    className: "w-full rounded-lg bg-background border border-input px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring resize-none",
                    "data-ocid": "tools-input"
                  }
                )
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(
                Button,
                {
                  onClick: handleEnhance,
                  disabled: enhance.isPending || !inputText.trim(),
                  className: "w-full gap-2 bg-primary hover:bg-primary/90 glow-primary h-11",
                  "data-ocid": "tools-enhance",
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "h-4 w-4" }),
                    enhance.isPending ? "Enhancing..." : "Enhance with AI"
                  ]
                }
              ),
              outputText && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                motion.div,
                {
                  initial: { opacity: 0, y: 8 },
                  animate: { opacity: 1, y: 0 },
                  children: [
                    /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-medium text-muted-foreground mb-1.5", children: "Enhanced Result" }),
                    /* @__PURE__ */ jsxRuntimeExports.jsx(
                      "section",
                      {
                        className: "w-full rounded-lg bg-accent/5 border border-accent/20 px-4 py-4 text-sm text-foreground whitespace-pre-wrap min-h-[120px]",
                        "data-ocid": "tools-output",
                        "aria-label": "Enhanced result",
                        children: outputText
                      }
                    )
                  ]
                }
              )
            ]
          }
        )
      ) }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("div", { children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
        motion.div,
        {
          initial: { opacity: 0, x: 20 },
          animate: { opacity: 1, x: 0 },
          transition: { delay: 0.15 },
          className: "rounded-xl border border-primary/20 bg-card p-6 sticky top-24",
          children: [
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Crown, { className: "h-5 w-5 text-primary" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-lg font-semibold", children: "Pro Subscription" })
            ] }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "mb-5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-display text-4xl font-bold text-foreground", children: "$9.99" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "/month" })
            ] }),
            subLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-10 w-full mb-4" }) : isSubscribed ? /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3 mb-4", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 text-accent text-sm font-medium p-3 rounded-lg bg-accent/10 border border-accent/20", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "h-4 w-4 shrink-0" }),
                "Active Subscription"
              ] }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center justify-between p-3 rounded-lg bg-muted/50 border border-border text-sm", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-muted-foreground", children: "Calls this month" }),
                /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "font-semibold text-foreground font-mono", children: callCount })
              ] })
            ] }) : /* @__PURE__ */ jsxRuntimeExports.jsxs(
              Button,
              {
                onClick: handleSubscribe,
                disabled: createCheckout.isPending,
                className: "w-full gap-2 mb-5 bg-primary hover:bg-primary/90 glow-primary",
                "data-ocid": "tools-subscribe-btn",
                children: [
                  createCheckout.isPending ? "Loading..." : "Subscribe Now",
                  /* @__PURE__ */ jsxRuntimeExports.jsx(ArrowRight, { className: "h-4 w-4" })
                ]
              }
            ),
            /* @__PURE__ */ jsxRuntimeExports.jsx("ul", { className: "space-y-2.5", children: PLAN_FEATURES.map((f) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
              "li",
              {
                className: "flex items-start gap-2 text-sm text-muted-foreground",
                children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheckBig, { className: "h-4 w-4 text-accent shrink-0 mt-0.5" }),
                  f
                ]
              },
              f
            )) })
          ]
        }
      ) })
    ] })
  ] });
}
export {
  ToolsPage
};
