import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { Textarea } from "@/components/ui/textarea";
import { useActor } from "@caffeineai/core-infrastructure";
import {
  AlertCircle,
  Brain,
  CheckCircle2,
  Clock,
  Hash,
  History,
  Lock,
  Sparkles,
  Tag,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { createActor } from "../backend";
import { useAuth } from "../hooks/useAuth";
import { useMyUsageHistory } from "../hooks/useBackend";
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
            Free
          </Badge>
        </motion.div>
      ))}
    </div>
  );
}

export function ApiToolPage() {
  const { isAuthenticated, isLoading: authLoading, login } = useAuth();
  const { actor } = useActor(createActor);
  const [selectedTool, setSelectedTool] = useState<AiToolType>(
    AiToolType.summarize,
  );
  const [inputText, setInputText] = useState("");
  const [result, setResult] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isRunning, setIsRunning] = useState(false);

  const wordCount = inputText.trim().split(/\s+/).filter(Boolean).length;

  async function handleAnalyze() {
    if (!inputText.trim() || !actor) return;
    setErrorMsg(null);
    setResult(null);
    setIsRunning(true);

    try {
      const freeSessionId = `free-${Date.now()}`;
      const origin = window.location.href;
      let analysisResult: string;
      if (selectedTool === AiToolType.summarize) {
        analysisResult = await actor.summarizeText(
          inputText,
          freeSessionId,
          origin,
          origin,
        );
      } else {
        analysisResult = await actor.extractKeywords(
          inputText,
          freeSessionId,
          origin,
          origin,
        );
      }
      setResult(analysisResult);
    } catch (err) {
      setErrorMsg(
        err instanceof Error ? err.message : "Analysis failed. Please retry.",
      );
    } finally {
      setIsRunning(false);
    }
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
              className="border-accent/40 text-accent font-mono text-xs"
            >
              Free Preview
            </Badge>
          </div>
          <h1 className="font-display text-3xl font-bold text-foreground">
            AI Analysis Tools
          </h1>
          <p className="text-muted-foreground text-base leading-relaxed">
            AI-powered text analysis tools on the Internet Computer. Analyze
            freely during preview — no payment required.
          </p>
        </motion.div>

        {/* Free preview banner */}
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.05 }}
          className="flex items-center gap-3 rounded-xl border border-accent/30 bg-accent/5 px-5 py-3.5"
          data-ocid="api-free-banner"
        >
          <div className="h-7 w-7 rounded-full bg-accent/15 flex items-center justify-center shrink-0">
            <Zap className="h-4 w-4 text-accent" />
          </div>
          <div>
            <p className="text-sm font-semibold text-foreground">
              Free Preview — Unlimited usage until payment system launches
            </p>
            <p className="text-xs text-muted-foreground mt-0.5">
              All API tools are free to use. Usage-based pricing will activate
              once the payment gateway is configured.
            </p>
          </div>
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
                onChange={(t) => {
                  setSelectedTool(t);
                  setResult(null);
                  setErrorMsg(null);
                }}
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
                    Sign in with Internet Identity to use this tool for free
                  </p>
                  <Button
                    onClick={login}
                    variant="outline"
                    className="border-primary/40 text-primary hover:bg-primary/10 transition-smooth"
                    data-ocid="sign-in-btn"
                  >
                    Sign In — It's Free
                  </Button>
                </div>
              ) : (
                <div className="space-y-3">
                  <Button
                    onClick={handleAnalyze}
                    disabled={!inputText.trim() || isRunning || !actor}
                    className="w-full font-display font-semibold gap-2 glow-primary transition-smooth"
                    data-ocid="analyze-btn"
                  >
                    <Sparkles className="w-4 h-4" />
                    {isRunning ? "Analyzing…" : "Analyze — Free"}
                  </Button>
                  <p className="text-xs text-muted-foreground text-center">
                    Powered by the Internet Computer. Results appear instantly.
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
