import { c as createLucideIcon, u as useAuth, l as useActor, r as reactExports, A as AiToolType, j as jsxRuntimeExports, Z as Zap, S as Skeleton, B as Button, m as useMyUsageHistory, n as Brain, o as createActor } from "./index-BzqSv_hO.js";
import { B as Badge } from "./badge-Bdz5YH7p.js";
import { C as Card, c as CardHeader, d as CardTitle, a as CardContent } from "./card-3lRa7qHJ.js";
import { T as Textarea, C as CircleCheck } from "./textarea-DR_106ag.js";
import { m as motion } from "./proxy-CnwDeOnd.js";
import { S as Sparkles } from "./sparkles-qtGK9rZ0.js";
import { C as CircleAlert } from "./circle-alert-CCNcgxQ-.js";
import { C as Clock } from "./clock-Dqdb3a94.js";
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$3 = [
  ["line", { x1: "4", x2: "20", y1: "9", y2: "9", key: "4lhtct" }],
  ["line", { x1: "4", x2: "20", y1: "15", y2: "15", key: "vyu0kd" }],
  ["line", { x1: "10", x2: "8", y1: "3", y2: "21", key: "1ggp8o" }],
  ["line", { x1: "16", x2: "14", y1: "3", y2: "21", key: "weycgp" }]
];
const Hash = createLucideIcon("hash", __iconNode$3);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$2 = [
  ["path", { d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8", key: "1357e3" }],
  ["path", { d: "M3 3v5h5", key: "1xhq8a" }],
  ["path", { d: "M12 7v5l4 2", key: "1fdv2h" }]
];
const History = createLucideIcon("history", __iconNode$2);
/**
 * @license lucide-react v0.511.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __iconNode$1 = [
  ["rect", { width: "18", height: "11", x: "3", y: "11", rx: "2", ry: "2", key: "1w4ew1" }],
  ["path", { d: "M7 11V7a5 5 0 0 1 10 0v4", key: "fwvmzm" }]
];
const Lock = createLucideIcon("lock", __iconNode$1);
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
            children: "Free"
          }
        )
      ]
    },
    `${record.stripeSessionId}-${idx}`
  )) });
}
function ApiToolPage() {
  const { isAuthenticated, isLoading: authLoading, login } = useAuth();
  const { actor } = useActor(createActor);
  const [selectedTool, setSelectedTool] = reactExports.useState(
    AiToolType.summarize
  );
  const [inputText, setInputText] = reactExports.useState("");
  const [result, setResult] = reactExports.useState(null);
  const [errorMsg, setErrorMsg] = reactExports.useState(null);
  const [isRunning, setIsRunning] = reactExports.useState(false);
  const wordCount = inputText.trim().split(/\s+/).filter(Boolean).length;
  async function handleAnalyze() {
    if (!inputText.trim() || !actor) return;
    setErrorMsg(null);
    setResult(null);
    setIsRunning(true);
    try {
      const freeSessionId = `free-${Date.now()}`;
      const origin = window.location.href;
      let analysisResult;
      if (selectedTool === AiToolType.summarize) {
        analysisResult = await actor.summarizeText(
          inputText,
          freeSessionId,
          origin,
          origin
        );
      } else {
        analysisResult = await actor.extractKeywords(
          inputText,
          freeSessionId,
          origin,
          origin
        );
      }
      setResult(analysisResult);
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : "Analysis failed. Please retry."
      );
    } finally {
      setIsRunning(false);
    }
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
                className: "border-accent/40 text-accent font-mono text-xs",
                children: "Free Preview"
              }
            )
          ] }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("h1", { className: "font-display text-3xl font-bold text-foreground", children: "AI Analysis Tools" }),
          /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-base leading-relaxed", children: "AI-powered text analysis tools on the Internet Computer. Analyze freely during preview — no payment required." })
        ]
      }
    ),
    /* @__PURE__ */ jsxRuntimeExports.jsxs(
      motion.div,
      {
        initial: { opacity: 0, y: 8 },
        animate: { opacity: 1, y: 0 },
        transition: { delay: 0.05 },
        className: "flex items-center gap-3 rounded-xl border border-accent/30 bg-accent/5 px-5 py-3.5",
        "data-ocid": "api-free-banner",
        children: [
          /* @__PURE__ */ jsxRuntimeExports.jsx("div", { className: "h-7 w-7 rounded-full bg-accent/15 flex items-center justify-center shrink-0", children: /* @__PURE__ */ jsxRuntimeExports.jsx(Zap, { className: "h-4 w-4 text-accent" }) }),
          /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm font-semibold text-foreground", children: "Free Preview — Unlimited usage until payment system launches" }),
            /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground mt-0.5", children: "All API tools are free to use. Usage-based pricing will activate once the payment gateway is configured." })
          ] })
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
                    onChange: (t) => {
                      setSelectedTool(t);
                      setResult(null);
                      setErrorMsg(null);
                    }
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
                      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-sm text-muted-foreground text-center", children: "Sign in with Internet Identity to use this tool for free" }),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Button,
                        {
                          onClick: login,
                          variant: "outline",
                          className: "border-primary/40 text-primary hover:bg-primary/10 transition-smooth",
                          "data-ocid": "sign-in-btn",
                          children: "Sign In — It's Free"
                        }
                      )
                    ]
                  }
                ) : /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { className: "space-y-3", children: [
                  /* @__PURE__ */ jsxRuntimeExports.jsxs(
                    Button,
                    {
                      onClick: handleAnalyze,
                      disabled: !inputText.trim() || isRunning || !actor,
                      className: "w-full font-display font-semibold gap-2 glow-primary transition-smooth",
                      "data-ocid": "analyze-btn",
                      children: [
                        /* @__PURE__ */ jsxRuntimeExports.jsx(Sparkles, { className: "w-4 h-4" }),
                        isRunning ? "Analyzing…" : "Analyze — Free"
                      ]
                    }
                  ),
                  /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-xs text-muted-foreground text-center", children: "Powered by the Internet Computer. Results appear instantly." })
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
