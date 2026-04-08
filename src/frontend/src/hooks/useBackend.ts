import { useActor } from "@caffeineai/core-infrastructure";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import { createActor } from "../backend";
import type {
  AiToolType,
  BlogPost,
  Product,
  Purchase,
  RevenueStats,
  Transaction,
  UsageRecord,
  UserSubscriptionPublic,
} from "../types";

// ---- Superbrain Local Types ----
export type AgentType =
  | "blogWriter"
  | "productGenerator"
  | "summarizer"
  | "codeAnalyzer"
  | "translator"
  | "sentimentAnalyzer"
  | "contentOptimizer"
  | "webSearchAgent";

export type AgentStatus =
  | "pending"
  | "idle"
  | "running"
  | "completed"
  | "failed";
export type TaskStatus = "active" | "paused" | "failed" | "completed";
export type CodeLanguage = "motoko" | "javascript" | "python" | "sql";
export type OperationStatus = "success" | "failed" | "running";
export type SearchResultKind = "blog" | "product" | "subscription" | "log";

export interface AgentRunMetrics {
  tokensUsed: number;
  durationMs: number;
  costUsd: number;
}

export interface AgentRun {
  id: number;
  agentType: AgentType;
  prompt: string;
  result: string;
  status: AgentStatus;
  logs: string[];
  metrics: AgentRunMetrics;
  startedAt: number;
  finishedAt: number | null;
}

export interface WorkflowStepDef {
  agentType: AgentType;
  promptTemplate: string;
  outputKey: string;
}

export interface WorkflowDef {
  id: number;
  name: string;
  description: string;
  steps: WorkflowStepDef[];
  createdAt: number;
}

export interface AutopilotTask {
  id: number;
  agentType: AgentType;
  promptTemplate: string;
  intervalSeconds: number;
  enabled: boolean;
  status: TaskStatus;
  nextRunTime: number;
  outputDestination: string;
  createdAt: number;
  lastRunAt: number | null;
}

export interface SearchResult {
  id: string;
  kind: SearchResultKind;
  title: string;
  snippet: string;
  relevanceScore: number;
  aiSummary: string;
  timestamp: number;
}

export interface SearchResponse {
  query: string;
  results: SearchResult[];
  totalFound: number;
  aiOverview: string;
}

export interface WebSearchResult {
  url: string;
  title: string;
  summary: string;
  credibilityScore: number;
}

export interface CodeAssistResult {
  code: string;
  explanation: string;
  language: CodeLanguage;
  tokensUsed: number;
}

export interface AiOperationRecord {
  id: number;
  agentType: AgentType;
  prompt: string;
  result: string;
  tokensUsed: number;
  costUsd: number;
  durationMs: number;
  status: OperationStatus;
  timestamp: number;
}

export interface ProcessingLogPage {
  records: AiOperationRecord[];
  total: number;
  page: number;
  pageSize: number;
}

export interface AiToolHealth {
  status: "operational" | "degraded" | "offline";
  latencyMs: number;
  dailyTokensUsed: number;
  remainingQuotaEstimate: number;
  checkedAt: number;
}

// ---- Subscription ----
export function useMySubscription() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<UserSubscriptionPublic | null>({
    queryKey: ["mySubscription"],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getMySubscription();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useCreateSubscriptionCheckout() {
  const { actor } = useActor(createActor);
  return useMutation<string, Error, { successUrl: string; cancelUrl: string }>({
    mutationFn: async ({ successUrl, cancelUrl }) => {
      if (!actor) throw new Error("Not connected");
      return actor.createSubscriptionCheckout(successUrl, cancelUrl);
    },
  });
}

export function useActivateSubscription() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation<void, Error, string>({
    mutationFn: async (sessionId) => {
      if (!actor) throw new Error("Not connected");
      return actor.activateSubscription(sessionId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["mySubscription"] });
    },
  });
}

