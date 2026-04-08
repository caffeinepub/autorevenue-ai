import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Link } from "@tanstack/react-router";
import {
  CheckCircle,
  Clock,
  Code2,
  Crown,
  Download,
  LogIn,
  ShoppingBag,
  User,
  XCircle,
} from "lucide-react";
import { motion } from "motion/react";
import { useAuth } from "../hooks/useAuth";
import {
  useMyPurchases,
  useMySubscription,
  useMyUsageHistory,
  useProducts,
} from "../hooks/useBackend";
import { AiToolType, SubscriptionStatus } from "../types";

function formatDate(ns: bigint): string {
  try {
    return new Date(Number(ns / BigInt(1_000_000))).toLocaleDateString(
      "en-US",
      { month: "short", day: "numeric", year: "numeric" },
    );
  } catch {
    return "Recently";
  }
}

function formatCents(cents: bigint): string {
  return `$${(Number(cents) / 100).toFixed(2)}`;
}

function toolLabel(t: AiToolType): string {
  return t === AiToolType.summarize ? "Text Summarizer" : "Keyword Extractor";
}

export function AccountPage() {
  const { isAuthenticated, login, logout, principalText } = useAuth();
  const { data: subscription, isLoading: subLoading } = useMySubscription();
  const { data: purchases, isLoading: purchasesLoading } = useMyPurchases();
  const { data: usageHistory, isLoading: usageLoading } = useMyUsageHistory();
  const { data: products } = useProducts();

  const productMap = new Map((products ?? []).map((p) => [p.id.toString(), p]));

  if (!isAuthenticated) {
    return (
      <div className="container mx-auto px-4 py-24 text-center">
        <div className="h-16 w-16 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center mx-auto mb-6 glow-primary">
          <User className="h-7 w-7 text-primary" />
        </div>
        <h1 className="font-display text-2xl font-bold mb-3">My Account</h1>
        <p className="text-muted-foreground mb-6 max-w-sm mx-auto">
          Login to view your subscriptions, purchases, and API usage history.
        </p>
        <Button
          onClick={login}
          className="gap-2 bg-primary hover:bg-primary/90"
          data-ocid="account-login"
        >
          <LogIn className="h-4 w-4" />
          Login with Internet Identity
        </Button>
      </div>
    );
  }

  const isSubscribed = subscription?.status === SubscriptionStatus.active;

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
          <User className="h-3 w-3 mr-1.5" />
          My Account
        </Badge>
        <h1 className="font-display text-4xl font-bold mb-2 tracking-tight">
          Account Overview
        </h1>
        {principalText && (
          <p className="text-muted-foreground font-mono text-xs break-all max-w-lg opacity-60">
            {principalText}
          </p>
        )}
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Sidebar: Subscription + Quick Actions */}
        <div className="space-y-5">
          {/* Subscription Status */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="rounded-xl border border-border bg-card p-5"
          >
            <h2 className="font-display text-sm font-semibold mb-4 flex items-center gap-2">
              <Crown className="h-4 w-4 text-primary" />
              Subscription
            </h2>
            {subLoading ? (
              <Skeleton className="h-20" />
            ) : isSubscribed ? (
              <div className="space-y-2.5">
                <div className="flex items-center gap-2 text-accent">
                  <CheckCircle className="h-4 w-4" />
                  <span className="font-semibold text-sm">Active Pro Plan</span>
                </div>
                <div className="rounded-lg bg-accent/5 border border-accent/15 p-3 space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="text-muted-foreground">
                      AI calls / month
                    </span>
                    <span className="font-mono font-semibold text-foreground">
                      {subscription?.monthlyAiCallCount.toString() ?? "0"}
                    </span>
                  </div>
                  <div className="flex justify-between text-xs">
                    <span className="text-muted-foreground">Member since</span>
                    <span className="font-mono text-foreground">
                      {subscription
                        ? formatDate(subscription.periodStart)
                        : "—"}
                    </span>
                  </div>
                </div>
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full text-xs text-muted-foreground"
                  onClick={logout}
                  data-ocid="account-cancel-sub"
                >
                  Manage Subscription
                </Button>
              </div>
            ) : (
              <div className="space-y-3">
                <div className="flex items-center gap-2 text-muted-foreground">
                  <XCircle className="h-4 w-4" />
                  <span className="text-sm">No active subscription</span>
                </div>
                <p className="text-xs text-muted-foreground">
                  Subscribe for $9.99/month to unlock unlimited AI writing
                  tools.
                </p>
                <Link to="/tools">
                  <Button
                    size="sm"
                    className="w-full bg-primary hover:bg-primary/90 gap-2"
                    data-ocid="account-subscribe"
                  >
                    <Crown className="h-3.5 w-3.5" />
                    Subscribe — $9.99/mo
                  </Button>
                </Link>
              </div>
            )}
          </motion.div>

          {/* Quick Actions */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.18 }}
            className="rounded-xl border border-border bg-card p-5"
          >
            <h2 className="font-display text-sm font-semibold mb-4">
              Quick Actions
            </h2>
            <div className="space-y-2">
              <Link to="/tools">
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full justify-start gap-2"
                >
                  <Crown className="h-3.5 w-3.5 text-primary" />
                  AI Writing Tools
                </Button>
              </Link>
              <Link to="/store">
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full justify-start gap-2"
                >
                  <ShoppingBag className="h-3.5 w-3.5 text-primary" />
                  Digital Store
                </Button>
              </Link>
              <Link to="/api-tool">
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full justify-start gap-2"
                >
                  <Code2 className="h-3.5 w-3.5 text-primary" />
                  API Tools
                </Button>
              </Link>
              <Button
                variant="ghost"
                size="sm"
                className="w-full justify-start gap-2 text-muted-foreground hover:text-foreground"
                onClick={logout}
                data-ocid="account-logout"
              >
                <XCircle className="h-3.5 w-3.5" />
                Logout
              </Button>
            </div>
          </motion.div>
        </div>

        {/* Main Content: Purchases + Usage */}
        <div className="lg:col-span-2 space-y-6">
          {/* My Purchases */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="rounded-xl border border-border bg-card overflow-hidden"
          >
            <div className="px-6 py-4 border-b border-border flex items-center gap-2">
              <ShoppingBag className="h-4 w-4 text-primary" />
              <h2 className="font-display text-base font-semibold">
                My Purchases
              </h2>
              {purchases && purchases.length > 0 && (
                <Badge className="ml-auto bg-primary/10 border-primary/20 text-primary text-xs">
                  {purchases.length}
                </Badge>
              )}
            </div>
            {purchasesLoading ? (
              <div className="p-6 space-y-3">
                {[1, 2].map((i) => (
                  <Skeleton key={i} className="h-14" />
                ))}
              </div>
            ) : !purchases || purchases.length === 0 ? (
              <div
                className="p-14 text-center text-muted-foreground"
                data-ocid="account-purchases-empty"
              >
                <ShoppingBag className="h-10 w-10 mx-auto mb-3 opacity-20" />
                <p className="text-sm font-medium mb-1">No purchases yet</p>
                <p className="text-xs mb-4">
                  Visit the Digital Store to buy downloadable products.
                </p>
                <Link to="/store">
                  <Button
                    variant="outline"
                    size="sm"
                    className="gap-2"
                    data-ocid="account-shop-cta"
                  >
                    <ShoppingBag className="h-3.5 w-3.5" />
                    Browse Store
                  </Button>
                </Link>
              </div>
            ) : (
              <div
                className="divide-y divide-border"
                data-ocid="account-purchases-list"
              >
                {purchases.map((purchase) => {
                  const product = productMap.get(purchase.productId.toString());
                  return (
                    <div
                      key={purchase.productId.toString()}
                      className="px-6 py-4 flex items-center justify-between gap-4"
                    >
                      <div className="min-w-0">
                        <p className="text-sm font-medium truncate">
                          {product?.title ??
                            `Product #${purchase.productId.toString()}`}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          Purchased {formatDate(purchase.purchasedAt)}
                        </p>
                      </div>
                      <Button
                        size="sm"
                        variant="outline"
                        className="shrink-0 gap-1.5 text-xs border-accent/30 text-accent hover:bg-accent/10 hover:border-accent/50"
                        data-ocid="account-download-btn"
                        onClick={() => {
                          const fileUrl = product?.fileKey?.getDirectURL?.();
                          if (fileUrl && fileUrl !== "#") {
                            window.open(
                              fileUrl,
                              "_blank",
                              "noopener,noreferrer",
                            );
                          } else {
                            import("sonner").then(({ toast }) =>
                              toast.info(
                                "Download link is being prepared. Please try again shortly.",
                              ),
                            );
                          }
                        }}
                      >
                        <Download className="h-3.5 w-3.5" />
                        Download
                      </Button>
                    </div>
                  );
                })}
              </div>
            )}
          </motion.div>

          {/* API Usage History */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.22 }}
            className="rounded-xl border border-border bg-card overflow-hidden"
          >
            <div className="px-6 py-4 border-b border-border flex items-center gap-2">
              <Clock className="h-4 w-4 text-primary" />
              <h2 className="font-display text-base font-semibold">
                API Usage History
              </h2>
              {usageHistory && usageHistory.length > 0 && (
                <Badge className="ml-auto bg-accent/10 border-accent/20 text-accent text-xs">
                  {usageHistory.length} calls
                </Badge>
              )}
            </div>
            {usageLoading ? (
              <div className="p-6 space-y-3">
                {[1, 2].map((i) => (
                  <Skeleton key={i} className="h-14" />
                ))}
              </div>
            ) : !usageHistory || usageHistory.length === 0 ? (
              <div
                className="p-14 text-center text-muted-foreground"
                data-ocid="account-usage-empty"
              >
                <Code2 className="h-10 w-10 mx-auto mb-3 opacity-20" />
                <p className="text-sm font-medium mb-1">No API usage yet</p>
                <p className="text-xs mb-4">
                  Use our pay-per-use AI tools and your history will appear
                  here.
                </p>
                <Link to="/api-tool">
                  <Button
                    variant="outline"
                    size="sm"
                    className="gap-2"
                    data-ocid="account-api-cta"
                  >
                    <Code2 className="h-3.5 w-3.5" />
                    Try API Tools
                  </Button>
                </Link>
              </div>
            ) : (
              <div
                className="divide-y divide-border"
                data-ocid="account-usage-list"
              >
                {usageHistory.map((record) => (
                  <div
                    key={record.stripeSessionId}
                    className="px-6 py-4 flex items-center justify-between gap-4"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-medium truncate">
                        {toolLabel(record.toolType)}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {formatDate(record.usedAt)}
                      </p>
                    </div>
                    <span className="text-sm font-mono font-semibold text-accent shrink-0">
                      {formatCents(record.priceInCents)}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
