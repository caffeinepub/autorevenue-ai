import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
  BookOpen,
  CheckCircle,
  CreditCard,
  DollarSign,
  LogIn,
  Settings,
  Shield,
  ShoppingCart,
  TrendingUp,
  Wifi,
  XCircle,
  Zap,
} from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";
import { toast } from "sonner";
import { RevenueCard } from "../components/RevenueCard";
import { useAuth } from "../hooks/useAuth";
import {
  useAdminGenerateBlogPost,
  useIsCallerAdmin,
  useIsStripeConfigured,
  useRecentTransactions,
  useRevenueStats,
  useSetStripeConfiguration,
} from "../hooks/useBackend";
import type { Transaction } from "../types";
import { TransactionCategory } from "../types";

function categoryLabel(cat: TransactionCategory): string {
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

function categoryColor(cat: TransactionCategory): string {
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

function formatCents(cents: bigint): string {
  return `$${(Number(cents) / 100).toFixed(2)}`;
}

function formatDate(ns: bigint): string {
  try {
    return new Date(Number(ns / BigInt(1_000_000))).toLocaleDateString(
      "en-US",
      { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" },
    );
  } catch {
    return "Recently";
  }
}

function TransactionRow({ tx }: { tx: Transaction }) {
  return (
    <tr
      className="border-b border-border last:border-0 hover:bg-secondary/20 transition-colors"
      data-ocid="admin-tx-row"
    >
      <td className="px-4 py-3 text-xs text-muted-foreground font-mono">
        #{tx.id.toString().slice(-6)}
      </td>
      <td className="px-4 py-3 text-sm max-w-[200px] truncate">
        {tx.description}
      </td>
      <td className="px-4 py-3">
        <Badge className={`text-xs ${categoryColor(tx.category)}`}>
          {categoryLabel(tx.category)}
        </Badge>
      </td>
      <td className="px-4 py-3 text-sm text-right font-mono font-semibold text-accent">
        {formatCents(tx.amountInCents)}
      </td>
      <td className="px-4 py-3 text-xs text-muted-foreground text-right whitespace-nowrap">
        {formatDate(tx.occurredAt)}
      </td>
    </tr>
  );
}

export function AdminPage() {
  const { isAuthenticated, login } = useAuth();
  const { data: isAdmin, isLoading: checkingAdmin } = useIsCallerAdmin();
  const { data: stats, isLoading: statsLoading } = useRevenueStats();
  const { data: transactions, isLoading: txLoading } =
    useRecentTransactions(20);
  const { data: stripeOk } = useIsStripeConfigured();

  const generatePost = useAdminGenerateBlogPost();
  const setStripe = useSetStripeConfiguration();

  const [blogTopic, setBlogTopic] = useState("");
  const [stripeKey, setStripeKey] = useState("");
  const [showStripeForm, setShowStripeForm] = useState(false);

  async function handleGeneratePost() {
    if (!blogTopic.trim()) return;
    try {
      await generatePost.mutateAsync(blogTopic.trim());
      toast.success("Blog post generated and published!");
      setBlogTopic("");
    } catch {
      toast.error("Failed to generate blog post.");
    }
  }

  async function handleSaveStripe() {
    if (!stripeKey.trim()) return;
    try {
      await setStripe.mutateAsync({
        secretKey: stripeKey.trim(),
        allowedCountries: ["US", "GB", "CA", "AU", "DE", "FR"],
      });
      toast.success("Stripe configuration saved!");
      setStripeKey("");
      setShowStripeForm(false);
    } catch {
      toast.error("Failed to save Stripe configuration.");
    }
  }

  if (!isAuthenticated) {
    return (
      <div className="container mx-auto px-4 py-24 text-center">
        <div className="h-16 w-16 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center mx-auto mb-6 glow-primary">
          <Shield className="h-7 w-7 text-primary" />
        </div>
        <h1 className="font-display text-2xl font-bold mb-3">
          Admin Access Required
        </h1>
        <p className="text-muted-foreground mb-6 max-w-sm mx-auto">
          Login with Internet Identity to access the admin dashboard.
        </p>
        <Button
          onClick={login}
          className="gap-2 bg-primary hover:bg-primary/90"
          data-ocid="admin-login"
        >
          <LogIn className="h-4 w-4" />
          Login with Internet Identity
        </Button>
      </div>
    );
  }

  if (checkingAdmin) {
    return (
      <div className="container mx-auto px-4 py-12 space-y-6">
        <Skeleton className="h-14 w-72" />
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[1, 2, 3, 4].map((i) => (
            <Skeleton key={i} className="h-28 rounded-xl" />
          ))}
        </div>
        <Skeleton className="h-64" />
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="container mx-auto px-4 py-24 text-center">
        <div className="h-16 w-16 rounded-2xl bg-destructive/10 border border-destructive/20 flex items-center justify-center mx-auto mb-6">
          <XCircle className="h-7 w-7 text-destructive" />
        </div>
        <h1 className="font-display text-2xl font-bold mb-3">Access Denied</h1>
        <p className="text-muted-foreground max-w-sm mx-auto">
          Your account does not have admin permissions. Contact the platform
          owner to request access.
        </p>
      </div>
    );
  }

  const totalRevenue = stats
    ? stats.totalSubscriptionRevenue +
      stats.totalProductSalesRevenue +
      stats.totalPayPerUseRevenue
    : BigInt(0);

  const revenueCards = [
    {
      label: "Total Revenue",
      value: totalRevenue,
      icon: DollarSign,
      accent: "primary" as const,
    },
    {
      label: "Subscriptions",
      value: stats?.totalSubscriptionRevenue ?? BigInt(0),
      icon: TrendingUp,
      accent: "accent" as const,
    },
    {
      label: "Product Sales",
      value: stats?.totalProductSalesRevenue ?? BigInt(0),
      icon: ShoppingCart,
      accent: "primary" as const,
    },
    {
      label: "API Revenue",
      value: stats?.totalPayPerUseRevenue ?? BigInt(0),
      icon: Zap,
      accent: "accent" as const,
    },
  ];

  return (
    <div className="container mx-auto px-4 py-12">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="mb-10"
      >
        <Badge className="mb-3 bg-primary/10 border-primary/30 text-primary">
          <Shield className="h-3 w-3 mr-1.5" />
          Admin Hub
        </Badge>
        <h1 className="font-display text-4xl font-bold mb-2 tracking-tight">
          Admin Dashboard
        </h1>
        <p className="text-muted-foreground">
          Revenue overview, AI agent controls, and platform configuration.
        </p>
      </motion.div>

      {/* Revenue Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-10">
        {statsLoading
          ? [1, 2, 3, 4].map((i) => (
              <Skeleton key={i} className="h-28 rounded-xl" />
            ))
          : revenueCards.map((card, i) => (
              <RevenueCard
                key={card.label}
                label={card.label}
                amountCents={card.value}
                icon={card.icon}
                accent={card.accent}
                index={i}
              />
            ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Transactions Table */}
        <div className="lg:col-span-2">
          <div className="rounded-xl border border-border bg-card overflow-hidden">
            <div className="px-6 py-4 border-b border-border flex items-center justify-between">
              <h2 className="font-display text-base font-semibold">
                Recent Transactions
              </h2>
              <span className="text-xs text-muted-foreground">Last 20</span>
            </div>
            {txLoading ? (
              <div className="p-6 space-y-3">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Skeleton key={i} className="h-9" />
                ))}
              </div>
            ) : !transactions || transactions.length === 0 ? (
              <div
                className="p-16 text-center text-muted-foreground text-sm"
                data-ocid="admin-tx-empty"
              >
                <CreditCard className="h-8 w-8 mx-auto mb-3 opacity-30" />
                No transactions yet. Revenue will appear here once payments come
                in.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full" data-ocid="admin-tx-table">
                  <thead>
                    <tr className="border-b border-border bg-muted/30">
                      <th className="px-4 py-2.5 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                        ID
                      </th>
                      <th className="px-4 py-2.5 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                        Description
                      </th>
                      <th className="px-4 py-2.5 text-left text-xs font-medium text-muted-foreground uppercase tracking-wider">
                        Category
                      </th>
                      <th className="px-4 py-2.5 text-right text-xs font-medium text-muted-foreground uppercase tracking-wider">
                        Amount
                      </th>
                      <th className="px-4 py-2.5 text-right text-xs font-medium text-muted-foreground uppercase tracking-wider">
                        Date
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {transactions.map((tx) => (
                      <TransactionRow key={tx.id.toString()} tx={tx} />
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>

        {/* Admin Actions Sidebar */}
        <div className="space-y-4">
          {/* AI Agent: Generate Blog Post */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="rounded-xl border border-border bg-card p-5"
          >
            <h3 className="font-display text-sm font-semibold mb-1 flex items-center gap-2">
              <BookOpen className="h-4 w-4 text-primary" />
              AI Agent: Blog Post
            </h3>
            <p className="text-xs text-muted-foreground mb-4">
              Manually trigger the AI to generate and publish a blog post with
              affiliate links.
            </p>
            <div className="space-y-3">
              <input
                type="text"
                value={blogTopic}
                onChange={(e) => setBlogTopic(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleGeneratePost()}
                placeholder="e.g. Best AI tools for 2026..."
                className="w-full rounded-lg bg-background border border-input px-3 py-2 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-smooth"
                data-ocid="admin-blog-topic"
              />
              <Button
                onClick={handleGeneratePost}
                disabled={generatePost.isPending || !blogTopic.trim()}
                size="sm"
                className="w-full bg-primary hover:bg-primary/90 gap-2"
                data-ocid="admin-generate-blog"
              >
                <Wifi className="h-3.5 w-3.5" />
                {generatePost.isPending ? "Generating…" : "Generate & Publish"}
              </Button>
            </div>
          </motion.div>

          {/* Stripe Configuration */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="rounded-xl border border-border bg-card p-5"
          >
            <h3 className="font-display text-sm font-semibold mb-1 flex items-center gap-2">
              <Settings className="h-4 w-4 text-primary" />
              Stripe Configuration
            </h3>
            <p className="text-xs text-muted-foreground mb-4">
              Connect Stripe to enable all payment features.
            </p>

            <div className="flex items-center gap-2 mb-4 text-sm">
              {stripeOk ? (
                <>
                  <CheckCircle className="h-4 w-4 text-accent shrink-0" />
                  <span className="text-accent font-medium text-xs">
                    Stripe connected
                  </span>
                </>
              ) : (
                <>
                  <XCircle className="h-4 w-4 text-destructive shrink-0" />
                  <span className="text-destructive font-medium text-xs">
                    Not configured — payments disabled
                  </span>
                </>
              )}
            </div>

            {!showStripeForm ? (
              <Button
                variant="outline"
                size="sm"
                className="w-full"
                onClick={() => setShowStripeForm(true)}
                data-ocid="admin-stripe-configure"
              >
                {stripeOk ? "Update API Key" : "Configure Stripe"}
              </Button>
            ) : (
              <div className="space-y-2">
                <input
                  type="password"
                  value={stripeKey}
                  onChange={(e) => setStripeKey(e.target.value)}
                  placeholder="sk_live_..."
                  className="w-full rounded-lg bg-background border border-input px-3 py-2 text-sm font-mono placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring transition-smooth"
                  data-ocid="admin-stripe-key"
                />
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    onClick={handleSaveStripe}
                    disabled={setStripe.isPending || !stripeKey.trim()}
                    className="flex-1 bg-primary hover:bg-primary/90"
                    data-ocid="admin-stripe-save"
                  >
                    {setStripe.isPending ? "Saving…" : "Save"}
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => {
                      setShowStripeForm(false);
                      setStripeKey("");
                    }}
                  >
                    Cancel
                  </Button>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