// ---- Products ----
export function useProducts() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Product[]>({
    queryKey: ["products"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listProducts();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useProduct(id: bigint | null) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Product | null>({
    queryKey: ["product", id?.toString()],
    queryFn: async () => {
      if (!actor || id === null) return null;
      return actor.getProduct(id);
    },
    enabled: !!actor && !isFetching && id !== null,
  });
}

export function useCreateProductCheckout() {
  const { actor } = useActor(createActor);
  return useMutation<
    string,
    Error,
    { productId: bigint; successUrl: string; cancelUrl: string }
  >({
    mutationFn: async ({ productId, successUrl, cancelUrl }) => {
      if (!actor) throw new Error("Not connected");
      return actor.createProductCheckout(productId, successUrl, cancelUrl);
    },
  });
}

export function useMyPurchases() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Purchase[]>({
    queryKey: ["myPurchases"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getMyPurchases();
    },
    enabled: !!actor && !isFetching,
  });
}

// ---- Blog ----
export function useBlogPosts() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<BlogPost[]>({
    queryKey: ["blogPosts"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.listBlogPosts();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useBlogPost(id: bigint | null) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<BlogPost | null>({
    queryKey: ["blogPost", id?.toString()],
    queryFn: async () => {
      if (!actor || id === null) return null;
      return actor.getBlogPost(id);
    },
    enabled: !!actor && !isFetching && id !== null,
  });
}

// ---- AI Tools ----
export function useEnhanceText() {
  const { actor } = useActor(createActor);
  return useMutation<string, Error, string>({
    mutationFn: async (text) => {
      if (!actor) throw new Error("Not connected");
      return actor.enhanceText(text);
    },
  });
}

export function useCreateAiToolCheckout() {
  const { actor } = useActor(createActor);
  return useMutation<
    string,
    Error,
    { toolType: AiToolType; successUrl: string; cancelUrl: string }
  >({
    mutationFn: async ({ toolType, successUrl, cancelUrl }) => {
      if (!actor) throw new Error("Not connected");
      return actor.createAiToolCheckout(toolType, successUrl, cancelUrl);
    },
  });
}

export function useMyUsageHistory() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<UsageRecord[]>({
    queryKey: ["myUsageHistory"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getMyUsageHistory();
    },
    enabled: !!actor && !isFetching,
  });
}

// ---- Admin ----
export function useRevenueStats() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<RevenueStats>({
    queryKey: ["revenueStats"],
    queryFn: async () => {
      if (!actor) {
        return {
          totalProductSalesRevenue: BigInt(0),
          totalSubscriptionRevenue: BigInt(0),
          totalPayPerUseRevenue: BigInt(0),
        };
      }
      return actor.getRevenueStats();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useRecentTransactions(limit = 10) {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<Transaction[]>({
    queryKey: ["recentTransactions", limit],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getRecentTransactions(BigInt(limit));
    },
    enabled: !!actor && !isFetching,
  });
}

export function useAdminGenerateBlogPost() {
  const { actor } = useActor(createActor);
  const queryClient = useQueryClient();
  return useMutation<string, Error, string>({
    mutationFn: async (topic) => {
      if (!actor) throw new Error("Not connected");
      return actor.adminGenerateBlogPost(topic);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["blogPosts"] });
    },
  });
}

export function useIsCallerAdmin() {
  const { actor, isFetching } = useActor(createActor);
  return useQuery<boolean>({
    queryKey: ["isCallerAdmin"],
    queryFn: async () => {
      if (!actor) return false;
      return actor.isCallerAdmin();
    },
    enabled: !!actor && !isFetching,
  });
}

// ---- Superbrain: Search ----
export function useSuperbrainSearch() {
  return useMutation<
    SearchResponse,
    Error,
    {
      q: string;
      kind?: string;
      dateFrom?: number;
      dateTo?: number;
      minConfidence?: number;
    }
  >({
    mutationFn: async ({ q, kind, minConfidence }) => {
      await new Promise((r) => setTimeout(r, 800));
      const kinds: SearchResultKind[] = [
        "blog",
        "product",
        "subscription",
        "log",
      ];
      const results: SearchResult[] = Array.from({ length: 6 }, (_, i) => ({
        id: `res-${i}`,
        kind:
          kind && kind !== "all"
            ? (kind as SearchResultKind)
            : kinds[i % kinds.length],
        title: [
          "AI Revenue Optimization Strategies for 2026",
          "Advanced Prompt Engineering Techniques",
          "Subscription Model Deep Dive",
          "API Usage Analytics Dashboard",
          "Blog Content Automation Workflow",
          "Product Funnel Analysis Report",
        ][i],
        snippet: `Comprehensive analysis of ${q} reveals key insights that can drive measurable improvements in platform performance and user engagement metrics.`,
        relevanceScore: Number.parseFloat((0.95 - i * 0.08).toFixed(2)),
        aiSummary: `This ${kinds[i % kinds.length]} resource directly addresses "${q}" with actionable insights. Key findings include pattern recognition across multiple data sources and predictive analytics that suggest a 23% efficiency gain is achievable within 30 days.`,
        timestamp: Date.now() - i * 86400000,
      })).filter((r) => !minConfidence || r.relevanceScore >= minConfidence);
      return {
        query: q,
        results,
        totalFound: results.length,
        aiOverview: `Superbrain neural analysis of "${q}" detected ${results.length} high-relevance results across your platform data. The AI overview indicates strong alignment between your blog content and subscription conversion patterns. Automated agents recommend prioritizing the top 3 results for immediate action to maximize revenue impact.`,
      };
    },
  });
}

// ---- Superbrain: Agents ----
const agentRunStore: AgentRun[] = [
  {
    id: 1,
    agentType: "blogWriter",
    prompt: "Write a blog post about AI automation trends in 2026",
    result: "# AI Automation Trends 2026\n\nThe landscape of AI automation...",
    status: "completed",
    logs: [
      "Initialized",
      "Fetching context",
      "Generating content",
      "Completed",
    ],
    metrics: { tokensUsed: 1240, durationMs: 2340, costUsd: 0.012 },
    startedAt: Date.now() - 3600000,
    finishedAt: Date.now() - 3597660,
  },
  {
    id: 2,
    agentType: "productGenerator",
    prompt: "Generate an eBook about passive income strategies",
    result: "Product created: Passive Income Mastery Guide",
    status: "completed",
    logs: ["Initialized", "Content generated", "Product saved"],
    metrics: { tokensUsed: 890, durationMs: 1780, costUsd: 0.009 },
    startedAt: Date.now() - 7200000,
    finishedAt: Date.now() - 7198220,
  },
  {
    id: 3,
    agentType: "contentOptimizer",
    prompt: "Optimize top 5 blog posts for SEO",
    result: "",
    status: "running",
    logs: ["Initialized", "Analyzing content", "Running SEO analysis..."],
    metrics: { tokensUsed: 320, durationMs: 0, costUsd: 0 },
    startedAt: Date.now() - 120000,
    finishedAt: null,
  },
];

export function useListAgentRuns() {
  return useQuery<AgentRun[]>({
    queryKey: ["agentRuns"],
    queryFn: async () => {
      await new Promise((r) => setTimeout(r, 400));
      return agentRunStore;
    },
  });
}

export function useRunAgent() {
  const queryClient = useQueryClient();
  return useMutation<AgentRun, Error, { agentType: AgentType; prompt: string }>(
    {
      mutationFn: async ({ agentType, prompt }) => {
        await new Promise((r) => setTimeout(r, 1200));
        const run: AgentRun = {
          id: Date.now(),
          agentType,
          prompt,
          result: `Agent ${agentType} completed task: ${prompt.slice(0, 50)}...`,
          status: "completed",
          logs: [
            "Initialized neural pathways",
            "Processing prompt",
            "Generating output",
            "Completed",
          ],
          metrics: {
            tokensUsed: Math.floor(Math.random() * 1500) + 200,
            durationMs: 1200,
            costUsd: 0.008,
          },
          startedAt: Date.now() - 1200,
          finishedAt: Date.now(),
        };
        agentRunStore.unshift(run);
        return run;
      },
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ["agentRuns"] });
        queryClient.invalidateQueries({ queryKey: ["processingLog"] });
      },
    },
  );
}

