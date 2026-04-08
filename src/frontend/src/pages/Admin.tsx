import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
  AlertTriangle,
  BookOpen,
  CheckCircle,
  CreditCard,
  DollarSign,
  ExternalLink,
  HelpCircle,
  LogIn,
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
  useRecentTransactions,
  useRevenueStats,
} from "../hooks/useBackend";
import type { Transaction } from "../types";
import { TransactionCategory } from "../types";

const STRIPE_STEPS = [
  {
    step: 1,
    title: "Visit stripe.com and click 'Start now'",
    detail:
      "Use the global Stripe site (not Stripe India which is invite-only)",
  },
  {
    step: 2,
    title: "Create account with your business email",
    detail: "Use a professional email address — this becomes your Stripe login",
  },
  {
    step: 3,
    title: "Select India as your country",
    detail: "Choose India during account setup for INR payouts",
  },
  {
    step: 4,
    title: "Complete identity verification with PAN card and Aadhaar",
    detail: "Individual KYC — no business registration documents needed",
  },
  {
    step: 5,
    title: "Add your bank account (IFSC code required for INR payouts)",
    detail: "Your bank IFSC and account number for automatic settlement",
  },
  {
    step: 6,
    title: "Request invite access — Stripe is invite-only in India currently",
    detail:
      "Fill out the invite request form; approval typically takes 3–10 business days",
  },
  {
    step: 7,
    title: "Once approved, add your Stripe publishable and secret keys",
    detail: "Keys go in the Admin settings panel to enable payment collection",
  },
];

