import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";
import { Download, Loader2, ShoppingCart, Sparkles, X } from "lucide-react";
import type { Product } from "../types";

interface ProductModalProps {
  product: Product | null;
  isPurchased: boolean;
  isOpen: boolean;
  onClose: () => void;
  onPurchase: (product: Product) => void;
  onDownload: (product: Product) => void;
  isPurchasing?: boolean;
}

export function ProductModal({
  product,
  isPurchased,
  isOpen,
  onClose,
  onPurchase,
  onDownload,
  isPurchasing,
}: ProductModalProps) {
  if (!product) return null;

  const priceDisplay = `$${(Number(product.priceInCents) / 100).toFixed(2)}`;

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent
        className="max-w-lg bg-card border-border p-0 overflow-hidden"
        data-ocid="product-modal"
      >
        {/* Header gradient bar */}
        <div className="h-1 w-full gradient-accent" />

        <div className="p-6">
          <DialogHeader className="mb-4">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
                  <ShoppingCart className="h-4.5 w-4.5 text-primary" />
                </div>
                <div>
                  <DialogTitle className="font-display font-semibold text-foreground text-lg leading-tight">
                    {product.title}
                  </DialogTitle>
                  {isPurchased && (
                    <Badge className="mt-1 bg-accent/20 text-accent border-accent/30 text-xs gap-1">
                      <Sparkles className="h-3 w-3" />
                      You own this
                    </Badge>
                  )}
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="rounded-md p-1.5 text-muted-foreground hover:text-foreground hover:bg-muted/40 transition-colors"
                aria-label="Close modal"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </DialogHeader>

          <Separator className="mb-4 bg-border/60" />

          {/* Description */}
          <div className="mb-5">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-2">
              About this product
            </h4>
            <p className="text-sm text-foreground leading-relaxed">
              {product.description}
            </p>
          </div>

          {/* What's included */}
          <div className="rounded-xl bg-muted/20 border border-border p-4 mb-5">
            <h4 className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-3">
              What you get
            </h4>
            <ul className="space-y-1.5">
              {[
                "Instant digital download after purchase",
                "Lifetime access — re-download anytime",
                "Comprehensive, ready-to-use content",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 text-sm text-foreground"
                >
                  <span className="mt-0.5 h-4 w-4 rounded-full bg-accent/20 text-accent flex items-center justify-center text-xs shrink-0">
                    ✓
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Price + action */}
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-xs text-muted-foreground">One-time price</p>
              <p className="font-display font-bold text-2xl text-primary">
                {priceDisplay}
              </p>
            </div>

            {isPurchased ? (
              <Button
                className="gap-2 border-accent/40 text-accent hover:bg-accent/10 hover:border-accent/60 transition-smooth"
                variant="outline"
                onClick={() => onDownload(product)}
                data-ocid="modal-download-btn"
              >
                <Download className="h-4 w-4" />
                Download Now
              </Button>
            ) : (
              <Button
                className="gap-2 bg-primary hover:bg-primary/90 text-primary-foreground glow-primary transition-smooth"
                onClick={() => onPurchase(product)}
                disabled={isPurchasing}
                data-ocid="modal-purchase-btn"
              >
                {isPurchasing ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Redirecting…
                  </>
                ) : (
                  <>
                    <ShoppingCart className="h-4 w-4" />
                    Purchase — {priceDisplay}
                  </>
                )}
              </Button>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