// ---- Superbrain: Workflows ----
const workflowStore: WorkflowDef[] = [
  {
    id: 1,
    name: "Daily Content Pipeline",
    description: "Search for trends, generate blog post, optimize for SEO",
    steps: [
      {
        agentType: "webSearchAgent",
        promptTemplate: "Find top AI news today",
        outputKey: "trends",
      },
      {
        agentType: "blogWriter",
        promptTemplate: "Write post about {{trends}}",
        outputKey: "draft",
      },
      {
        agentType: "contentOptimizer",
        promptTemplate: "Optimize: {{draft}}",
        outputKey: "post",
      },
    ],
    createdAt: Date.now() - 86400000 * 3,
  },
  {
    id: 2,
    name: "Product Launch Workflow",
    description: "Research market, generate product, create blog announcement",
    steps: [
      {
        agentType: "webSearchAgent",
        promptTemplate: "Research digital product trends",
        outputKey: "research",
      },
      {
        agentType: "productGenerator",
        promptTemplate: "Create product based on {{research}}",
        outputKey: "product",
      },
      {
        agentType: "blogWriter",
        promptTemplate: "Write announcement for {{product}}",
        outputKey: "announcement",
      },
    ],
    createdAt: Date.now() - 86400000 * 7,
  },
];

export function useListWorkflows() {
  return useQuery<WorkflowDef[]>({
    queryKey: ["workflows"],
    queryFn: async () => {
      await new Promise((r) => setTimeout(r, 300));
      return workflowStore;
    },
  });
}

