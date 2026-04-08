import { c as createLucideIcon, j as jsxRuntimeExports, h as cn, u as useAuth, r as reactExports, k as useSearch, S as Skeleton, B as Button } from "./index-elnkiuH8.js";
import { m as motion, B as Badge } from "./proxy-DGw47Jh0.js";
import { C as Card, d as CardHeader, e as CardTitle, a as CardContent, L as Lock, c as CircleAlert } from "./card-DLUKxeSZ.js";
import { A as AiToolType, i as useCreateAiToolCheckout, j as useActor, g as useStripeSessionStatus, k as useMyUsageHistory, l as createActor } from "./useBackend-DH80Puvq.js";
import { S as Sparkles } from "./sparkles-Dy371BMP.js";
import { C as CreditCard } from "./credit-card-CrV5sjr_.js";
import { C as Clock } from "./clock-BQRNjicz.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$4 = [
  [
    "path",
    {
      d: "M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z",
      key: "l5xja"
    }
  ],
  [
    "path",
    {
      d: "M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z",
      key: "ep3f8r"
    }
  ],
  ["path", { d: "M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4", key: "1p4c4q" }],
  ["path", { d: "M17.599 6.5a3 3 0 0 0 .399-1.375", key: "tmeiqw" }],
  ["path", { d: "M6.003 5.125A3 3 0 0 0 6.401 6.5", key: "105sqy" }],
  ["path", { d: "M3.477 10.896a4 4 0 0 1 .585-.396", key: "ql3yin" }],
  ["path", { d: "M19.938 10.5a4 4 0 0 1 .585.396", key: "1qfode" }],
  ["path", { d: "M6 18a4 4 0 0 1-1.967-.516", key: "2e4loj" }],
  ["path", { d: "M19.967 17.484A4 4 0 0 1 18 18", key: "159ez6" }]
];
const Brain = createLucideIcon("brain", __iconNode$4);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  ["circle", { cx: "12", cy: "12", r: "10", key: "1mglay" }],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
];
const CircleCheck = createLucideIcon("circle-check", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["line", { x1: "4", x2: "20", y1: "9", y2: "9", key: "4lhtct" }],
  ["line", { x1: "4", x2: "20", y1: "15", y2: "15", key: "vyu0kd" }],
  ["line", { x1: "10", x2: "8", y1: "3", y2: "21", key: "1ggp8o" }],
  ["line", { x1: "16", x2: "14", y1: "3", y2: "21", key: "weycgp" }]
];
const Hash = createLucideIcon("hash", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }],
  ["path", { d: "M12 7v5l4 2", key: "1fdv2h" }]
];
const History = createLucideIcon("history", __iconNode$1);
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
      d: "M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z",
      key: "vktsd0"
    }
  ],
  ["circle", { cx: "7.5", cy: "7.5", r: ".5", fill: "currentColor", key: "kqv944" }]
];
const Tag = createLucideIcon("tag", __iconNode);
function Textarea({ className, ...props }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "textarea",
    {
      "data-slot": "textarea",
      className: cn(
        "border-input placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-ring/50 aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 aria-invalid:border-destructive dark:bg-input/30 flex field-sizing-content min-h-16 w-full rounded-md border bg-transparent px-3 py-2 text-base shadow-xs transition-[color,box-shadow] outline-none focus-visible:ring-[3px] disabled:cursor-not-allowed disabled:opacity-50 md:text-sm",
        className
      ),
      ...props
    }
  );
}
const TOOL_OPTIONS = [
  {
    id: AiToolType.summarize,
    label: "Summarize",
    description: "Condense long text into concise key points",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Brain, { className: "w-4 h-4" })
  },
  {
    id: AiToolType.extractKeywords,
    label: "Extract Keywords",
    description: "Pull SEO-ready keywords from any content",
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Hash, { className: "w-4 h-4" })
  }
];
function formatDate(nanoseconds) {
  const ms = Number(nanoseconds / BigInt(1e6));
  return new Date(ms).toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit"
  });
}
function formatCents(cents) {
  return `$${(Number(cents) / 100).toFixed(2)}`;
}
function ToolSelector({
  selected,
  onChange
}) {
  return /* @__PURE__ */ jsxRuntimeExports.jsx(
    "div",
    {
      className: "grid grid-cols-2 gap-3",
      role: "radiogroup",
      "aria-label": "Select AI tool",
      children: TOOL_OPTIONS.map((tool) => {
        const active = selected === tool.id;
        return /* @__PURE__ */ jsxRuntimeExports.jsxs(
          "button",
          {
            type: "button",
            "aria-pressed": active,
            "data-ocid": `tool-option-${tool.id}`,
            onClick: () => onChange(tool.id),
            className: [
              "flex flex-col gap-2 p-4 rounded-xl border text-left transition-smooth cursor-pointer",
              active ? "border-primary bg-primary/10 glow-primary" : "border-border bg-card hover:border-primary/50 hover:bg-primary/5"
            ].join(" "),
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "div",
                {
                  className: [
                    "p-2 rounded-lg w-fit",
                    active ? "bg-primary/20 text-primary" : "bg-muted text-muted-foreground"
                  ].join(" "),
                  children: tool.icon
                }
              ),
              /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  "p",
                  {
                    className: [
                      "font-display font-semibold text-sm",
                      active ? "text-primary" : "text-foreground"
                    ].join(" "),
                    children: tool.label
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: tool.description })
              ] })
            ]
          },
          tool.id
        );
      })
    }
  );
}
function ResultBox({ result }) {
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, y: 10 },
      animate: { opacity: 1, y: 0 },
      transition: { duration: 0.4 },
      className: "rounded-xl border border-primary/30 bg-primary/5 p-5",
      "data-ocid": "result-box",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2 mb-3", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CircleCheck, { className: "w-4 h-4 text-primary" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm font-display font-semibold text-primary", children: "Analysis Complete" })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-foreground text-sm leading-relaxed font-mono whitespace-pre-wrap break-words", children: result })
      ]
    }
  );
}
function UsageHistorySection() {
  const { data: history, isLoading } = useMyUsageHistory();
  if (isLoading) {
    return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", children: [1, 2, 3].map((i) => /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-16 rounded-xl" }, i)) });
  }
  if (!history || history.length === 0) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex flex-col items-center justify-center py-10 rounded-xl border border-dashed border-border bg-muted/20 text-center gap-3",
        "data-ocid": "usage-history-empty",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(History, { className: "w-8 h-8 text-muted-foreground" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm", children: "No analyses yet. Run your first tool above." })
        ]
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "space-y-3", "data-ocid": "usage-history-list", children: history.map((record, idx) => /* @__PURE__ */ jsxRuntimeExports.jsxs(
    motion.div,
    {
      initial: { opacity: 0, x: -8 },
      animate: { opacity: 1, x: 0 },
      transition: { delay: idx * 0.05 },
      className: "flex items-center justify-between px-4 py-3 rounded-xl border border-border bg-card hover:border-primary/30 transition-smooth",
      "data-ocid": `usage-row-${idx}`,
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-3 min-w-0", children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-2 rounded-lg bg-primary/10 text-primary shrink-0", children: record.toolType === AiToolType.summarize ? /* @__PURE__ */ jsxRuntimeExports.jsx(Brain, { className: "w-4 h-4" }) : /* @__PURE__ */ jsxRuntimeExports.jsx(Tag, { className: "w-4 h-4" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "min-w-0", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground truncate", children: record.toolType === AiToolType.summarize ? "Text Summarize" : "Keyword Extract" }),
            /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-1.5 text-xs text-muted-foreground mt-0.5", children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx(Clock, { className: "w-3 h-3 shrink-0" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "truncate", children: formatDate(record.usedAt) })
            ] })
          ] })
        ] }),
        /* @__PURE__ */ jsxRuntimeExports.jsx(
          Badge,
          {
            variant: "secondary",
            className: "shrink-0 font-mono text-xs ml-3",
            children: formatCents(record.priceInCents)
          }
        )
      ]
    },
    `${record.stripeSessionId}-${idx}`
  )) });
}
function PostPaymentHandler({
  sessionId,
  toolParam,
  inputText,
  onResult,
  onError
}) {
  const { actor } = useActor(createActor);
  const { data: sessionStatus } = useStripeSessionStatus(sessionId);
  const calledRef = reactExports.useRef(false);
  const stableOnResult = reactExports.useCallback(onResult, []);
  const stableOnError = reactExports.useCallback(onError, []);
  reactExports.useEffect(() => {
    if (calledRef.current || !actor || !sessionStatus) return;
    if (sessionStatus.__kind__ !== "completed") return;
    calledRef.current = true;
    const toolType = toolParam === AiToolType.extractKeywords ? AiToolType.extractKeywords : AiToolType.summarize;
    const currentUrl = window.location.href;
    const runTool = async () => {
      try {
        let result;
        if (toolType === AiToolType.summarize) {
          result = await actor.summarizeText(
            inputText,
            sessionId,
            currentUrl,
            currentUrl
          );
        } else {
          result = await actor.extractKeywords(
            inputText,
            sessionId,
            currentUrl,
            currentUrl
          );
        }
        stableOnResult(result);
      } catch (err) {
        stableOnError(
          err instanceof Error ? err.message : "Tool execution failed"
        );
      }
    };
    runTool();
  }, [
    actor,
    sessionStatus,
    toolParam,
    inputText,
    sessionId,
    stableOnResult,
    stableOnError
  ]);
  if (!sessionStatus) {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex items-center gap-3 p-4 rounded-xl border border-primary/20 bg-primary/5",
        "data-ocid": "payment-processing",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "w-5 h-5 text-primary pulse-soft" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-foreground", children: "Confirming payment…" })
        ]
      }
    );
  }
  if (sessionStatus.__kind__ === "failed") {
    return /* @__PURE__ */ jsxRuntimeExports.jsxs(
      "div",
      {
        className: "flex items-center gap-3 p-4 rounded-xl border border-destructive/30 bg-destructive/5",
        "data-ocid": "payment-failed",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "w-4 h-4 text-destructive" }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("span", { className: "text-sm text-destructive", children: [
            "Payment failed: ",
            sessionStatus.failed.error
          ] })
        ]
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsxs(
    "div",
    {
      className: "flex items-center gap-3 p-4 rounded-xl border border-primary/20 bg-primary/5",
      "data-ocid": "tool-running",
      children: [
        /* @__PURE__ */ jsxRuntimeExports.jsx(Brain, { className: "w-5 h-5 text-primary pulse-soft" }),
        /* @__PURE__ */ jsxRuntimeExports.jsx("span", { className: "text-sm text-foreground", children: "Running AI analysis…" })
      ]
    }
  );
}
function ApiToolPage() {
  const { isAuthenticated, isLoading: authLoading, login } = useAuth();
  const [selectedTool, setSelectedTool] = reactExports.useState(
    AiToolType.summarize
  );
  const [inputText, setInputText] = reactExports.useState("");
  const [result, setResult] = reactExports.useState(null);
  const [errorMsg, setErrorMsg] = reactExports.useState(null);
  const checkout = useCreateAiToolCheckout();
  const search = useSearch({ strict: false });
  const sessionId = search.session_id ?? null;
  const toolParam = search.tool ?? AiToolType.summarize;
  const storedText = sessionId ? sessionStorage.getItem("api_tool_input") ?? "" : "";
  const storedTool = sessionId ? sessionStorage.getItem("api_tool_type") ?? AiToolType.summarize : null;
  const isPostPayment = !!sessionId && !result;
  const wordCount = inputText.trim().split(/\s+/).filter(Boolean).length;
  function handleAnalyze() {
    if (!inputText.trim()) return;
    setErrorMsg(null);
    const successUrl = `${window.location.origin}/api-tool?tool=${selectedTool}&session_id={CHECKOUT_SESSION_ID}`;
    const cancelUrl = `${window.location.origin}/api-tool`;
    sessionStorage.setItem("api_tool_input", inputText);
    sessionStorage.setItem("api_tool_type", selectedTool);
    checkout.mutate(
      { toolType: selectedTool, successUrl, cancelUrl },
      {
        onSuccess: (url) => {
          window.location.href = url;
        },
        onError: (err) => {
          setErrorMsg(err.message);
        }
      }
    );
  }
  return /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "min-h-screen bg-background", children: /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "container mx-auto px-4 py-12 max-w-3xl space-y-10", children: [
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: -12 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.4 },
        className: "space-y-3",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "p-2.5 rounded-xl bg-primary/15 glow-primary", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "w-5 h-5 text-primary" }) }),
            /* @__PURE__ */ jsxRuntimeExports.jsx(
              Badge,
              {
                variant: "outline",
                className: "border-primary/40 text-primary font-mono text-xs",
                children: "$0.05 per call"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-3xl font-bold text-foreground", children: "AI Analysis Tools" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-base leading-relaxed", children: "Pay-per-use AI tools powered by the Internet Computer. No subscription required — pay only for what you use." })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        initial: { opacity: 0, y: 16 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.45, delay: 0.1 },
        children: /* @__PURE__ */ jsxRuntimeExports.jsxs(
          Card,
          {
            className: "border-border bg-card relative overflow-hidden",
            "data-ocid": "tool-card",
            children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(CardHeader, { className: "pb-4", children: /* @__PURE__ */ jsxRuntimeExports.jsx(CardTitle, { className: "font-display text-lg text-foreground", children: "Choose Your Tool" }) }),
              /* @__PURE__ */ jsxRuntimeExports.jsxs(CardContent, { className: "space-y-6", children: [
                /* @__PURE__ */ jsxRuntimeExports.jsx(
                  ToolSelector,
                  {
                    selected: selectedTool,
                    onChange: setSelectedTool
                  }
                ),
                /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-2", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    "label",
                    {
                      htmlFor: "input-text",
                      className: "text-sm font-medium text-foreground",
                      children: "Input Text"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx(
                    Textarea,
                    {
                      id: "input-text",
                      "data-ocid": "input-text",
                      placeholder: "Paste your content here — article, blog post, description, or any text you want to analyze…",
                      value: inputText,
                      onChange: (e) => setInputText(e.target.value),
                      rows: 6,
                      className: "resize-none bg-background border-input font-body text-sm focus-visible:ring-primary/50"
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsxs("p", { className: "text-xs text-muted-foreground text-right", children: [
                    wordCount,
                    " ",
                    wordCount === 1 ? "word" : "words"
                  ] })
                ] }),
                authLoading ? /* @__PURE__ */ jsxRuntimeExports.jsx(Skeleton, { className: "h-11 w-full rounded-lg" }) : !isAuthenticated ? /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: "flex flex-col items-center gap-3 py-6 rounded-xl border border-dashed border-primary/30 bg-primary/5",
                    "data-ocid": "auth-gate",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(Lock, { className: "w-6 h-6 text-primary" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground text-center", children: "Sign in with Internet Identity to use this tool" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Button,
                        {
                          onClick: login,
                          variant: "outline",
                          className: "border-primary/40 text-primary hover:bg-primary/10 transition-smooth",
                          "data-ocid": "sign-in-btn",
                          children: "Sign In to Continue"
                        }
                      )
                    ]
                  }
                ) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Button,
                    {
                      onClick: handleAnalyze,
                      disabled: !inputText.trim() || checkout.isPending,
                      className: "w-full font-display font-semibold gap-2 glow-primary transition-smooth",
                      "data-ocid": "analyze-btn",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(CreditCard, { className: "w-4 h-4" }),
                        checkout.isPending ? "Redirecting to Stripe…" : "Analyze (Pay $0.05)"
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground text-center", children: "Secure checkout via Stripe. You'll be redirected and returned here with results." })
                ] }),
                errorMsg && /* @__PURE__ */ jsxRuntimeExports.jsxs(
                  "div",
                  {
                    className: "flex items-start gap-2 p-3 rounded-lg border border-destructive/30 bg-destructive/5",
                    "data-ocid": "error-msg",
                    children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(CircleAlert, { className: "w-4 h-4 text-destructive mt-0.5 shrink-0" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-destructive", children: errorMsg })
                    ]
                  }
                )
              ] })
            ]
          }
        )
      }
    ),
    isPostPayment && /* @__PURE__ */ jsxRuntimeExports.jsx(
      motion.div,
      {
        initial: { opacity: 0, y: 10 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.3 },
        children: /* @__PURE__ */ jsxRuntimeExports.jsx(
          PostPaymentHandler,
          {
            sessionId,
            toolParam: storedTool ?? toolParam,
            inputText: storedText,
            onResult: (r) => {
              setResult(r);
              sessionStorage.removeItem("api_tool_input");
              sessionStorage.removeItem("api_tool_type");
            },
            onError: (e) => {
              setErrorMsg(e);
              sessionStorage.removeItem("api_tool_input");
              sessionStorage.removeItem("api_tool_type");
            }
          }
        )
      }
    ),
    result && /* @__PURE__ */ jsxRuntimeExports.jsx(ResultBox, { result }),
    isAuthenticated && /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 16 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.45, delay: 0.2 },
        className: "space-y-4",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "flex items-center gap-2", children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx(History, { className: "w-4 h-4 text-muted-foreground" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("h2", { className: "font-display text-lg font-semibold text-foreground", children: "Usage History" })
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx(UsageHistorySection, {})
        ]
      }
    )
  ] }) });
}
export {
  ApiToolPage
};
