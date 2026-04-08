import type { LucideIcon } from "lucide-react";
import { motion } from "motion/react";

interface RevenueCardProps {
  label: string;
  amountCents: bigint;
  icon: LucideIcon;
  accent?: "primary" | "accent" | "muted";
  index?: number;
}

function formatCents(cents: bigint): string {
  return `$${(Number(cents) / 100).toFixed(2)}`;
}

export function RevenueCard({
  label,
  amountCents,
  icon: Icon,
  accent = "primary",
  index = 0,
}: RevenueCardProps) {
  const iconColorClass =
    accent === "accent"
      ? "text-accent"
      : accent === "muted"
        ? "text-muted-foreground"
        : "text-primary";

  const glowClass =
    accent === "accent"
      ? "glow-accent"
      : accent === "primary"
        ? "glow-primary"
        : "";

  const borderAccent =
    accent === "accent"
      ? "border-accent/20 hover:border-accent/40"
      : accent === "primary"
        ? "border-primary/20 hover:border-primary/40"
        : "border-border hover:border-border";

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, delay: index * 0.08 }}
      data-ocid="admin-stat-card"
      className={`relative rounded-xl border bg-card p-5 overflow-hidden transition-smooth ${borderAccent}`}
    >
      {/* Background glow orb */}
      <div
        className={`absolute -top-4 -right-4 h-20 w-20 rounded-full opacity-10 blur-2xl ${accent === "accent" ? "bg-accent" : "bg-primary"}`}
      />

      <div className="relative">
        <div
          className={`inline-flex items-center justify-center h-9 w-9 rounded-lg mb-3 ${accent === "accent" ? "bg-accent/10 border border-accent/20" : accent === "primary" ? "bg-primary/10 border border-primary/20" : "bg-muted border border-border"}`}
        >
          <Icon className={`h-4 w-4 ${iconColorClass}`} />
        </div>

        <p
          className={`text-2xl font-display font-bold tracking-tight ${glowClass ? "" : ""}`}
        >
          {formatCents(amountCents)}
        </p>
        <p className="text-xs text-muted-foreground mt-1 font-medium uppercase tracking-wide">
          {label}
        </p>
      </div>
    </motion.div>
  );
}