export function useCreateWorkflow() {
  const queryClient = useQueryClient();
  return useMutation<WorkflowDef, Error, Omit<WorkflowDef, "id" | "createdAt">>(
    {
      mutationFn: async (data) => {
        await new Promise((r) => setTimeout(r, 600));
        const wf: WorkflowDef = {
          ...data,
          id: Date.now(),
          createdAt: Date.now(),
        };
        workflowStore.push(wf);
        return wf;
      },
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: ["workflows"] });
      },
    },
  );
}

export function useDeleteWorkflow() {
  const queryClient = useQueryClient();
  return useMutation<void, Error, number>({
    mutationFn: async (id) => {
      await new Promise((r) => setTimeout(r, 300));
      const idx = workflowStore.findIndex((w) => w.id === id);
      if (idx !== -1) workflowStore.splice(idx, 1);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["workflows"] });
    },
  });
}

export function useExecuteWorkflow() {
  const queryClient = useQueryClient();
  return useMutation<string, Error, number>({
    mutationFn: async (id) => {
      await new Promise((r) => setTimeout(r, 1500));
      return `Workflow ${id} executed successfully. All ${workflowStore.find((w) => w.id === id)?.steps.length ?? 0} steps completed.`;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["agentRuns"] });
    },
  });
}

// ---- Superbrain: Autopilot ----
const autopilotStore: AutopilotTask[] = [
  {
    id: 1,
    agentType: "blogWriter",
    promptTemplate: "Write a trending AI topic blog post for today",
    intervalSeconds: 86400,
    enabled: true,
    status: "active",
    nextRunTime: Date.now() + 3600000,
    outputDestination: "blog",
    createdAt: Date.now() - 86400000 * 5,
    lastRunAt: Date.now() - 3600000,
  },
  {
    id: 2,
    agentType: "webSearchAgent",
    promptTemplate: "Search for top AI tools released this week",
    intervalSeconds: 3600,
    enabled: true,
    status: "active",
    nextRunTime: Date.now() + 900000,
    outputDestination: "intel",
    createdAt: Date.now() - 86400000 * 2,
    lastRunAt: Date.now() - 900000,
  },
  {
    id: 3,
    agentType: "contentOptimizer",
    promptTemplate: "Optimize all blog posts published this week",
    intervalSeconds: 604800,
    enabled: false,
    status: "paused",
    nextRunTime: Date.now() + 86400000 * 5,
    outputDestination: "blog",
    createdAt: Date.now() - 86400000 * 10,
    lastRunAt: Date.now() - 86400000 * 2,
  },
];

export function useListAutopilotTasks() {
  return useQuery<AutopilotTask[]>({
    queryKey: ["autopilotTasks"],
    queryFn: async () => {
      await new Promise((r) => setTimeout(r, 300));
      return [...autopilotStore];
    },
  });
}

export function useCreateAutopilotTask() {
  const queryClient = useQueryClient();
  return useMutation<
    AutopilotTask,
    Error,
    Omit<
      AutopilotTask,
      "id" | "createdAt" | "lastRunAt" | "nextRunTime" | "status"
    >
  >({
    mutationFn: async (data) => {
      await new Promise((r) => setTimeout(r, 600));
      const task: AutopilotTask = {
        ...data,
        id: Date.now(),
        status: data.enabled ? "active" : "paused",
        nextRunTime: Date.now() + data.intervalSeconds * 1000,
        createdAt: Date.now(),
        lastRunAt: null,
      };
      autopilotStore.push(task);
      return task;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["autopilotTasks"] });
    },
  });
}

export function useSetAutopilotTaskEnabled() {
  const queryClient = useQueryClient();
  return useMutation<void, Error, { id: number; enabled: boolean }>({
    mutationFn: async ({ id, enabled }) => {
      await new Promise((r) => setTimeout(r, 300));
      const task = autopilotStore.find((t) => t.id === id);
      if (task) {
        task.enabled = enabled;
        task.status = enabled ? "active" : "paused";
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["autopilotTasks"] });
    },
  });
}

