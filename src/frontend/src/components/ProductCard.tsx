import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Clock, Download, ShoppingCart, Sparkles } from "lucide-react";
import type { Product } from "../types";

interface ProductCardProps {
  product: Product;
  isPurchased: boolean;
  onBuyNow: (product: Product) => void;
  onDownload: (product: Product) => void;
  isLoading?: boolean;
}

export function ProductCard({
  product,
  isPurchased,
  onBuyNow,
  onDownload,
  isLoading,
}: ProductCardProps) {
  const priceDisplay = `$${(Number(product.priceInCents) / 100).toFixed(2)}`;

  return (
    <Card
      className="group relative flex flex-col overflow-hidden border border-border bg-card transition-smooth hover:border-primary/40 hover:shadow-lg hover:shadow-primary/10"
      data-ocid="product-card"
    >
      {/* Glow top edge on hover */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent opacity-0 group-hover:opacity-100 transition-smooth" />

      {isPurchased && (
        <div className="absolute top-3 right-3 z-10">
          <Badge className="bg-accent/20 text-accent border-accent/30 text-xs font-medium gap-1">
            <Sparkles className="h-3 w-3" />
            Owned
          </Badge>
        </div>
      )}

      <CardContent className="flex-1 p-5">
        {/* Icon area */}
        <div className="mb-4 h-12 w-12 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center group-hover:bg-primary/15 transition-smooth">
          <ShoppingCart className="h-5 w-5 text-primary" />
        </div>

        <h3 className="font-display font-semibold text-foreground text-base leading-snug mb-2 line-clamp-2 min-w-0">
          {product.title}
        </h3>

        <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3 min-w-0">
          {product.description}
        </p>
      </CardContent>

      <CardFooter className="flex items-center justify-between px-5 py-4 border-t border-border bg-muted/20">
        <span className="font-display font-bold text-lg text-primary">
          {priceDisplay}
        </span>

        {isPurchased ? (
          <Button
            size="sm"
            variant="outline"
            className="gap-1.5 border-accent/40 text-accent hover:bg-accent/10 hover:border-accent/60 transition-smooth"
            onClick={() => onDownload(product)}
            disabled={isLoading}
            data-ocid="download-btn"
          >
            <Download className="h-3.5 w-3.5" />
            Download
          </Button>
        ) : (
          <Button
            size="sm"
            variant="outline"
            className="gap-1.5 border-amber-500/40 text-amber-500 hover:bg-amber-500/10 hover:border-amber-500/60 transition-smooth"
            onClick={() => onBuyNow(product)}
            disabled={isLoading}
            data-ocid="view-product-btn"
          >
            <Clock className="h-3.5 w-3.5" />
            Available Soon
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}
