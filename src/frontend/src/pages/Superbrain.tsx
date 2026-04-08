import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Skeleton } from "@/components/ui/skeleton";
import { Slider } from "@/components/ui/slider";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import {
  Activity,
  AlertTriangle,
  Bot,
  Brain,
  Calendar,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Clock,
  Code2,
  Copy,
  ExternalLink,
  Globe,
  Heart,
  Loader2,
  Pause,
  Play,
  Plus,
  RefreshCw,
  Search,
  Shield,
  Sparkles,
  Trash2,
  TrendingUp,
  Zap,
  ZapOff,
} from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { useIsCallerAdmin } from "../hooks/useBackend";
import type {
  AgentRun,
  AgentType,
  AiProvider,
  CodeLanguage,
  SearchResult,
  WorkflowStepDef,
} from "../hooks/useBackend";
import {
  useCodeAssist,
  useCreateAutopilotTask,
  useCreateWorkflow,
  useDeleteAutopilotTask,
  useDeleteWorkflow,
  useExecuteWorkflow,
  useGetAiProvider,
  useGetAiToolHealth,
  useGetProcessingLog,
  useListAgentRuns,
  useListAutopilotTasks,
  useListWorkflows,
  usePingAiHealth,
  useRunAgent,
  useSetAiProvider,
  useSetAutopilotTaskEnabled,
  useSuperbrainSearch,
  useWebIntelligenceSearch,
} from "../hooks/useBackend";

// ---- Agent Definitions ----
const AGENTS: {
  type: AgentType;
  label: string;
  desc: string;
  icon: React.ReactNode;
}[] = [
  {
    type: "blogWriter",
    label: "Blog Writer",
    desc: "Generates SEO-optimized blog posts from topic prompts",
    icon: <TrendingUp className="h-5 w-5" />,
  },
  {
    type: "productGenerator",
    label: "Product Generator",
    desc: "Creates digital product listings with descriptions",
    icon: <Zap className="h-5 w-5" />,
  },
  {
    type: "summarizer",
    label: "Summarizer",
    desc: "Condenses long content into concise key points",
    icon: <Activity className="h-5 w-5" />,
  },
  {
    type: "codeAnalyzer",
    label: "Code Analyzer",
    desc: "Reviews and optimizes code for performance & quality",
    icon: <Code2 className="h-5 w-5" />,
  },
  {
    type: "translator",
    label: "Translator",
    desc: "Translates content into multiple languages instantly",
    icon: <Globe className="h-5 w-5" />,
  },
  {
    type: "sentimentAnalyzer",
    label: "Sentiment Analyzer",
    desc: "Analyzes tone and emotional signals in text",
    icon: <Heart className="h-5 w-5" />,
  },
  {
    type: "contentOptimizer",
    label: "Content Optimizer",
    desc: "Improves existing content for engagement and SEO",
    icon: <RefreshCw className="h-5 w-5" />,
  },
  {
    type: "webSearchAgent",
    label: "Web Search Agent",
    desc: "Searches the web and synthesizes AI-powered summaries",
    icon: <Search className="h-5 w-5" />,
  },
];

// ---- Utility ----
function formatInterval(secs: number): string {
  if (secs >= 604800) return `${Math.round(secs / 604800)}w`;
  if (secs >= 86400) return `${Math.round(secs / 86400)}d`;
  if (secs >= 3600) return `${Math.round(secs / 3600)}h`;
  return `${Math.round(secs / 60)}m`;
}

function intervalLabel(secs: number): string {
  if (secs === 86400) return "Daily (86400s)";
  if (secs === 3600) return "Hourly (3600s)";
  if (secs === 604800) return "Weekly (604800s)";
  return `Every ${formatInterval(secs)}`;
}

function fmtTime(ts: number | null): string {
  if (!ts) return "—";
  return new Date(ts).toLocaleString();
}

function StatusBadge({ status }: { status: string }) {
  const map: Record<string, string> = {
    idle: "bg-muted text-muted-foreground",
    running: "bg-primary/20 text-primary border-primary/40",
    completed: "bg-accent/20 text-accent border-accent/40",
    failed: "bg-destructive/20 text-destructive border-destructive/40",
    active: "bg-accent/20 text-accent border-accent/40",
    paused: "bg-yellow-500/20 text-yellow-400 border-yellow-500/40",
    success: "bg-accent/20 text-accent border-accent/40",
    operational: "bg-accent/20 text-accent border-accent/40",
    degraded: "bg-yellow-500/20 text-yellow-400 border-yellow-500/40",
    offline: "bg-destructive/20 text-destructive border-destructive/40",
    pending: "bg-muted text-muted-foreground",
  };
  return (
    <Badge
      variant="outline"
      className={cn(
        "text-xs capitalize font-mono",
        map[status] ?? "bg-muted text-muted-foreground",
      )}
    >
      {status}
    </Badge>
  );
}

// ---- Provider metadata ----
const PROVIDERS: {
  id: AiProvider;
  name: string;
  model: string;
  modelId: string;
  desc: string;
  accentClass: string;
  dotClass: string;
  badgeClass: string;
}[] = [
  {
    id: "openai",
    name: "OpenAI",
    model: "GPT-4o Mini",
    modelId: "gpt-4o-mini",
    desc: "Fast & reliable general AI",
    accentClass: "border-primary/50 bg-primary/10",
    dotClass: "bg-primary",
    badgeClass: "bg-primary/20 text-primary border-primary/40",
  },
  {
    id: "claude",
    name: "Claude",
    model: "Claude Haiku",
    modelId: "claude-haiku-3-5",
    desc: "Anthropic's advanced reasoning AI",
    accentClass: "border-amber-500/50 bg-amber-500/10",
    dotClass: "bg-amber-400",
    badgeClass: "bg-amber-500/20 text-amber-400 border-amber-500/40",
  },
];

// ---- Small inline chip showing active provider ----
function ProviderChip() {
  const { data: provider } = useGetAiProvider();
  const p = PROVIDERS.find((x) => x.id === provider) ?? PROVIDERS[0];
  return (
    <Badge
      variant="outline"
      className={cn("text-xs gap-1.5 font-mono", p.badgeClass)}
      data-ocid="provider-chip"
    >
      <span className={cn("h-1.5 w-1.5 rounded-full", p.dotClass)} />
      {p.name} · {p.model}
    </Badge>
  );
}

// ---- AI Provider Panel (shown above tabs) ----
function AiProviderPanel() {
  const { data: provider, isLoading } = useGetAiProvider();
  const setProvider = useSetAiProvider();

  const handleSwitch = (id: AiProvider) => {
    if (id === provider || setProvider.isPending) return;
    setProvider.mutate(id);
  };

  return (
    <Card
      className="border-border/60 bg-card/60 mb-6"
      data-ocid="ai-provider-panel"
    >
      <CardContent className="pt-4 pb-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <div className="flex-shrink-0">
            <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider">
              Active AI Provider
            </p>
            {isLoading ? (
              <div className="mt-1 h-4 w-28 bg-muted rounded animate-pulse" />
            ) : (
              <div className="flex items-center gap-1.5 mt-0.5">
                <span
                  className={cn(
                    "h-2 w-2 rounded-full animate-pulse",
                    PROVIDERS.find((p) => p.id === provider)?.dotClass ??
                      "bg-accent",
                  )}
                />
                <span className="text-sm font-semibold text-foreground">
                  {PROVIDERS.find((p) => p.id === provider)?.name ?? "OpenAI"} —
                  Online
                </span>
              </div>
            )}
          </div>

          <div className="flex gap-3 flex-wrap sm:ml-auto">
            {PROVIDERS.map((p) => {
              const isActive = provider === p.id;
              const isPending = setProvider.isPending && provider !== p.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => handleSwitch(p.id)}
                  disabled={setProvider.isPending}
                  className={cn(
                    "relative flex items-center gap-3 px-4 py-3 rounded-xl border transition-smooth text-left min-w-[200px]",
                    isActive
                      ? `${p.accentClass} shadow-md`
                      : "border-border/50 bg-muted/20 hover:border-border opacity-70 hover:opacity-100",
                  )}
                  data-ocid={`provider-card-${p.id}`}
                >
                  {isPending && (
                    <div className="absolute inset-0 flex items-center justify-center rounded-xl bg-background/60">
                      <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />
                    </div>
                  )}
                  <div
                    className={cn(
                      "h-8 w-8 rounded-lg flex items-center justify-center flex-shrink-0 text-sm font-bold font-mono",
                      isActive ? "bg-background/50" : "bg-muted/40",
                    )}
                  >
                    {p.id === "openai" ? (
                      <Brain className="h-4 w-4 text-primary" />
                    ) : (
                      <Sparkles className="h-4 w-4 text-amber-400" />
                    )}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-semibold text-foreground">
                        {p.name}
                      </span>
                      {isActive && (
                        <Badge
                          variant="outline"
                          className={cn(
                            "text-[10px] px-1.5 py-0",
                            p.badgeClass,
                          )}
                        >
                          Active
                        </Badge>
                      )}
                    </div>
                    <div className="text-xs font-mono text-muted-foreground">
                      {p.modelId}
                    </div>
                    <div className="text-xs text-muted-foreground mt-0.5">
                      {p.desc}
                    </div>
                  </div>
                  {isActive && (
                    <CheckCircle2
                      className={cn(
                        "h-4 w-4 flex-shrink-0",
                        p.id === "claude" ? "text-amber-400" : "text-primary",
                      )}
                    />
                  )}
                </button>
              );
            })}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