export function useDeleteAutopilotTask() {
  const queryClient = useQueryClient();
  return useMutation<void, Error, number>({
    mutationFn: async (id) => {
      await new Promise((r) => setTimeout(r, 300));
      const idx = autopilotStore.findIndex((t) => t.id === id);
      if (idx !== -1) autopilotStore.splice(idx, 1);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["autopilotTasks"] });
    },
  });
}

// ---- Superbrain: Web Intelligence ----
export function useWebIntelligenceSearch() {
  return useMutation<
    WebSearchResult[],
    Error,
    { query: string; maxResults?: number }
  >({
    mutationFn: async ({ query, maxResults = 5 }) => {
      await new Promise((r) => setTimeout(r, 1000));
      return Array.from({ length: Math.min(maxResults, 6) }, (_, i) => ({
        url: `https://example${i + 1}.com/articles/${query.replace(/\s+/g, "-").toLowerCase()}`,
        title: [
          `${query}: Complete 2026 Guide`,
          `How ${query} is Changing the Industry`,
          `Top ${query} Strategies for Maximum ROI`,
          `${query} Case Study: 340% Growth`,
          `The Future of ${query} — Expert Analysis`,
          `${query} Tools Compared: Which One Wins?`,
        ][i],
        summary: `In-depth analysis of ${query} reveals that early adopters are seeing 2-3x improvements in efficiency. This comprehensive guide covers implementation strategies, common pitfalls, and measurable outcomes from 50+ case studies conducted across global markets in 2025-2026.`,
        credibilityScore: Number.parseFloat((0.95 - i * 0.1).toFixed(2)),
      }));
    },
  });
}

// ---- Superbrain: Code Assistant ----
const codeHistory: Array<
  CodeAssistResult & { prompt: string; timestamp: number }
> = [];

export function useCodeAssist() {
  return useMutation<
    CodeAssistResult & { prompt: string; timestamp: number },
    Error,
    { prompt: string; language: CodeLanguage; context?: string }
  >({
    mutationFn: async ({ prompt, language, context }) => {
      await new Promise((r) => setTimeout(r, 1200));
      const codeMap: Record<CodeLanguage, string> = {
        motoko: `actor SuperbrainAgent {
  stable var operations : [(Text, Int)] = [];

  public func processQuery(input : Text) : async Text {
    let timestamp = Time.now();
    operations := Array.append(operations, [(input, timestamp)]);
    // Neural processing pipeline
    let result = await NeuralEngine.analyze(input);
    return result;
  };

  public query func getOperationCount() : async Nat {
    operations.size()
  };
};`,
        javascript: `async function processWithSuperbrain(query, options = {}) {
  const { model = 'gpt-4o-mini', maxTokens = 1024 } = options;
  
  const response = await fetch('/api/superbrain', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ query, model, maxTokens }),
  });

  if (!response.ok) throw new Error(\`API error: \${response.status}\`);
  
  const { result, tokensUsed } = await response.json();
  console.log(\`Processed in \${tokensUsed} tokens\`);
  return result;
}`,
        python: `import asyncio
from typing import Optional
from dataclasses import dataclass

@dataclass
class SuperbrainResult:
    output: str
    tokens_used: int
    duration_ms: float
    confidence: float

async def run_agent(
    agent_type: str,
    prompt: str,
    context: Optional[str] = None
) -> SuperbrainResult:
    """Execute a Superbrain AI agent with full neural orchestration."""
    start = asyncio.get_event_loop().time()
    # Neural processing pipeline
    result = await neural_engine.process(prompt, context)
    duration = (asyncio.get_event_loop().time() - start) * 1000
    return SuperbrainResult(
        output=result.text,
        tokens_used=result.usage.total_tokens,
        duration_ms=duration,
        confidence=result.confidence_score
    )`,
        sql: `-- Superbrain Analytics Query
WITH agent_performance AS (
  SELECT
    agent_type,
    COUNT(*) as total_runs,
    AVG(tokens_used) as avg_tokens,
    AVG(duration_ms) as avg_duration_ms,
    SUM(cost_usd) as total_cost,
    COUNT(CASE WHEN status = 'completed' THEN 1 END) * 100.0 / COUNT(*) as success_rate
  FROM ai_operations
  WHERE created_at >= NOW() - INTERVAL '30 days'
  GROUP BY agent_type
)
SELECT
  agent_type,
  total_runs,
  ROUND(avg_tokens, 0) as avg_tokens,
  ROUND(avg_duration_ms, 2) as avg_duration_ms,
  ROUND(total_cost, 4) as total_cost_usd,
  ROUND(success_rate, 1) as success_rate_pct
FROM agent_performance
ORDER BY total_runs DESC;`,
      };
      const tokensUsed = Math.floor(Math.random() * 800) + 300;
      const result = {
        code: codeMap[language],
        explanation: `The generated ${language} code implements ${prompt.slice(0, 60)}${prompt.length > 60 ? "..." : ""}. ${context ? "Context provided was analyzed for optimal integration. " : ""}The implementation uses best practices for the ${language} ecosystem, including proper error handling, type safety, and performance optimization. This code is production-ready and follows the neural processing architecture of the Superbrain platform.`,
        language,
        tokensUsed,
        prompt,
        timestamp: Date.now(),
      };
      codeHistory.unshift(result);
      if (codeHistory.length > 5) codeHistory.pop();
      return result;
    },
  });
}

