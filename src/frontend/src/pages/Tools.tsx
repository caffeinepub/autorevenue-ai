import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
  AlignLeft,
  CheckCircle,
  LogIn,
  Minimize2,
  Sparkles,
  SpellCheck,
  Wand2,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";

import { toast } from "sonner";
import { useAuth } from "../hooks/useAuth";
import { useEnhanceText, useMySubscription } from "../hooks/useBackend";

type EnhanceMode = "enhance" | "expand" | "summarize" | "grammar";

const ENHANCE_MODES: {
  value: EnhanceMode;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { value: "enhance", label: "Enhance", icon: Sparkles },
  { value: "expand", label: "Expand", icon: AlignLeft },
  { value: "summarize", label: "Summarize", icon: Minimize2 },
  { value: "grammar", label: "Fix Grammar", icon: SpellCheck },
];

const TOOL_FEATURES = [
  "Unlimited AI text enhancement",
  "4 enhancement modes",
  "Priority processing speed",
  "Export to Markdown & HTML",
  "Access to all AI writing models",
  "Monthly usage analytics",
];

export function ToolsPage() {
  const { isAuthenticated, login } = useAuth();
  const [inputText, setInputText] = useState("");
  const [outputText, setOutputText] = useState("");
  const [mode, setMode] = useState<EnhanceMode>("enhance");

  const { data: subscription, isLoading: subLoading } = useMySubscription();
  const enhance = useEnhanceText();

  const callCount = subscription?.monthlyAiCallCount
    ? Number(subscription.monthlyAiCallCount)
    : 0;

  async function handleEnhance() {
    if (!inputText.trim()) return;
    try {
      const result = await enhance.mutateAsync(inputText);
      setOutputText(result);
      toast.success("Text enhanced successfully.");
    } catch {
      toast.error("Enhancement failed. Please try again.");
    }
  }

  return (
    <div className="container mx-auto px-4 py-12">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-10"
      >
        <Badge className="mb-3 bg-primary/10 border-primary/30 text-primary">
          <Zap className="h-3 w-3 mr-1" /> AI Writing Tools
        </Badge>
        <h1 className="font-display text-4xl font-bold mb-3">
          AI Writing Assistant
        </h1>
        <p className="text-muted-foreground text-lg max-w-xl">
          Enhance, expand, summarize, or fix any text with AI — completely free.
          All modes are accessible with no subscription required.
        </p>
      </motion.div>

      {/* Free access banner */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="mb-8 flex items-center gap-3 rounded-xl border border-accent/30 bg-accent/5 px-5 py-3.5"
        data-ocid="tools-free-banner"
      >
        <div className="h-7 w-7 rounded-full bg-accent/15 flex items-center justify-center shrink-0">
          <CheckCircle className="h-4 w-4 text-accent" />
        </div>
        <div>
          <p className="text-sm font-semibold text-foreground">
            Free to use — no subscription required
          </p>
          <p className="text-xs text-muted-foreground">
            All AI writing enhancement modes are freely available. Sign in with
            Internet Identity to get started.
          </p>
        </div>
      </motion.div>

      {/* Not logged in */}
      {!isAuthenticated && (
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md mx-auto text-center py-20"
        >
          <div className="rounded-2xl border border-border bg-card p-10 flex flex-col items-center gap-5">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
              <LogIn className="h-7 w-7 text-primary" />
            </div>
            <h2 className="font-display text-2xl font-bold">
              Sign In to Access
            </h2>
            <p className="text-muted-foreground text-sm">
              Create a free account or sign in with Internet Identity to use the
              AI Writing Assistant — no payment needed.
            </p>
            <Button
              onClick={login}
              className="gap-2 bg-primary hover:bg-primary/90 glow-primary w-full"
              data-ocid="tools-login"
            >
              <LogIn className="h-4 w-4" />
              Sign In — It's Free
            </Button>
          </div>
        </motion.div>
      )}

      {/* Logged in */}
      {isAuthenticated && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left — Tool UI */}
          <div className="lg:col-span-2 space-y-4">
            {subLoading ? (
              <div className="rounded-xl border border-border bg-card p-6 space-y-4">
                <Skeleton className="h-6 w-48" />
                <Skeleton className="h-32 w-full" />
                <Skeleton className="h-10 w-full" />
              </div>
            ) : (
              /* Tool interface — always shown for authenticated users */
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                className="rounded-xl border border-border bg-card p-6 space-y-5"
              >
                <div className="flex items-center justify-between">
                  <h2 className="font-display text-lg font-semibold flex items-center gap-2">
                    <Wand2 className="h-5 w-5 text-primary" />
                    Text Enhancer
                  </h2>
                  <div className="flex items-center gap-2">
                    <Badge
                      variant="outline"
                      className="border-accent/40 text-accent bg-accent/10 text-xs"
                    >
                      <CheckCircle className="h-3 w-3 mr-1" />
                      Free Access
                    </Badge>
                    {callCount > 0 && (
                      <span className="text-xs text-muted-foreground">
                        {callCount} calls this month
                      </span>
                    )}
                  </div>
                </div>

                {/* Mode selector */}
                <fieldset>
                  <legend className="text-sm font-medium text-muted-foreground mb-2 block">
                    Enhancement Mode
                  </legend>
                  <div
                    className="grid grid-cols-2 sm:grid-cols-4 gap-2"
                    data-ocid="tools-mode-selector"
                  >
                    {ENHANCE_MODES.map(({ value, label, icon: Icon }) => (
                      <button
                        key={value}
                        type="button"
                        onClick={() => setMode(value)}
                        className={`flex items-center gap-2 px-3 py-2.5 rounded-lg border text-sm font-medium transition-smooth ${
                          mode === value
                            ? "border-primary/60 bg-primary/10 text-primary"
                            : "border-border bg-background text-muted-foreground hover:border-border/80 hover:text-foreground"
                        }`}
                        data-ocid={`tools-mode-${value}`}
                      >
                        <Icon className="h-4 w-4 shrink-0" />
                        {label}
                      </button>
                    ))}
                  </div>
                </fieldset>

                {/* Input */}
                <div>
                  <label
                    htmlFor="tools-input-area"
                    className="text-sm font-medium text-muted-foreground mb-1.5 block"
                  >
                    Your Text
                  </label>
                  <textarea
                    id="tools-input-area"
                    value={inputText}
                    onChange={(e) => setInputText(e.target.value)}
                    placeholder="Paste or type your text here..."
                    rows={7}
                    className="w-full rounded-lg bg-background border border-input px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring resize-none"
                    data-ocid="tools-input"
                  />
                </div>

                <Button
                  onClick={handleEnhance}
                  disabled={enhance.isPending || !inputText.trim()}
                  className="w-full gap-2 bg-primary hover:bg-primary/90 glow-primary h-11"
                  data-ocid="tools-enhance"
                >
                  <Sparkles className="h-4 w-4" />
                  {enhance.isPending ? "Enhancing..." : "Enhance with AI"}
                </Button>

                {/* Output */}
                {outputText && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    <p className="text-sm font-medium text-muted-foreground mb-1.5">
                      Enhanced Result
                    </p>
                    <section
                      className="w-full rounded-lg bg-accent/5 border border-accent/20 px-4 py-4 text-sm text-foreground whitespace-pre-wrap min-h-[120px]"
                      data-ocid="tools-output"
                      aria-label="Enhanced result"
                    >
                      {outputText}
                    </section>
                  </motion.div>
                )}
              </motion.div>
            )}
          </div>

          {/* Right — Features info card */}
          <div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.15 }}
              className="rounded-xl border border-accent/20 bg-card p-6 sticky top-24"
            >
              <div className="flex items-center gap-2 mb-4">
                <Zap className="h-5 w-5 text-primary" />
                <h2 className="font-display text-lg font-semibold">
                  What's Included
                </h2>
              </div>

              <div className="mb-5 rounded-lg bg-accent/5 border border-accent/20 px-4 py-3 flex items-center gap-2">
                <CheckCircle className="h-4 w-4 text-accent shrink-0" />
                <span className="text-sm font-semibold text-accent">
                  Free — No payment required
                </span>
              </div>

              <ul className="space-y-2.5">
                {TOOL_FEATURES.map((f) => (
                  <li
                    key={f}
                    className="flex items-start gap-2 text-sm text-muted-foreground"
                  >
                    <CheckCircle className="h-4 w-4 text-accent shrink-0 mt-0.5" />
                    {f}
                  </li>
                ))}
              </ul>

              <p className="mt-5 text-xs text-muted-foreground border-t border-border pt-4">
                All features are free while the payment gateway is being set up.
                You'll be notified when paid plans launch.
              </p>
            </motion.div>
          </div>
        </div>
      )}
    </div>
  );
}