const STRIPE_FAQ = [
  {
    q: "Why Stripe?",
    a: "Stripe is the only supported payment processor on this platform. It supports Indian bank accounts (PAN + Aadhaar verification) for automatic payouts in INR.",
  },
  {
    q: "Do I need business documents?",
    a: "No. Individual verification with PAN and Aadhaar is sufficient for Indian Stripe accounts. No company registration needed.",
  },
  {
    q: "How long does approval take?",
    a: "Stripe India invite requests typically take 3–10 business days. You'll receive an email once approved.",
  },
  {
    q: "What happens to revenue until then?",
    a: "All revenue streams are fully built and ready. The moment Stripe keys are added, payment collection activates automatically across all four streams.",
  },
];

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

  const generatePost = useAdminGenerateBlogPost();
  const [blogTopic, setBlogTopic] = useState("");
  const [faqOpenIndex, setFaqOpenIndex] = useState<number | null>(null);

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
    <div className="container mx-auto px-4 py-12 space-y-10">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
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

      {/* Payment paused banner */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.05 }}
        className="flex items-center gap-4 rounded-xl border border-amber-500/40 bg-amber-500/8 px-5 py-4"
        data-ocid="admin-payment-banner"
      >
        <div className="h-9 w-9 rounded-lg bg-amber-500/15 border border-amber-500/30 flex items-center justify-center shrink-0">
          <AlertTriangle className="h-5 w-5 text-amber-500" />
        </div>
        <div className="flex-1 min-w-0">
          <p className="font-semibold text-foreground text-sm">
            Payment collection is currently paused. Complete Stripe setup below
            to enable real payments.
          </p>
          <p className="text-xs text-muted-foreground mt-0.5">
            All revenue streams are built and ready. Once Stripe keys are added,
            payments activate automatically.
          </p>
        </div>
        <div className="flex items-center gap-1.5 shrink-0">
          <span className="h-2 w-2 rounded-full bg-amber-500 pulse-soft" />
          <span className="text-xs font-medium text-amber-500 whitespace-nowrap">
            Pending Stripe
          </span>
        </div>
      </motion.div>

      {/* Revenue Stats Grid */}
      <div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-2">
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
        <p className="text-xs text-muted-foreground text-right">
          (Pending Payment Gateway — Ready to launch)
        </p>
      </div>

      {/* Payment Setup Guide */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="rounded-2xl border border-amber-500/25 bg-card overflow-hidden"
        data-ocid="admin-payment-setup"
      >
        {/* Header */}
        <div className="px-6 py-5 border-b border-border flex items-center justify-between gap-4 flex-wrap">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-xl bg-amber-500/10 border border-amber-500/20 flex items-center justify-center">
              <CreditCard className="h-5 w-5 text-amber-500" />
            </div>
            <div>
              <h2 className="font-display text-lg font-semibold">
                Payment Setup — Get Stripe Invite
              </h2>
              <div className="flex items-center gap-1.5 mt-0.5">
                <span className="h-1.5 w-1.5 rounded-full bg-amber-500" />
                <span className="text-xs text-amber-500 font-medium">
                  Payment Gateway: Pending Stripe verification
                </span>
              </div>
            </div>
          </div>
          <a
            href="https://stripe.com"
            target="_blank"
            rel="noopener noreferrer"
            data-ocid="admin-stripe-invite-btn"
          >
            <Button className="gap-2 bg-amber-500 hover:bg-amber-500/90 text-white font-semibold shrink-0">
              <ExternalLink className="h-4 w-4" />
              Request Stripe Invite
            </Button>
          </a>
        </div>

        <div className="p-6 space-y-8">
          {/* Notice */}
          <div className="flex items-start gap-3 rounded-xl border border-border bg-muted/30 px-4 py-3.5 text-sm">
            <CheckCircle className="h-4 w-4 text-accent shrink-0 mt-0.5" />
            <p className="text-muted-foreground">
              All revenue streams are ready and will automatically collect
              payments once your Stripe account is verified and keys are added.
              No additional development is needed.
            </p>
          </div>

          {/* Steps */}
          <div>
            <h3 className="font-display font-semibold text-base mb-4">
              Step-by-Step: Getting Your Stripe Account (India)
            </h3>
            <div className="space-y-3">
              {STRIPE_STEPS.map(({ step, title, detail }) => (
                <div
                  key={step}
                  className="flex items-start gap-4 rounded-xl border border-border bg-background px-4 py-3.5"
                  data-ocid={`stripe-step-${step}`}
                >
                  <div className="h-7 w-7 rounded-full bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0 mt-0.5">
                    <span className="text-xs font-bold text-primary">
                      {step}
                    </span>
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-foreground">
                      {title}
                    </p>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* CTA */}
          <a
            href="https://stripe.com"
            target="_blank"
            rel="noopener noreferrer"
            className="block"
          >
            <div className="rounded-xl border border-amber-500/30 bg-amber-500/5 px-5 py-4 flex items-center justify-between gap-4 hover:bg-amber-500/10 transition-smooth cursor-pointer">
              <div>
                <p className="font-semibold text-foreground text-sm">
                  Start your Stripe invite request
                </p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  Opens stripe.com in a new tab — click 'Start now' to begin
                </p>
              </div>
              <Button
                className="gap-2 bg-amber-500 hover:bg-amber-500/90 text-white shrink-0"
                data-ocid="admin-stripe-cta-bottom"
              >
                <ExternalLink className="h-4 w-4" />
                Go to Stripe
              </Button>
            </div>
          </a>

          {/* FAQ */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <HelpCircle className="h-4 w-4 text-muted-foreground" />
              <h3 className="font-display font-semibold text-base">FAQ</h3>
            </div>
            <div className="space-y-2">
              {STRIPE_FAQ.map(({ q, a }, idx) => (
                <div
                  key={q}
                  className="rounded-xl border border-border overflow-hidden"
                  data-ocid={`faq-item-${idx}`}
                >
                  <button
                    type="button"
                    className="w-full flex items-center justify-between gap-3 px-4 py-3.5 text-left hover:bg-muted/30 transition-smooth"
                    onClick={() =>
                      setFaqOpenIndex(faqOpenIndex === idx ? null : idx)
                    }
                  >
                    <span className="text-sm font-semibold text-foreground">
                      {q}
                    </span>
                    <span className="text-muted-foreground text-lg leading-none shrink-0">
                      {faqOpenIndex === idx ? "−" : "+"}
                    </span>
                  </button>
                  {faqOpenIndex === idx && (
                    <div className="px-4 pb-4 pt-0">
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {a}
                      </p>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.div>

      {/* Bottom grid: Transactions + Admin Actions */}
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
                <p className="font-medium mb-1">Ready to Launch</p>
                <p className="text-xs max-w-xs mx-auto">
                  Revenue will appear here once your Stripe account is connected
                  and the first payment comes in.
                </p>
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
        </div>
      </div>
    </div>
  );
}