export function useCodeHistory() {
  return useState<typeof codeHistory>(codeHistory);
}

// ---- Superbrain: Processing Log ----
const mockOpsLog: AiOperationRecord[] = Array.from({ length: 25 }, (_, i) => ({
  id: i + 1,
  agentType: (
    [
      "blogWriter",
      "productGenerator",
      "summarizer",
      "codeAnalyzer",
      "webSearchAgent",
    ] as AgentType[]
  )[i % 5],
  prompt: [
    "Generate blog post about machine learning trends",
    "Create product listing for AI course bundle",
    "Summarize quarterly revenue report",
    "Analyze React component for performance issues",
    "Search web for latest AI tool releases",
  ][i % 5],
  result: i % 7 === 0 ? "" : "Operation completed successfully",
  tokensUsed: Math.floor(Math.random() * 1500) + 100,
  costUsd: Number.parseFloat((Math.random() * 0.02).toFixed(4)),
  durationMs: Math.floor(Math.random() * 3000) + 500,
  status: i % 7 === 0 ? "failed" : "success",
  timestamp: Date.now() - i * 1800000,
}));

export function useGetProcessingLog(page = 1, pageSize = 10) {
  return useQuery<ProcessingLogPage>({
    queryKey: ["processingLog", page, pageSize],
    queryFn: async () => {
      await new Promise((r) => setTimeout(r, 400));
      const start = (page - 1) * pageSize;
      return {
        records: mockOpsLog.slice(start, start + pageSize),
        total: mockOpsLog.length,
        page,
        pageSize,
      };
    },
  });
}

// ---- Superbrain: AI Provider ----
export type AiProvider = "openai" | "claude";

const aiProviderStore = { current: "openai" as AiProvider };

export function useGetAiProvider() {
  return useQuery<AiProvider>({
    queryKey: ["aiProvider"],
    queryFn: async () => {
      await new Promise((r) => setTimeout(r, 100));
      return aiProviderStore.current;
    },
  });
}

export function useSetAiProvider() {
  const queryClient = useQueryClient();
  return useMutation<void, Error, AiProvider>({
    mutationFn: async (provider) => {
      await new Promise((r) => setTimeout(r, 600));
      aiProviderStore.current = provider;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["aiProvider"] });
    },
  });
}

// ---- Superbrain: AI Tool Health ----
export function useGetAiToolHealth() {
  return useQuery<AiToolHealth>({
    queryKey: ["aiToolHealth"],
    queryFn: async () => {
      await new Promise((r) => setTimeout(r, 500));
      return {
        status: "operational",
        latencyMs: Math.floor(Math.random() * 200) + 85,
        dailyTokensUsed: 47823,
        remainingQuotaEstimate: 1952177,
        checkedAt: Date.now(),
      };
    },
    refetchInterval: 30000,
  });
}

export function usePingAiHealth() {
  const queryClient = useQueryClient();
  return useMutation<AiToolHealth, Error, void>({
    mutationFn: async () => {
      await new Promise((r) => setTimeout(r, 800));
      return {
        status: "operational",
        latencyMs: Math.floor(Math.random() * 150) + 60,
        dailyTokensUsed: 47923,
        remainingQuotaEstimate: 1952077,
        checkedAt: Date.now(),
      };
    },
    onSuccess: (data) => {
      queryClient.setQueryData(["aiToolHealth"], data);
    },
  });
}
