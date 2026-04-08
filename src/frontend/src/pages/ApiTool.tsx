import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import { useActor } from "@caffeineai/core-infrastructure";
import { useSearch } from "@tanstack/react-router";
import {
  AlertCircle,
  Brain,
  CheckCircle2,
  Clock,
  CreditCard,
  Hash,
  History,
  Lock,
  Sparkles,
  Tag,
} from "lucide-react";
import { motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { createActor } from "../backend";
import { useAuth } from "../hooks/useAuth";
import {
  useCreateAiToolCheckout,
  useMyUsageHistory,
  useStripeSessionStatus,
} from "../hooks/useBackend";
import { AiToolType } from "../types";

const TOOL_OPTIONS = [
  {
    id: AiToolType.summarize,
    label: "Summarize",
    description: "Condense long text into concise key points",
    icon: <Brain className="w-4 h-4" />,
  },
  {
    id: AiToolType.extractKeywords,
    label: "Extract Keywords",
    description: "Pull SEO-ready keywords from any content",
    icon: <Hash className="w-4 h-4" />,
  },
];

function formatDate(nanoseconds: bigint): string {
  const ms = Number(nanoseconds / BigInt(1_000_000));
  return new Date(ms).toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function formatCents(cents: bigint): string {
  return `$${(Number(cents) / 100).toFixed(2)}`;
}

function ToolSelector({
  selected,
  onChange,
}: {
  selected: AiToolType;
  onChange: (t: AiToolType) => void;
}) {
  return (
    <div
      className="grid grid-cols-2 gap-3"
      role="radiogroup"
      aria-label="Select AI tool"
    >
      {TOOL_OPTIONS.map((tool) => {
        const active = selected === tool.id;
        return (
          <button
            type="button"
            key={tool.id}
            aria-pressed={active}
            data-ocid={`tool-option-${tool.id}`}
            onClick={() => onChange(tool.id)}
            className={[
              "flex flex-col gap-2 p-4 rounded-xl border text-left transition-smooth cursor-pointer",
              active
                ? "border-primary bg-primary/10 glow-primary"
                : "border-border bg-card hover:border-primary/50 hover:bg-primary/5",
            ].join(" ")}
          >
            <div
              className={[
                "p-2 rounded-lg w-fit",
                active
                  ? "bg-primary/20 text-primary"
                  : "bg-muted text-muted-foreground",
              ].join(" ")}
            >
              {tool.icon}
            </div>
            <div>
              <p
                className={[
                  "font-display font-semibold text-sm",
                  active ? "text-primary" : "text-foreground",
                ].join(" ")}
              >
                {tool.label}
              </p>
              <p className="text-xs text-muted-foreground mt-0.5">
                {tool.description}
              </p>
            </div>
          </button>
        );
      })}
    </div>
  );
}

function ResultBox({ result }: { result: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="rounded-xl border border-primary/30 bg-primary/5 p-5"
      data-ocid="result-box"
    >
      <div className="flex items-center gap-2 mb-3">
        <CheckCircle2 className="w-4 h-4 text-primary" />
        <span className="text-sm font-display font-semibold text-primary">
          Analysis Complete
        </span>
      </div>
      <p className="text-foreground text-sm leading-relaxed font-mono whitespace-pre-wrap break-words">
        {result}
      </p>
    </motion.div>
  );
}

function UsageHistorySection() {
  const { data: history, isLoading } = useMyUsageHistory();

  if (isLoading) {
    return (
      <div className="space-y-3">
        {[1, 2, 3].map((i) => (
          <Skeleton key={i} className="h-16 rounded-xl" />
        ))}
      </div>
    );
  }

  if (!history || history.length === 0) {
    return (
      <div
        className="flex flex-col items-center justify-center py-10 rounded-xl border border-dashed border-border bg-muted/20 text-center gap-3"
        data-ocid="usage-history-empty"
      >
        <History className="w-8 h-8 text-muted-foreground" />
        <p className="text-muted-foreground text-sm">
          No analyses yet. Run your first tool above.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-3" data-ocid="usage-history-list">
      {history.map((record, idx) => (
        <motion.div
          key={`${record.stripeSessionId}-${idx}`}
          initial={{ opacity: 0, x: -8 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: idx * 0.05 }}
          className="flex items-center justify-between px-4 py-3 rounded-xl border border-border bg-card hover:border-primary/30 transition-smooth"
          data-ocid={`usage-row-${idx}`}
        >
          <div className="flex items-center gap-3 min-w-0">
            <div className="p-2 rounded-lg bg-primary/10 text-primary shrink-0">
              {record.toolType === AiToolType.summarize ? (
                <Brain className="w-4 h-4" />
              ) : (
                <Tag className="w-4 h-4" />
              )}
            </div>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-foreground truncate">
                {record.toolType === AiToolType.summarize
                  ? "Text Summarize"
                  : "Keyword Extract"}
              </p>
              <div className="flex items-center gap-1.5 text-xs text-muted-foreground mt-0.5">
                <Clock className="w-3 h-3 shrink-0" />
                <span className="truncate">{formatDate(record.usedAt)}</span>
              </div>
            </div>
          </div>
          <Badge
            variant="secondary"
            className="shrink-0 font-mono text-xs ml-3"
          >
            {formatCents(record.priceInCents)}
          </Badge>
        </motion.div>
      ))}
    </div>
  );
}

function PostPaymentHandler({
  sessionId,
  toolParam,
  inputText,
  onResult,
  onError,
}: {
  sessionId: string;
  toolParam: string;
  inputText: string;
  onResult: (r: string) => void;
  onError: (e: string) => void;
}) {
  const { actor } = useActor(createActor);
  const { data: sessionStatus } = useStripeSessionStatus(sessionId);
  const calledRef = useRef(false);

  const stableOnResult = useCallback(onResult, []);
  const stableOnError = useCallback(onError, []);

  useEffect(() => {
    if (calledRef.current || !actor || !sessionStatus) return;
    if (sessionStatus.__kind__ !== "completed") return;

    calledRef.current = true;

    const toolType =
      toolParam === AiToolType.extractKeywords
        ? AiToolType.extractKeywords
        : AiToolType.summarize;

    const currentUrl = window.location.href;

    const runTool = async () => {
      try {
        let result: string;
        if (toolType === AiToolType.summarize) {
          result = await actor.summarizeText(
            inputText,
            sessionId,
            currentUrl,
            currentUrl,
          );
        } else {
          result = await actor.extractKeywords(
            inputText,
            sessionId,
            currentUrl,
            currentUrl,
          );
        }
        stableOnResult(result);
      } catch (err) {
        stableOnError(
          err instanceof Error ? err.message : "Tool execution failed",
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
    stableOnError,
  ]);

  if (!sessionStatus) {
    return (
      <div
        className="flex items-center gap-3 p-4 rounded-xl border border-primary/20 bg-primary/5"
        data-ocid="payment-processing"
      >
        <Sparkles className="w-5 h-5 text-primary pulse-soft" />
        <span className="text-sm text-foreground">Confirming payment…</span>
      </div>
    );
  }

  if (sessionStatus.__kind__ === "failed") {
    return (
      <div
        className="flex items-center gap-3 p-4 rounded-xl border border-destructive/30 bg-destructive/5"
        data-ocid="payment-failed"
      >
        <AlertCircle className="w-4 h-4 text-destructive" />
        <span className="text-sm text-destructive">
          Payment failed: {sessionStatus.failed.error}
        </span>
      </div>
    );
  }

  return (
    <div
      className="flex items-center gap-3 p-4 rounded-xl border border-primary/20 bg-primary/5"
      data-ocid="tool-running"
    >
      <Brain className="w-5 h-5 text-primary pulse-soft" />
      <span className="text-sm text-foreground">Running AI analysis…</span>
    </div>
  );
}

export function ApiToolPage() {
  const { isAuthenticated, isLoading: authLoading, login } = useAuth();
  const [selectedTool, setSelectedTool] = useState<AiToolType>(
    AiToolType.summarize,
  );
  const [inputText, setInputText] = useState("");
  const [result, setResult] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const checkout = useCreateAiToolCheckout();

  const search = useSearch({ strict: false }) as Record<
    string,
    string | undefined
  >;
  const sessionId = search.session_id ?? null;
  const toolParam = search.tool ?? AiToolType.summarize;

  const storedText = sessionId
    ? (sessionStorage.getItem("api_tool_input") ?? "")
    : "";
  const storedTool = sessionId
    ? (sessionStorage.getItem("api_tool_type") ?? AiToolType.summarize)
    : null;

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
        },
      },
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto px-4 py-12 max-w-3xl space-y-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="space-y-3"
        >
          <div className="flex items-center gap-2">
            <div className="p-2.5 rounded-xl bg-primary/15 glow-primary">
              <Sparkles className="w-5 h-5 text-primary" />
            </div>
            <Badge
              variant="outline"
              className="border-primary/40 text-primary font-mono text-xs"
            >
              $0.05 per call
            </Badge>
          </div>
          <h1 className="font-display text-3xl font-bold text-foreground">
            AI Analysis Tools
          </h1>
          <p className="text-muted-foreground text-base leading-relaxed">
            Pay-per-use AI tools powered by the Internet Computer. No
            subscription required — pay only for what you use.
          </p>
        </motion.div>

        {/* Main Tool Card */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.1 }}
        >
          <Card
            className="border-border bg-card relative overflow-hidden"
            data-ocid="tool-card"
          >
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent" />

            <CardHeader className="pb-4">
              <CardTitle className="font-display text-lg text-foreground">
                Choose Your Tool
              </CardTitle>
            </CardHeader>

            <CardContent className="space-y-6">
              <ToolSelector
                selected={selectedTool}
                onChange={setSelectedTool}
              />

              <div className="space-y-2">
                <label
                  htmlFor="input-text"
                  className="text-sm font-medium text-foreground"
                >
                  Input Text
                </label>
                <Textarea
                  id="input-text"
                  data-ocid="input-text"
                  placeholder="Paste your content here — article, blog post, description, or any text you want to analyze…"
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  rows={6}
                  className="resize-none bg-background border-input font-body text-sm focus-visible:ring-primary/50"
                />
                <p className="text-xs text-muted-foreground text-right">
                  {wordCount} {wordCount === 1 ? "word" : "words"}
                </p>
              </div>

              {authLoading ? (
                <Skeleton className="h-11 w-full rounded-lg" />
              ) : !isAuthenticated ? (
                <div
                  className="flex flex-col items-center gap-3 py-6 rounded-xl border border-dashed border-primary/30 bg-primary/5"
                  data-ocid="auth-gate"
                >
                  <Lock className="w-6 h-6 text-primary" />
                  <p className="text-sm text-muted-foreground text-center">
                    Sign in with Internet Identity to use this tool
                  </p>
                  <Button
                    onClick={login}
                    variant="outline"
                    className="border-primary/40 text-primary hover:bg-primary/10 transition-smooth"
                    data-ocid="sign-in-btn"
                  >
                    Sign In to Continue
                  </Button>
                </div>
              ) : (
                <div className="space-y-3">
                  <Button
                    onClick={handleAnalyze}
                    disabled={!inputText.trim() || checkout.isPending}
                    className="w-full font-display font-semibold gap-2 glow-primary transition-smooth"
                    data-ocid="analyze-btn"
                  >
                    <CreditCard className="w-4 h-4" />
                    {checkout.isPending
                      ? "Redirecting to Stripe…"
                      : "Analyze (Pay $0.05)"}
                  </Button>
                  <p className="text-xs text-muted-foreground text-center">
                    Secure checkout via Stripe. You'll be redirected and
                    returned here with results.
                  </p>
                </div>
              )}

              {errorMsg && (
                <div
                  className="flex items-start gap-2 p-3 rounded-lg border border-destructive/30 bg-destructive/5"
                  data-ocid="error-msg"
                >
                  <AlertCircle className="w-4 h-4 text-destructive mt-0.5 shrink-0" />
                  <p className="text-sm text-destructive">{errorMsg}</p>
                </div>
              )}
            </CardContent>
          </Card>
        </motion.div>

        {/* Post-payment status / tool execution */}
        {isPostPayment && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            <PostPaymentHandler
              sessionId={sessionId}
              toolParam={storedTool ?? toolParam}
              inputText={storedText}
              onResult={(r) => {
                setResult(r);
                sessionStorage.removeItem("api_tool_input");
                sessionStorage.removeItem("api_tool_type");
              }}
              onError={(e) => {
                setErrorMsg(e);
                sessionStorage.removeItem("api_tool_input");
                sessionStorage.removeItem("api_tool_type");
              }}
            />
          </motion.div>
        )}

        {/* Result Display */}
        {result && <ResultBox result={result} />}

        {/* Usage History */}
        {isAuthenticated && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.2 }}
            className="space-y-4"
          >
            <div className="flex items-center gap-2">
              <History className="w-4 h-4 text-muted-foreground" />
              <h2 className="font-display text-lg font-semibold text-foreground">
                Usage History
              </h2>
            </div>
            <UsageHistorySection />
          </motion.div>
        )}
      </div>
    </div>
  );
}