// ---- Unauthorized Guard ----
function UnauthorizedView() {
  return (
    <div
      className="flex flex-col items-center justify-center min-h-[60vh] gap-4 text-center"
      data-ocid="superbrain-unauthorized"
    >
      <div className="h-20 w-20 rounded-full bg-destructive/10 border border-destructive/30 flex items-center justify-center">
        <Shield className="h-10 w-10 text-destructive" />
      </div>
      <h2 className="text-2xl font-display font-bold text-foreground">
        Admin Only — Unauthorized
      </h2>
      <p className="text-muted-foreground max-w-md">
        The AI Superbrain Control Center is restricted to admin accounts.
        Contact your platform administrator to request access.
      </p>
    </div>
  );
}

// ============================================================
// Tab 1: Superbrain Search
// ============================================================
function SearchTab() {
  const [q, setQ] = useState("");
  const [kind, setKind] = useState("all");
  const [minConfidence, setMinConfidence] = useState(0);
  const search = useSuperbrainSearch();
  const generateBlog = useRunAgent();

  const handleSearch = () => {
    if (!q.trim()) return;
    search.mutate({ q, kind, minConfidence });
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast.success("Copied to clipboard");
  };

  const kindFilters = ["all", "blog", "product", "subscription", "log"];
  const kindColors: Record<string, string> = {
    blog: "bg-primary/20 text-primary border-primary/30",
    product: "bg-accent/20 text-accent border-accent/30",
    subscription: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
    log: "bg-muted text-muted-foreground border-border",
  };

  return (
    <div className="space-y-6">
      {/* Search bar */}
      <Card
        className="border-primary/20 bg-card/80 shadow-neural-glow"
        data-ocid="superbrain-search-card"
      >
        <CardContent className="pt-6 space-y-4">
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Brain className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-primary" />
              <Input
                className="pl-10 h-12 text-base font-body bg-background border-primary/30 focus:border-primary/60"
                placeholder="Ask Superbrain anything — search blog, products, subscriptions, logs..."
                value={q}
                onChange={(e) => setQ(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSearch()}
                data-ocid="superbrain-search-input"
              />
            </div>
            <Button
              className="h-12 px-6 bg-primary/90 hover:bg-primary glow-primary"
              onClick={handleSearch}
              disabled={search.isPending}
              data-ocid="superbrain-search-submit"
            >
              {search.isPending ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Search className="h-4 w-4" />
              )}
              <span className="ml-2">Search</span>
            </Button>
          </div>

          {/* Filters */}
          <div className="flex flex-wrap gap-3 items-center">
            <div className="flex gap-1 flex-wrap">
              {kindFilters.map((k) => (
                <button
                  key={k}
                  type="button"
                  onClick={() => setKind(k)}
                  className={cn(
                    "px-3 py-1 rounded-full text-xs font-medium border transition-smooth capitalize",
                    kind === k
                      ? "bg-primary/20 text-primary border-primary/40"
                      : "bg-muted/40 text-muted-foreground border-border hover:border-primary/30",
                  )}
                  data-ocid={`filter-kind-${k}`}
                >
                  {k}
                </button>
              ))}
            </div>
            <div className="flex items-center gap-2 ml-auto">
              <span className="text-xs text-muted-foreground whitespace-nowrap">
                Min confidence: {Math.round(minConfidence * 100)}%
              </span>
              <div className="w-32">
                <Slider
                  min={0}
                  max={1}
                  step={0.05}
                  value={[minConfidence]}
                  onValueChange={([v]) => setMinConfidence(v)}
                  className="cursor-pointer"
                  data-ocid="confidence-slider"
                />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Loading skeleton */}
      {search.isPending && (
        <div className="space-y-3" data-ocid="search-loading">
          <Skeleton className="h-24 w-full" />
          {[1, 2, 3].map((i) => (
            <Skeleton key={i} className="h-32 w-full" />
          ))}
        </div>
      )}

      {/* Results */}
      {search.data && (
        <div className="space-y-4" data-ocid="search-results">
          {/* AI Overview */}
          <Card className="border-primary/20 bg-primary/5">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm flex items-center gap-2 text-primary">
                <Brain className="h-4 w-4" /> AI Neural Overview
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-foreground/90 leading-relaxed">
                {search.data.aiOverview}
              </p>
              <p className="text-xs text-muted-foreground mt-2">
                {search.data.totalFound} results found
              </p>
            </CardContent>
          </Card>

          {search.data.results.map((result: SearchResult) => (
            <Card
              key={result.id}
              className="border-border/60 hover:border-primary/30 transition-smooth"
              data-ocid={`search-result-${result.id}`}
            >
              <CardContent className="pt-4 space-y-3">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap mb-1">
                      <Badge
                        variant="outline"
                        className={cn(
                          "text-xs capitalize",
                          kindColors[result.kind],
                        )}
                      >
                        {result.kind}
                      </Badge>
                      <h3 className="text-sm font-semibold text-foreground truncate">
                        {result.title}
                      </h3>
                    </div>
                    <p className="text-xs text-muted-foreground line-clamp-2">
                      {result.snippet}
                    </p>
                  </div>
                  <div className="flex-shrink-0 text-right">
                    <div className="text-xs text-muted-foreground mb-1">
                      Relevance
                    </div>
                    <div className="text-sm font-mono font-bold text-primary">
                      {Math.round(result.relevanceScore * 100)}%
                    </div>
                    <div className="w-16 h-1.5 bg-muted rounded-full mt-1 ml-auto">
                      <div
                        className="h-full bg-primary rounded-full transition-smooth"
                        style={{ width: `${result.relevanceScore * 100}%` }}
                      />
                    </div>
                  </div>
                </div>
                <p className="text-xs text-foreground/80 italic border-l-2 border-primary/30 pl-3">
                  {result.aiSummary}
                </p>
                <div className="flex gap-2 flex-wrap">
                  <Button
                    size="sm"
                    variant="outline"
                    className="h-7 text-xs gap-1 border-primary/30 text-primary hover:bg-primary/10"
                    onClick={() => {
                      generateBlog.mutate({
                        agentType: "blogWriter",
                        prompt: result.title,
                      });
                      toast.success("Blog generation started");
                    }}
                    data-ocid={`result-gen-blog-${result.id}`}
                  >
                    <TrendingUp className="h-3 w-3" /> Generate Blog
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    className="h-7 text-xs gap-1 border-accent/30 text-accent hover:bg-accent/10"
                    onClick={() => {
                      generateBlog.mutate({
                        agentType: "productGenerator",
                        prompt: result.title,
                      });
                      toast.success("Product generation started");
                    }}
                    data-ocid={`result-create-product-${result.id}`}
                  >
                    <Zap className="h-3 w-3" /> Create Product
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    className="h-7 text-xs gap-1 text-muted-foreground hover:text-foreground"
                    onClick={() => copyToClipboard(result.aiSummary)}
                    data-ocid={`result-copy-${result.id}`}
                  >
                    <Copy className="h-3 w-3" /> Copy
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

// ============================================================
// Tab 2: AI Agent Orchestration
// ============================================================
function AgentsTab() {
  const { data: runs, isLoading: runsLoading } = useListAgentRuns();
  const { data: workflows } = useListWorkflows();
  const runAgent = useRunAgent();
  const createWorkflow = useCreateWorkflow();
  const deleteWorkflow = useDeleteWorkflow();
  const executeWorkflow = useExecuteWorkflow();

  const [runPrompt, setRunPrompt] = useState("");
  const [runningAgent, setRunningAgent] = useState<AgentType | null>(null);
  const [wfName, setWfName] = useState("");
  const [wfDesc, setWfDesc] = useState("");
  const [wfSteps, setWfSteps] = useState<WorkflowStepDef[]>([
    { agentType: "webSearchAgent", promptTemplate: "", outputKey: "output1" },
  ]);

  const handleRunAgent = (agentType: AgentType) => {
    if (!runPrompt.trim()) {
      toast.error("Enter a prompt first");
      return;
    }
    setRunningAgent(agentType);
    runAgent.mutate(
      { agentType, prompt: runPrompt },
      {
        onSuccess: () => {
          toast.success(`${agentType} completed`);
          setRunningAgent(null);
        },
        onError: () => {
          toast.error("Agent run failed");
          setRunningAgent(null);
        },
      },
    );
  };

  const handleSaveWorkflow = () => {
    if (!wfName.trim()) {
      toast.error("Workflow name required");
      return;
    }
    createWorkflow.mutate(
      { name: wfName, description: wfDesc, steps: wfSteps },
      {
        onSuccess: () => {
          toast.success("Workflow saved");
          setWfName("");
          setWfDesc("");
        },
      },
    );
  };

  const agentStatusMap: Record<AgentType, AgentRun["status"]> = {
    blogWriter: "idle",
    productGenerator: "idle",
    summarizer: "idle",
    codeAnalyzer: "idle",
    translator: "idle",
    sentimentAnalyzer: "idle",
    contentOptimizer: "idle",
    webSearchAgent: "idle",
  };
  for (const r of runs ?? []) {
    if (agentStatusMap[r.agentType] !== "running")
      agentStatusMap[r.agentType] = r.status;
  }

  return (
    <div className="space-y-8">
      {/* Prompt input */}
      <Card className="border-primary/20 bg-card/80">
        <CardHeader className="pb-3">
          <CardTitle className="text-sm text-muted-foreground">
            Agent Prompt Template
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Textarea
            placeholder="Enter the prompt for the agent to execute..."
            value={runPrompt}
            onChange={(e) => setRunPrompt(e.target.value)}
            className="min-h-[80px] font-body text-sm bg-background border-border/60"
            data-ocid="agent-prompt-input"
          />
        </CardContent>
      </Card>

      {/* Agent Registry Grid */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
            Agent Registry
          </h3>
          <ProviderChip />
        </div>
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3"
          data-ocid="agent-registry"
        >
          {AGENTS.map((agent) => {
            const isRunning = runningAgent === agent.type && runAgent.isPending;
            const status = isRunning ? "running" : agentStatusMap[agent.type];
            return (
              <Card
                key={agent.type}
                className={cn(
                  "border-border/60 hover:border-primary/40 transition-smooth hover:shadow-neural-glow group",
                  isRunning && "border-primary/40 shadow-neural-glow",
                )}
                data-ocid={`agent-card-${agent.type}`}
              >
                <CardContent className="pt-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="h-9 w-9 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center text-primary group-hover:border-primary/40 transition-smooth">
                      {agent.icon}
                    </div>
                    <StatusBadge status={status} />
                  </div>
                  <div>
                    <div className="font-semibold text-sm text-foreground">
                      {agent.label}
                    </div>
                    <div className="text-xs text-muted-foreground mt-0.5 leading-relaxed">
                      {agent.desc}
                    </div>
                  </div>
                  <Button
                    size="sm"
                    className="w-full h-7 text-xs bg-primary/10 text-primary border border-primary/30 hover:bg-primary/20 hover:glow-primary"
                    variant="outline"
                    onClick={() => handleRunAgent(agent.type)}
                    disabled={runAgent.isPending}
                    data-ocid={`run-agent-${agent.type}`}
                  >
                    {isRunning ? (
                      <Loader2 className="h-3 w-3 animate-spin mr-1" />
                    ) : (
                      <Play className="h-3 w-3 mr-1" />
                    )}
                    Run Agent
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Workflow Builder */}
      <Card
        className="border-border/60 bg-card/80"
        data-ocid="workflow-builder"
      >
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <Zap className="h-4 w-4 text-primary" /> Workflow Builder
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <Label className="text-xs text-muted-foreground">
                Workflow Name
              </Label>
              <Input
                value={wfName}
                onChange={(e) => setWfName(e.target.value)}
                placeholder="My Automation Workflow"
                className="mt-1 bg-background"
                data-ocid="wf-name-input"
              />
            </div>
            <div>
              <Label className="text-xs text-muted-foreground">
                Description
              </Label>
              <Input
                value={wfDesc}
                onChange={(e) => setWfDesc(e.target.value)}
                placeholder="What does this workflow do?"
                className="mt-1 bg-background"
                data-ocid="wf-desc-input"
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label className="text-xs text-muted-foreground">
              Workflow Steps
            </Label>
            {wfSteps.map((step, idx) => (
              <div
                key={`step-${idx}-${step.agentType}`}
                className="flex gap-2 items-center p-2 rounded-lg bg-muted/30 border border-border/40"
              >
                <span className="text-xs text-muted-foreground w-5 text-center font-mono">
                  {idx + 1}
                </span>
                <select
                  value={step.agentType}
                  onChange={(e) =>
                    setWfSteps((prev) =>
                      prev.map((s, i) =>
                        i === idx
                          ? { ...s, agentType: e.target.value as AgentType }
                          : s,
                      ),
                    )
                  }
                  className="text-xs bg-background border border-border rounded px-2 py-1 text-foreground"
                  data-ocid={`wf-step-agent-${idx}`}
                >
                  {AGENTS.map((a) => (
                    <option key={a.type} value={a.type}>
                      {a.label}
                    </option>
                  ))}
                </select>
                <Input
                  value={step.promptTemplate}
                  onChange={(e) =>
                    setWfSteps((prev) =>
                      prev.map((s, i) =>
                        i === idx
                          ? { ...s, promptTemplate: e.target.value }
                          : s,
                      ),
                    )
                  }
                  placeholder="Prompt template (use {{prev_output}})"
                  className="flex-1 h-7 text-xs bg-background"
                  data-ocid={`wf-step-prompt-${idx}`}
                />
                <Input
                  value={step.outputKey}
                  onChange={(e) =>
                    setWfSteps((prev) =>
                      prev.map((s, i) =>
                        i === idx ? { ...s, outputKey: e.target.value } : s,
                      ),
                    )
                  }
                  placeholder="output key"
                  className="w-24 h-7 text-xs bg-background font-mono"
                  data-ocid={`wf-step-key-${idx}`}
                />
                <button
                  type="button"
                  className="text-muted-foreground hover:text-destructive transition-smooth"
                  onClick={() =>
                    setWfSteps((prev) => prev.filter((_, i) => i !== idx))
                  }
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
            <Button
              variant="outline"
              size="sm"
              className="h-7 text-xs gap-1 w-full border-dashed border-border/60"
              onClick={() =>
                setWfSteps((prev) => [
                  ...prev,
                  {
                    agentType: "summarizer",
                    promptTemplate: "",
                    outputKey: `output${prev.length + 1}`,
                  },
                ])
              }
            >
              <Plus className="h-3 w-3" /> Add Step
            </Button>
          </div>
          <Button
            onClick={handleSaveWorkflow}
            disabled={createWorkflow.isPending}
            className="bg-primary/90 hover:bg-primary glow-primary"
            data-ocid="save-workflow-btn"
          >
            {createWorkflow.isPending ? (
              <Loader2 className="h-4 w-4 animate-spin mr-2" />
            ) : null}{" "}
            Save Workflow
          </Button>
        </CardContent>
      </Card>

      {/* Active Workflows */}
      {workflows && workflows.length > 0 && (
        <div>
          <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">
            Active Workflows
          </h3>
          <div className="space-y-2" data-ocid="workflows-list">
            {workflows.map((wf) => (
              <Card
                key={wf.id}
                className="border-border/60"
                data-ocid={`workflow-${wf.id}`}
              >
                <CardContent className="py-3 flex items-center justify-between gap-3">
                  <div className="flex-1 min-w-0">
                    <div className="font-medium text-sm text-foreground">
                      {wf.name}
                    </div>
                    <div className="text-xs text-muted-foreground">
                      {wf.description} · {wf.steps.length} steps ·{" "}
                      {fmtTime(wf.createdAt)}
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      variant="outline"
                      className="h-7 text-xs gap-1 border-accent/30 text-accent hover:bg-accent/10"
                      onClick={() => {
                        executeWorkflow.mutate(wf.id, {
                          onSuccess: (r) => toast.success(r),
                        });
                      }}
                      disabled={executeWorkflow.isPending}
                      data-ocid={`run-workflow-${wf.id}`}
                    >
                      <Play className="h-3 w-3" /> Run
                    </Button>
                    <Button
                      size="sm"
                      variant="ghost"
                      className="h-7 text-xs text-muted-foreground hover:text-destructive"
                      onClick={() => deleteWorkflow.mutate(wf.id)}
                      data-ocid={`delete-workflow-${wf.id}`}
                    >
                      <Trash2 className="h-3 w-3" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}

      {/* Agent Run History */}
      <div>
        <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">
          Agent Run History
        </h3>
        {runsLoading ? (
          <div className="space-y-2">
            {[1, 2, 3].map((i) => (
              <Skeleton key={i} className="h-16 w-full" />
            ))}
          </div>
        ) : (
          <div
            className="space-y-2 max-h-80 overflow-y-auto"
            data-ocid="agent-run-history"
          >
            {(runs ?? []).map((run) => (
              <div
                key={run.id}
                className="flex items-center gap-3 p-3 rounded-lg bg-muted/20 border border-border/40"
                data-ocid={`run-${run.id}`}
              >
                <StatusBadge status={run.status} />
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-medium text-foreground truncate">
                    {run.agentType}
                  </div>
                  <div className="text-xs text-muted-foreground truncate">
                    {run.prompt.slice(0, 80)}...
                  </div>
                </div>
                <div className="text-right flex-shrink-0">
                  <div className="text-xs font-mono text-muted-foreground">
                    {run.metrics.tokensUsed} tok
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {run.metrics.durationMs}ms
                  </div>
                </div>
                <div className="text-xs text-muted-foreground whitespace-nowrap hidden lg:block">
                  {fmtTime(run.startedAt)}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// ============================================================
// Tab 3: Autopilot Scheduler
// ============================================================
function AutopilotTab() {
  const { data: tasks } = useListAutopilotTasks();
  const createTask = useCreateAutopilotTask();
  const setEnabled = useSetAutopilotTaskEnabled();
  const deleteTask = useDeleteAutopilotTask();

  const [form, setForm] = useState({
    agentType: "blogWriter" as AgentType,
    promptTemplate: "",
    intervalSeconds: 86400,
    outputDestination: "blog",
    enabled: true,
  });

  const totalTasks = tasks?.length ?? 0;
  const activeTasks = tasks?.filter((t) => t.status === "active").length ?? 0;
  const completedToday =
    tasks?.filter((t) => t.lastRunAt && Date.now() - t.lastRunAt < 86400000)
      .length ?? 0;
  const nextRun = tasks
    ?.filter((t) => t.enabled)
    .sort((a, b) => a.nextRunTime - b.nextRunTime)[0];
  const nextRunMs = nextRun
    ? Math.max(0, nextRun.nextRunTime - Date.now())
    : null;
  const nextRunStr =
    nextRunMs !== null
      ? `${Math.floor(nextRunMs / 3600000)}h ${Math.floor((nextRunMs % 3600000) / 60000)}m`
      : "—";

  const handleSubmit = () => {
    if (!form.promptTemplate.trim()) {
      toast.error("Prompt template required");
      return;
    }
    createTask.mutate(form, {
      onSuccess: () => {
        toast.success("Autopilot task created");
        setForm({
          agentType: "blogWriter",
          promptTemplate: "",
          intervalSeconds: 86400,
          outputDestination: "blog",
          enabled: true,
        });
      },
    });
  };

  const pauseAll = () => {
    for (const t of tasks?.filter((t) => t.enabled) ?? []) {
      setEnabled.mutate({ id: t.id, enabled: false });
    }
  };
  const resumeAll = () => {
    for (const t of tasks?.filter((t) => !t.enabled) ?? []) {
      setEnabled.mutate({ id: t.id, enabled: true });
    }
  };

  return (
    <div className="space-y-6">
      {/* Stats row */}
      <div
        className="grid grid-cols-2 md:grid-cols-4 gap-3"
        data-ocid="autopilot-stats"
      >
        {[
          {
            label: "Total Tasks",
            value: totalTasks,
            icon: <Calendar className="h-4 w-4 text-primary" />,
          },
          {
            label: "Active",
            value: activeTasks,
            icon: <Play className="h-4 w-4 text-accent" />,
          },
          {
            label: "Completed Today",
            value: completedToday,
            icon: <CheckCircle2 className="h-4 w-4 text-accent" />,
          },
          {
            label: "Next Run",
            value: nextRunStr,
            icon: <Clock className="h-4 w-4 text-yellow-400" />,
          },
        ].map(({ label, value, icon }) => (
          <Card key={label} className="border-border/60 bg-card/80">
            <CardContent className="pt-4 flex items-center gap-3">
              <div className="h-8 w-8 rounded-lg bg-muted/40 flex items-center justify-center">
                {icon}
              </div>
              <div>
                <div className="text-lg font-bold text-foreground font-mono">
                  {value}
                </div>
                <div className="text-xs text-muted-foreground">{label}</div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Action buttons */}
      <div className="flex gap-2 justify-end">
        <Button
          size="sm"
          variant="outline"
          className="gap-2 border-yellow-500/30 text-yellow-400 hover:bg-yellow-500/10"
          onClick={pauseAll}
          data-ocid="pause-all-btn"
        >
          <Pause className="h-3.5 w-3.5" /> Pause All
        </Button>
        <Button
          size="sm"
          variant="outline"
          className="gap-2 border-accent/30 text-accent hover:bg-accent/10"
          onClick={resumeAll}
          data-ocid="resume-all-btn"
        >
          <Play className="h-3.5 w-3.5" /> Resume All
        </Button>
      </div>

      {/* Task Table */}
      <Card className="border-border/60 bg-card/80" data-ocid="autopilot-table">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm flex items-center gap-2">
            <Clock className="h-4 w-4 text-primary" /> Scheduled Tasks
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-border/60">
                  {[
                    "Agent",
                    "Prompt",
                    "Interval",
                    "Status",
                    "Last Run",
                    "Next Run",
                    "Enabled",
                    "",
                  ].map((h) => (
                    <th
                      key={h}
                      className="text-left py-2 px-2 text-muted-foreground font-medium"
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {(tasks ?? []).map((task) => (
                  <tr
                    key={task.id}
                    className="border-b border-border/20 hover:bg-muted/20"
                    data-ocid={`task-row-${task.id}`}
                  >
                    <td className="py-2 px-2 font-medium text-foreground capitalize">
                      {task.agentType}
                    </td>
                    <td className="py-2 px-2 text-muted-foreground max-w-[160px] truncate">
                      {task.promptTemplate}
                    </td>
                    <td className="py-2 px-2 font-mono text-muted-foreground">
                      {intervalLabel(task.intervalSeconds)}
                    </td>
                    <td className="py-2 px-2">
                      <StatusBadge status={task.status} />
                    </td>
                    <td className="py-2 px-2 text-muted-foreground whitespace-nowrap">
                      {fmtTime(task.lastRunAt)}
                    </td>
                    <td className="py-2 px-2 text-muted-foreground whitespace-nowrap">
                      {fmtTime(task.nextRunTime)}
                    </td>
                    <td className="py-2 px-2">
                      <button
                        type="button"
                        onClick={() =>
                          setEnabled.mutate({
                            id: task.id,
                            enabled: !task.enabled,
                          })
                        }
                        className={cn(
                          "w-8 h-5 rounded-full border transition-smooth",
                          task.enabled
                            ? "bg-accent/40 border-accent/60"
                            : "bg-muted border-border",
                        )}
                        data-ocid={`task-toggle-${task.id}`}
                        aria-label={
                          task.enabled ? "Disable task" : "Enable task"
                        }
                      >
                        <div
                          className={cn(
                            "w-3 h-3 rounded-full transition-smooth mx-0.5",
                            task.enabled
                              ? "bg-accent ml-auto mr-0.5"
                              : "bg-muted-foreground",
                          )}
                        />
                      </button>
                    </td>
                    <td className="py-2 px-2">
                      <button
                        type="button"
                        className="text-muted-foreground hover:text-destructive transition-smooth"
                        onClick={() => deleteTask.mutate(task.id)}
                        data-ocid={`delete-task-${task.id}`}
                        aria-label="Delete task"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Create Task Form */}
      <Card
        className="border-accent/20 bg-card/80"
        data-ocid="create-task-form"
      >
        <CardHeader>
          <CardTitle className="text-sm flex items-center gap-2">
            <Plus className="h-4 w-4 text-accent" /> Create New Autopilot Task
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label className="text-xs text-muted-foreground">
                Agent Type
              </Label>
              <select
                value={form.agentType}
                onChange={(e) =>
                  setForm((f) => ({
                    ...f,
                    agentType: e.target.value as AgentType,
                  }))
                }
                className="mt-1 w-full text-sm bg-background border border-border rounded-md px-3 py-2 text-foreground"
                data-ocid="task-agent-select"
              >
                {AGENTS.map((a) => (
                  <option key={a.type} value={a.type}>
                    {a.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <Label className="text-xs text-muted-foreground">
                Output Destination
              </Label>
              <Input
                value={form.outputDestination}
                onChange={(e) =>
                  setForm((f) => ({ ...f, outputDestination: e.target.value }))
                }
                placeholder="blog / intel / log"
                className="mt-1 bg-background"
                data-ocid="task-dest-input"
              />
            </div>
          </div>
          <div>
            <Label className="text-xs text-muted-foreground">
              Prompt Template
            </Label>
            <Textarea
              value={form.promptTemplate}
              onChange={(e) =>
                setForm((f) => ({ ...f, promptTemplate: e.target.value }))
              }
              placeholder="What should the agent do each run?"
              className="mt-1 bg-background min-h-[80px]"
              data-ocid="task-prompt-input"
            />
          </div>
          <div>
            <Label className="text-xs text-muted-foreground">
              Interval (seconds)
            </Label>
            <Input
              type="number"
              value={form.intervalSeconds}
              onChange={(e) =>
                setForm((f) => ({
                  ...f,
                  intervalSeconds: Number(e.target.value),
                }))
              }
              className="mt-1 bg-background font-mono"
              data-ocid="task-interval-input"
            />
            <p className="text-xs text-muted-foreground mt-1">
              {intervalLabel(form.intervalSeconds)} — 86400=daily, 3600=hourly,
              604800=weekly
            </p>
          </div>
          <Button
            onClick={handleSubmit}
            disabled={createTask.isPending}
            className="bg-accent/90 hover:bg-accent text-accent-foreground"
            data-ocid="create-task-btn"
          >
            {createTask.isPending ? (
              <Loader2 className="h-4 w-4 animate-spin mr-2" />
            ) : (
              <Plus className="h-4 w-4 mr-2" />
            )}{" "}
            Create Task
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}

// ============================================================
// Tab 4: Web Intelligence
// ============================================================
function WebIntelTab() {
  const [q, setQ] = useState("");
  const [maxResults, setMaxResults] = useState(5);
  const search = useWebIntelligenceSearch();
  const runAgent = useRunAgent();

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    toast.success("Copied");
  };

  const credColor = (score: number) =>
    score > 0.8
      ? "bg-accent/20 text-accent border-accent/30"
      : score > 0.5
        ? "bg-yellow-500/20 text-yellow-400 border-yellow-500/30"
        : "bg-destructive/20 text-destructive border-destructive/30";

  return (
    <div className="space-y-6">
      <Card
        className="border-primary/20 bg-card/80"
        data-ocid="web-intel-search"
      >
        <CardContent className="pt-6">
          <div className="flex gap-2">
            <div className="relative flex-1">
              <Globe className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-primary" />
              <Input
                className="pl-10 h-12 text-base bg-background border-primary/30 focus:border-primary/60"
                placeholder="Search the web for intelligence..."
                value={q}
                onChange={(e) => setQ(e.target.value)}
                onKeyDown={(e) =>
                  e.key === "Enter" && search.mutate({ query: q, maxResults })
                }
                data-ocid="web-intel-input"
              />
            </div>
            <Input
              type="number"
              min={1}
              max={20}
              value={maxResults}
              onChange={(e) => setMaxResults(Number(e.target.value))}
              className="w-24 h-12 text-center font-mono bg-background"
              data-ocid="web-intel-max-results"
            />
            <Button
              className="h-12 px-6 bg-primary/90 hover:bg-primary glow-primary"
              onClick={() => search.mutate({ query: q, maxResults })}
              disabled={search.isPending || !q.trim()}
              data-ocid="web-intel-search-btn"
            >
              {search.isPending ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Globe className="h-4 w-4" />
              )}
              <span className="ml-2">Search</span>
            </Button>
          </div>
          <div className="flex items-center justify-end mt-2">
            <span className="text-xs text-muted-foreground mr-2">
              Powered by
            </span>
            <ProviderChip />
          </div>
        </CardContent>
      </Card>

      {/* Loading Skeleton */}
      {search.isPending && (
        <div
          className="grid grid-cols-1 md:grid-cols-2 gap-4"
          data-ocid="web-intel-loading"
        >
          {[1, 2, 3, 4].map((i) => (
            <Skeleton
              key={i}
              className="h-48 w-full rounded-xl animate-pulse"
            />
          ))}
        </div>
      )}

      {/* Results Grid */}
      {search.data && (
        <div
          className="grid grid-cols-1 md:grid-cols-2 gap-4"
          data-ocid="web-intel-results"
        >
          {search.data.map((result) => (
            <Card
              key={result.url}
              className="border-border/60 hover:border-primary/30 transition-smooth"
              data-ocid={`web-result-${result.url}`}
            >
              <CardContent className="pt-4 space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-semibold text-sm text-foreground leading-snug flex-1 min-w-0">
                    {result.title}
                  </h3>
                  <Badge
                    variant="outline"
                    className={cn(
                      "text-xs flex-shrink-0 font-mono",
                      credColor(result.credibilityScore),
                    )}
                  >
                    {Math.round(result.credibilityScore * 100)}%
                  </Badge>
                </div>
                <div className="flex items-center gap-1 text-xs text-muted-foreground">
                  <ExternalLink className="h-3 w-3 flex-shrink-0" />
                  <span className="truncate">{result.url}</span>
                </div>
                <p className="text-xs text-foreground/80 leading-relaxed line-clamp-3">
                  {result.summary}
                </p>
                <div className="flex gap-2 flex-wrap">
                  <Button
                    size="sm"
                    variant="outline"
                    className="h-7 text-xs gap-1 border-primary/30 text-primary hover:bg-primary/10"
                    onClick={() => {
                      runAgent.mutate({
                        agentType: "blogWriter",
                        prompt: result.summary,
                      });
                      toast.success("Blog generation started");
                    }}
                    data-ocid={`web-gen-blog-${result.url}`}
                  >
                    <TrendingUp className="h-3 w-3" /> Generate Blog
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    className="h-7 text-xs gap-1 border-accent/30 text-accent hover:bg-accent/10"
                    onClick={() => {
                      runAgent.mutate({
                        agentType: "productGenerator",
                        prompt: result.summary,
                      });
                      toast.success("Product generation started");
                    }}
                    data-ocid={`web-gen-product-${result.url}`}
                  >
                    <Zap className="h-3 w-3" /> Generate Product
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    className="h-7 text-xs gap-1 text-muted-foreground hover:text-foreground"
                    onClick={() => copyToClipboard(result.summary)}
                    data-ocid={`web-copy-${result.url}`}
                  >
                    <Copy className="h-3 w-3" /> Copy
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}

// ============================================================
// Tab 5: Code Assistant
// ============================================================
function CodeTab() {
  const [lang, setLang] = useState<CodeLanguage>("javascript");
  const [prompt, setPrompt] = useState("");
  const [context, setContext] = useState("");
  const [showContext, setShowContext] = useState(false);
  const [expandedHistory, setExpandedHistory] = useState<number | null>(null);
  const codeAssist = useCodeAssist();
  const [history, setHistory] = useState<
    Array<ReturnType<typeof useCodeAssist>["data"] & { id: number }>
  >([]);

  const langs: { value: CodeLanguage; label: string }[] = [
    { value: "motoko", label: "Motoko" },
    { value: "javascript", label: "JavaScript" },
    { value: "python", label: "Python" },
    { value: "sql", label: "SQL" },
  ];

  const handleGenerate = () => {
    if (!prompt.trim()) {
      toast.error("Enter a prompt");
      return;
    }
    codeAssist.mutate(
      { prompt, language: lang, context: context || undefined },
      {
        onSuccess: (data) => {
          toast.success("Code generated");
          if (data)
            setHistory((prev) =>
              [{ ...data, id: Date.now() }, ...prev].slice(0, 5),
            );
        },
      },
    );
  };

  return (
    <div className="space-y-6" data-ocid="code-assistant">
      {/* Language selector */}
      <div className="flex gap-2 flex-wrap" data-ocid="lang-selector">
        {langs.map((l) => (
          <button
            key={l.value}
            type="button"
            onClick={() => setLang(l.value)}
            className={cn(
              "px-4 py-1.5 rounded-full text-sm font-medium border transition-smooth",
              lang === l.value
                ? "bg-primary/20 text-primary border-primary/50 shadow-neural-glow"
                : "bg-muted/40 text-muted-foreground border-border hover:border-primary/30",
            )}
            data-ocid={`lang-${l.value}`}
          >
            {l.label}
          </button>
        ))}
      </div>

      <Card className="border-primary/20 bg-card/80">
        <CardContent className="pt-4 space-y-3">
          <div>
            <Label className="text-xs text-muted-foreground">
              Code Request / Prompt
            </Label>
            <Textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder={`Describe what ${lang} code you need...`}
              className="mt-1 min-h-[100px] bg-background font-body"
              data-ocid="code-prompt-input"
            />
          </div>
          <div>
            <button
              type="button"
              className="flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-smooth"
              onClick={() => setShowContext((v) => !v)}
              data-ocid="toggle-context"
            >
              {showContext ? (
                <ChevronUp className="h-3 w-3" />
              ) : (
                <ChevronDown className="h-3 w-3" />
              )}
              {showContext ? "Hide" : "Show"} existing code context
            </button>
            {showContext && (
              <Textarea
                value={context}
                onChange={(e) => setContext(e.target.value)}
                placeholder="Paste existing code for context..."
                className="mt-2 min-h-[100px] bg-background font-mono text-xs"
                data-ocid="code-context-input"
              />
            )}
          </div>
          <div className="flex items-center justify-between gap-3">
            <Button
              onClick={handleGenerate}
              disabled={codeAssist.isPending}
              className="bg-primary/90 hover:bg-primary glow-primary"
              data-ocid="generate-code-btn"
            >
              {codeAssist.isPending ? (
                <Loader2 className="h-4 w-4 animate-spin mr-2" />
              ) : (
                <Code2 className="h-4 w-4 mr-2" />
              )}{" "}
              Generate Code
            </Button>
            <div className="flex items-center gap-1.5">
              <span className="text-xs text-muted-foreground">Powered by</span>
              <ProviderChip />
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Output */}
      {codeAssist.data && (
        <Card className="border-accent/20 bg-card/80" data-ocid="code-output">
          <CardHeader className="pb-2">
            <div className="flex items-center justify-between">
              <Badge
                variant="outline"
                className="bg-accent/20 text-accent border-accent/30 font-mono text-xs capitalize"
              >
                {codeAssist.data.language}
              </Badge>
              <Button
                size="sm"
                variant="ghost"
                className="h-7 text-xs gap-1 text-muted-foreground hover:text-foreground"
                onClick={() => {
                  navigator.clipboard.writeText(codeAssist.data!.code);
                  toast.success("Code copied");
                }}
                data-ocid="copy-code-btn"
              >
                <Copy className="h-3 w-3" /> Copy
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            <pre
              className="bg-background/80 border border-border/60 rounded-lg p-4 overflow-x-auto max-h-80 text-xs leading-relaxed"
              data-ocid="code-block"
            >
              <code className="font-mono text-foreground">
                {codeAssist.data.code}
              </code>
            </pre>
            <div className="text-sm text-foreground/80 leading-relaxed border-t border-border/40 pt-3">
              <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">
                Explanation
              </span>
              <p className="mt-1">{codeAssist.data.explanation}</p>
              <p className="text-xs text-muted-foreground mt-2 font-mono">
                {codeAssist.data.tokensUsed} tokens used
              </p>
            </div>
          </CardContent>
        </Card>
      )}

      {/* History */}
      {history.length > 0 && (
        <div>
          <h3 className="text-sm font-semibold text-muted-foreground uppercase tracking-wider mb-3">
            Recent Generations
          </h3>
          <div className="space-y-2" data-ocid="code-history">
            {history.map((item) => (
              <Card
                key={item.id}
                className="border-border/60"
                data-ocid={`history-${item.id}`}
              >
                <CardContent className="py-3">
                  <button
                    type="button"
                    className="flex items-center justify-between gap-2 cursor-pointer w-full text-left"
                    onClick={() =>
                      setExpandedHistory(
                        expandedHistory === item.id ? null : item.id,
                      )
                    }
                  >
                    <div className="flex items-center gap-2 flex-1 min-w-0">
                      <Badge
                        variant="outline"
                        className="bg-muted/40 text-muted-foreground border-border text-xs capitalize font-mono flex-shrink-0"
                      >
                        {item.language}
                      </Badge>
                      <span className="text-xs text-foreground truncate">
                        {item.prompt.slice(0, 60)}...
                      </span>
                    </div>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      <span className="text-xs text-muted-foreground font-mono hidden md:block">
                        {fmtTime(item.timestamp)}
                      </span>
                      {expandedHistory === item.id ? (
                        <ChevronUp className="h-3.5 w-3.5 text-muted-foreground" />
                      ) : (
                        <ChevronDown className="h-3.5 w-3.5 text-muted-foreground" />
                      )}
                    </div>
                  </button>
                  {expandedHistory === item.id && (
                    <pre className="mt-3 bg-background/80 border border-border/60 rounded-lg p-3 overflow-x-auto max-h-60 text-xs">
                      <code className="font-mono text-foreground">
                        {item.code}
                      </code>
                    </pre>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================
// Tab 6: Processing Hub
// ============================================================
function ProcessingHubTab() {
  const [page, setPage] = useState(1);
  const [filterFailed, setFilterFailed] = useState(false);
  const { data: logPage, isLoading } = useGetProcessingLog(page, 10);
  const runAgent = useRunAgent();

  const records = logPage?.records ?? [];
  const displayRecords = filterFailed
    ? records.filter((r) => r.status === "failed")
    : records;
  const totalPages = logPage ? Math.ceil(logPage.total / logPage.pageSize) : 1;

  const totalOps = logPage?.total ?? 0;
  const tokensToday = records.reduce((s, r) => s + r.tokensUsed, 0);
  const avgDuration =
    records.length > 0
      ? Math.round(
          records.reduce((s, r) => s + r.durationMs, 0) / records.length,
        )
      : 0;
  const errorRate =
    records.length > 0
      ? Math.round(
          (records.filter((r) => r.status === "failed").length /
            records.length) *
            100,
        )
      : 0;

  return (
    <div className="space-y-6" data-ocid="processing-hub">
      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          {
            label: "Total Operations",
            value: totalOps,
            icon: <Activity className="h-4 w-4 text-primary" />,
          },
          {
            label: "Tokens Today",
            value: tokensToday.toLocaleString(),
            icon: <Zap className="h-4 w-4 text-accent" />,
          },
          {
            label: "Avg Duration",
            value: `${avgDuration}ms`,
            icon: <Clock className="h-4 w-4 text-yellow-400" />,
          },
          {
            label: "Error Rate",
            value: `${errorRate}%`,
            icon: (
              <AlertTriangle
                className={cn(
                  "h-4 w-4",
                  errorRate > 10 ? "text-destructive" : "text-muted-foreground",
                )}
              />
            ),
          },
        ].map(({ label, value, icon }) => (
          <Card key={label} className="border-border/60 bg-card/80">
            <CardContent className="pt-4 flex items-center gap-3">
              <div className="h-8 w-8 rounded-lg bg-muted/40 flex items-center justify-center">
                {icon}
              </div>
              <div>
                <div className="text-lg font-bold text-foreground font-mono">
                  {value}
                </div>
                <div className="text-xs text-muted-foreground">{label}</div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Rate Limiting */}
      <Card className="border-border/60 bg-card/80" data-ocid="rate-limiting">
        <CardHeader className="pb-2">
          <CardTitle className="text-sm flex items-center gap-2">
            <Zap className="h-4 w-4 text-primary" /> Daily Token Usage
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {[
            { label: "GPT-4o-mini", used: tokensToday, quota: 2000000 },
            {
              label: "GPT-4o",
              used: Math.floor(tokensToday * 0.1),
              quota: 100000,
            },
          ].map(({ label, used, quota }) => (
            <div key={label} className="space-y-1">
              <div className="flex justify-between text-xs text-muted-foreground">
                <span className="font-mono">{label}</span>
                <span>
                  {used.toLocaleString()} / {quota.toLocaleString()}
                </span>
              </div>
              <div className="h-2 bg-muted rounded-full overflow-hidden">
                <div
                  className="h-full bg-primary/70 rounded-full transition-smooth"
                  style={{ width: `${Math.min(100, (used / quota) * 100)}%` }}
                />
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Operations Table */}
      <Card
        className="border-border/60 bg-card/80"
        data-ocid="operations-table"
      >
        <CardHeader className="pb-2 flex flex-row items-center justify-between">
          <CardTitle className="text-sm flex items-center gap-2">
            <Activity className="h-4 w-4 text-primary" /> Live Operations
          </CardTitle>
          <button
            type="button"
            onClick={() => setFilterFailed((v) => !v)}
            className={cn(
              "flex items-center gap-1 text-xs px-2 py-1 rounded border transition-smooth",
              filterFailed
                ? "bg-destructive/20 text-destructive border-destructive/40"
                : "bg-muted/40 text-muted-foreground border-border hover:border-primary/30",
            )}
            data-ocid="filter-failed-btn"
          >
            <AlertTriangle className="h-3 w-3" />{" "}
            {filterFailed ? "Showing failed only" : "Show all"}
          </button>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="space-y-2">
              {[1, 2, 3].map((i) => (
                <Skeleton key={i} className="h-10 w-full" />
              ))}
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-xs">
                <thead>
                  <tr className="border-b border-border/60">
                    {[
                      "ID",
                      "Agent",
                      "Prompt",
                      "Tokens",
                      "Cost",
                      "Duration",
                      "Status",
                      "Time",
                      "",
                    ].map((h) => (
                      <th
                        key={h}
                        className="text-left py-2 px-2 text-muted-foreground font-medium"
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {displayRecords.map((rec) => (
                    <tr
                      key={rec.id}
                      className={cn(
                        "border-b border-border/20 hover:bg-muted/20",
                        rec.status === "failed" && "bg-destructive/5",
                      )}
                      data-ocid={`op-row-${rec.id}`}
                    >
                      <td className="py-2 px-2 font-mono text-muted-foreground">
                        #{rec.id}
                      </td>
                      <td className="py-2 px-2 text-foreground capitalize">
                        {rec.agentType}
                      </td>
                      <td className="py-2 px-2 text-muted-foreground max-w-[160px] truncate">
                        {rec.prompt.slice(0, 60)}
                      </td>
                      <td className="py-2 px-2 font-mono text-right">
                        {rec.tokensUsed}
                      </td>
                      <td className="py-2 px-2 font-mono text-right">
                        ${rec.costUsd.toFixed(4)}
                      </td>
                      <td className="py-2 px-2 font-mono text-right">
                        {rec.durationMs}ms
                      </td>
                      <td className="py-2 px-2">
                        <StatusBadge status={rec.status} />
                      </td>
                      <td className="py-2 px-2 text-muted-foreground whitespace-nowrap">
                        {fmtTime(rec.timestamp)}
                      </td>
                      <td className="py-2 px-2">
                        {rec.status === "failed" && (
                          <Button
                            size="sm"
                            variant="ghost"
                            className="h-6 text-xs gap-1 text-muted-foreground hover:text-accent"
                            onClick={() => {
                              runAgent.mutate({
                                agentType: rec.agentType,
                                prompt: rec.prompt,
                              });
                              toast.info("Retrying...");
                            }}
                            data-ocid={`retry-op-${rec.id}`}
                          >
                            <RefreshCw className="h-3 w-3" /> Retry
                          </Button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
          {/* Pagination */}
          <div className="flex items-center justify-between mt-4 pt-3 border-t border-border/40">
            <span className="text-xs text-muted-foreground">
              Page {page} of {totalPages}
            </span>
            <div className="flex gap-1">
              <Button
                size="sm"
                variant="outline"
                className="h-7 text-xs"
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page <= 1}
                data-ocid="prev-page"
              >
                ← Prev
              </Button>
              <Button
                size="sm"
                variant="outline"
                className="h-7 text-xs"
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={page >= totalPages}
                data-ocid="next-page"
              >
                Next →
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

// ============================================================
// Tab 7: AI Tool Dashboard
// ============================================================
function ToolDashboardTab() {
  const { data: health, isLoading } = useGetAiToolHealth();
  const pingHealth = usePingAiHealth();
  const [selectedModel, setSelectedModel] = useState<"gpt-4o-mini" | "gpt-4o">(
    "gpt-4o-mini",
  );

  const models = [
    {
      id: "gpt-4o-mini" as const,
      name: "GPT-4o Mini",
      desc: "Fast, cost-effective model for most tasks. ~$0.00015/1K tokens. Best for blog generation, summaries, and content tasks.",
    },
    {
      id: "gpt-4o" as const,
      name: "GPT-4o",
      desc: "Premium model for complex reasoning, code analysis, and high-stakes content. ~$0.005/1K tokens. Best for code review and advanced analysis.",
    },
  ];

  const tokensToday = health?.dailyTokensUsed ?? 0;
  const estimatedCost = ((tokensToday / 1000) * 0.00015).toFixed(4);

  return (
    <div className="space-y-6" data-ocid="tool-dashboard">
      {/* Health Status */}
      <Card className="border-primary/20 bg-card/80" data-ocid="health-card">
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <Heart className="h-4 w-4 text-primary" /> OpenAI Integration Health
          </CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="space-y-2">
              {[1, 2, 3].map((i) => (
                <Skeleton key={i} className="h-8 w-full" />
              ))}
            </div>
          ) : health ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {/* Status */}
              <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/30 border border-border/40">
                <div
                  className={cn(
                    "h-3 w-3 rounded-full animate-pulse flex-shrink-0",
                    health.status === "operational"
                      ? "bg-accent"
                      : health.status === "degraded"
                        ? "bg-yellow-400"
                        : "bg-destructive",
                  )}
                />
                <div>
                  <div className="text-sm font-semibold text-foreground capitalize">
                    {health.status}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    System Status
                  </div>
                </div>
              </div>
              {/* Latency */}
              <div className="p-3 rounded-lg bg-muted/30 border border-border/40">
                <div className="text-sm font-mono font-bold text-foreground">
                  {health.latencyMs}ms
                </div>
                <div className="text-xs text-muted-foreground">API Latency</div>
              </div>
              {/* Quota */}
              <div className="p-3 rounded-lg bg-muted/30 border border-border/40">
                <div className="text-sm font-mono font-bold text-foreground">
                  {health.dailyTokensUsed.toLocaleString()}
                </div>
                <div className="text-xs text-muted-foreground">
                  Tokens Used Today
                </div>
              </div>
              {/* Remaining */}
              <div className="p-3 rounded-lg bg-muted/30 border border-border/40">
                <div className="text-sm font-mono font-bold text-accent">
                  {health.remainingQuotaEstimate.toLocaleString()}
                </div>
                <div className="text-xs text-muted-foreground">
                  Remaining Quota
                </div>
              </div>
              {/* Last checked */}
              <div className="p-3 rounded-lg bg-muted/30 border border-border/40">
                <div className="text-sm text-foreground">
                  {fmtTime(health.checkedAt)}
                </div>
                <div className="text-xs text-muted-foreground">
                  Last Checked
                </div>
              </div>
              {/* Ping */}
              <div className="p-3 rounded-lg bg-muted/30 border border-border/40 flex items-center">
                <Button
                  size="sm"
                  variant="outline"
                  className="gap-2 border-primary/30 text-primary hover:bg-primary/10"
                  onClick={() =>
                    pingHealth.mutate(undefined, {
                      onSuccess: () => toast.success("Health check complete"),
                    })
                  }
                  disabled={pingHealth.isPending}
                  data-ocid="ping-now-btn"
                >
                  {pingHealth.isPending ? (
                    <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  ) : (
                    <RefreshCw className="h-3.5 w-3.5" />
                  )}{" "}
                  Ping Now
                </Button>
              </div>
            </div>
          ) : null}
        </CardContent>
      </Card>

      {/* Model Selector */}
      <Card className="border-border/60 bg-card/80" data-ocid="model-selector">
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <Brain className="h-4 w-4 text-primary" /> AI Model Configuration
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {models.map((model) => (
            <button
              key={model.id}
              type="button"
              onClick={() => setSelectedModel(model.id)}
              className={cn(
                "w-full text-left p-4 rounded-lg border transition-smooth",
                selectedModel === model.id
                  ? "border-primary/50 bg-primary/10"
                  : "border-border/60 bg-muted/20 hover:border-primary/30",
              )}
              data-ocid={`model-${model.id}`}
            >
              <div className="flex items-center gap-3">
                <div
                  className={cn(
                    "h-4 w-4 rounded-full border-2 flex items-center justify-center flex-shrink-0",
                    selectedModel === model.id
                      ? "border-primary"
                      : "border-muted-foreground",
                  )}
                >
                  {selectedModel === model.id && (
                    <div className="h-2 w-2 rounded-full bg-primary" />
                  )}
                </div>
                <div className="flex-1">
                  <div className="font-semibold text-sm text-foreground font-mono">
                    {model.name}
                  </div>
                  <div className="text-xs text-muted-foreground mt-0.5">
                    {model.desc}
                  </div>
                </div>
              </div>
            </button>
          ))}
        </CardContent>
      </Card>

      {/* Cost Tracking */}
      <Card className="border-border/60 bg-card/80" data-ocid="cost-tracking">
        <CardHeader>
          <CardTitle className="text-base flex items-center gap-2">
            <TrendingUp className="h-4 w-4 text-accent" /> Cost Tracking
          </CardTitle>
        </CardHeader>
        <CardContent className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            {
              label: "Estimated Cost Today",
              value: `$${estimatedCost}`,
              highlight: true,
            },
            { label: "Model Selected", value: selectedModel, mono: true },
            { label: "Tokens Per Dollar", value: "~6.7M", mono: true },
            {
              label: "Status",
              value: health?.status ?? "—",
              badge: health?.status,
            },
          ].map(({ label, value, highlight, mono, badge }) => (
            <div
              key={label}
              className="p-3 rounded-lg bg-muted/30 border border-border/40"
            >
              {badge ? (
                <StatusBadge status={badge} />
              ) : (
                <div
                  className={cn(
                    "text-base font-bold",
                    highlight ? "text-accent" : "text-foreground",
                    mono && "font-mono",
                  )}
                >
                  {value}
                </div>
              )}
              <div className="text-xs text-muted-foreground mt-1">{label}</div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}

// ============================================================
// Main Superbrain Page
// ============================================================
export function SuperbrainPage() {
  const { data: isAdmin, isLoading } = useIsCallerAdmin();

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-12 space-y-4">
        <Skeleton className="h-12 w-64" />
        <Skeleton className="h-4 w-96" />
        <Skeleton className="h-64 w-full" />
      </div>
    );
  }

  if (!isAdmin) return <UnauthorizedView />;

  return (
    <div className="min-h-screen bg-background" data-ocid="superbrain-page">
      {/* Header */}
      <div className="border-b border-border/60 bg-card/80 sticky top-[64px] z-40 backdrop-blur-md">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center gap-3">
            <div className="relative h-10 w-10 flex items-center justify-center rounded-xl bg-primary/10 border border-primary/30">
              <Brain className="h-5 w-5 text-primary" />
              <div className="absolute inset-0 rounded-xl glow-primary opacity-60" />
            </div>
            <div>
              <h1 className="text-xl font-display font-bold text-foreground tracking-tight">
                AI Superbrain{" "}
                <span className="text-primary">Control Center</span>
              </h1>
              <p className="text-xs text-muted-foreground flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-accent animate-pulse" />
                Neural systems operational · Admin-only access · Zero
                restrictions mode
              </p>
            </div>
            <div className="ml-auto flex items-center gap-2">
              <Badge
                variant="outline"
                className="bg-accent/20 text-accent border-accent/30 text-xs gap-1 font-mono"
              >
                <ZapOff className="h-3 w-3" /> Autopilot
              </Badge>
              <Badge
                variant="outline"
                className="bg-primary/20 text-primary border-primary/30 text-xs gap-1 font-mono"
              >
                <Bot className="h-3 w-3" /> 8 Agents
              </Badge>
            </div>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="container mx-auto px-4 py-6">
        {/* AI Provider Panel */}
        <AiProviderPanel />

        <Tabs defaultValue="search" data-ocid="superbrain-tabs">
          <TabsList
            className="flex flex-wrap h-auto gap-1 bg-muted/40 p-1 mb-6 w-full md:w-auto"
            data-ocid="superbrain-tab-list"
          >
            {[
              {
                value: "search",
                label: "Search",
                icon: <Search className="h-3.5 w-3.5" />,
              },
              {
                value: "agents",
                label: "Agents",
                icon: <Bot className="h-3.5 w-3.5" />,
              },
              {
                value: "autopilot",
                label: "Autopilot",
                icon: <Clock className="h-3.5 w-3.5" />,
              },
              {
                value: "webintel",
                label: "Web Intel",
                icon: <Globe className="h-3.5 w-3.5" />,
              },
              {
                value: "code",
                label: "Code",
                icon: <Code2 className="h-3.5 w-3.5" />,
              },
              {
                value: "processing",
                label: "Processing",
                icon: <Activity className="h-3.5 w-3.5" />,
              },
              {
                value: "tools",
                label: "Tools",
                icon: <Heart className="h-3.5 w-3.5" />,
              },
            ].map(({ value, label, icon }) => (
              <TabsTrigger
                key={value}
                value={value}
                className="flex items-center gap-1.5 text-xs px-3 py-1.5"
                data-ocid={`tab-${value}`}
              >
                {icon} {label}
              </TabsTrigger>
            ))}
          </TabsList>

          <TabsContent value="search">
            <SearchTab />
          </TabsContent>
          <TabsContent value="agents">
            <AgentsTab />
          </TabsContent>
          <TabsContent value="autopilot">
            <AutopilotTab />
          </TabsContent>
          <TabsContent value="webintel">
            <WebIntelTab />
          </TabsContent>
          <TabsContent value="code">
            <CodeTab />
          </TabsContent>
          <TabsContent value="processing">
            <ProcessingHubTab />
          </TabsContent>
          <TabsContent value="tools">
            <ToolDashboardTab />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
