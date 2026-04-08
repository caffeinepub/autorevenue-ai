import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import {
  AlertCircle,
  Clock,
  Download,
  LogIn,
  Package,
  ShoppingBag,
} from "lucide-react";
import { motion } from "motion/react";
import { useMemo, useState } from "react";
import { toast } from "sonner";
import { ProductCard } from "../components/ProductCard";
import { ProductModal } from "../components/ProductModal";
import { useAuth } from "../hooks/useAuth";
import { useMyPurchases, useProducts } from "../hooks/useBackend";
import type { Product, Purchase } from "../types";

// Static sample products shown when backend has none loaded yet
const SAMPLE_PRODUCTS: Product[] = [
  {
    id: BigInt(1001),
    title: "AI Business Plan Template",
    description:
      "A complete, AI-ready business plan template covering executive summary, market analysis, financial projections, and go-to-market strategy. Professionally formatted with 40+ pages of guided sections, prompts, and real-world examples to launch your venture with confidence.",
    priceInCents: BigInt(2900),
    fileKey: {
      getDirectURL: () => "#",
      getBytes: async () => new Uint8Array(),
      withUploadProgress: (fn: (p: number) => void) => {
        void fn;
        return {} as never;
      },
    } as never,
  },
  {
    id: BigInt(1002),
    title: "SEO Content Blueprint eBook",
    description:
      "The definitive guide to ranking content in the age of AI search. Covers keyword research frameworks, content cluster architecture, on-page optimization, backlink strategies, and a 90-day SEO sprint plan. Packed with case studies showing real traffic growth.",
    priceInCents: BigInt(1900),
    fileKey: {
      getDirectURL: () => "#",
      getBytes: async () => new Uint8Array(),
      withUploadProgress: (fn: (p: number) => void) => {
        void fn;
        return {} as never;
      },
    } as never,
  },
  {
    id: BigInt(1003),
    title: "Automation Toolkit Guide",
    description:
      "Master no-code and low-code automation tools to build income-generating workflows. Covers Zapier, Make (Integromat), n8n, and custom API integrations. Includes 25 ready-to-use automation blueprints for lead generation, email marketing, social media, and e-commerce.",
    priceInCents: BigInt(3900),
    fileKey: {
      getDirectURL: () => "#",
      getBytes: async () => new Uint8Array(),
      withUploadProgress: (fn: (p: number) => void) => {
        void fn;
        return {} as never;
      },
    } as never,
  },
];

function DownloadsSection({
  purchases,
  products,
  onDownload,
}: {
  purchases: Purchase[];
  products: Product[];
  onDownload: (p: Product) => void;
}) {
  const productMap = useMemo(
    () => new Map(products.map((p) => [p.id.toString(), p])),
    [products],
  );

  if (purchases.length === 0) {
    return (
      <div
        className="rounded-xl border border-dashed border-border bg-muted/10 p-10 text-center"
        data-ocid="my-downloads-empty"
      >
        <Package className="h-10 w-10 text-muted-foreground mx-auto mb-3 opacity-50" />
        <p className="text-sm text-muted-foreground">
          No purchases yet. Products will be available for purchase once
          payments launch.
        </p>
      </div>
    );
  }

  return (
    <div
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4"
      data-ocid="my-downloads-list"
    >
      {purchases.map((purchase) => {
        const product = productMap.get(purchase.productId.toString());
        return (
          <div
            key={purchase.productId.toString()}
            className="flex items-center justify-between gap-4 rounded-xl border border-accent/20 bg-accent/5 px-5 py-4"
            data-ocid="download-row"
          >
            <div className="min-w-0">
              <p className="font-medium text-sm text-foreground truncate">
                {product?.title ?? `Product #${purchase.productId}`}
              </p>
              <p className="text-xs text-muted-foreground mt-0.5">
                {new Date(
                  Number(purchase.purchasedAt) / 1_000_000,
                ).toLocaleDateString()}
              </p>
            </div>
            {product && (
              <Button
                size="sm"
                variant="outline"
                className="shrink-0 gap-1.5 border-accent/40 text-accent hover:bg-accent/10 transition-smooth"
                onClick={() => onDownload(product)}
                data-ocid="row-download-btn"
              >
                <Download className="h-3.5 w-3.5" />
                Download
              </Button>
            )}
          </div>
        );
      })}
    </div>
  );
}

export function StorePage() {
  const { isAuthenticated, login } = useAuth();
  const { data: backendProducts = [], isLoading, isError } = useProducts();
  const { data: purchases = [] } = useMyPurchases();

  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Use backend products when available, else show static samples
  const products = useMemo<Product[]>(
    () => (backendProducts.length > 0 ? backendProducts : SAMPLE_PRODUCTS),
    [backendProducts],
  );

  const purchasedIds = useMemo(
    () => new Set(purchases.map((p) => p.productId.toString())),
    [purchases],
  );

  function handleViewProduct(product: Product) {
    setSelectedProduct(product);
    setIsModalOpen(true);
  }

  function handleDownload(product: Product) {
    const fileUrl = product.fileKey?.getDirectURL?.();
    if (fileUrl && fileUrl !== "#") {
      window.open(fileUrl, "_blank", "noopener,noreferrer");
    } else {
      toast.info("Download link is being prepared. Please try again shortly.");
    }
  }

  return (
    <div className="min-h-screen bg-background" data-ocid="store-page">
      {/* Hero Banner */}
      <div className="relative overflow-hidden border-b border-border">
        <img
          src="/assets/generated/store-hero.dim_1200x400.jpg"
          alt="Digital Product Store"
          className="w-full h-48 md:h-64 object-cover object-center opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/60 to-background/20" />
        <div className="absolute inset-0 flex items-center">
          <div className="container mx-auto px-4 md:px-8">
            <div className="flex items-center gap-3 mb-2">
              <div className="h-9 w-9 rounded-xl bg-primary/20 border border-primary/30 flex items-center justify-center">
                <ShoppingBag className="h-4 w-4 text-primary" />
              </div>
              <Badge className="bg-primary/10 text-primary border-primary/20 font-medium text-xs">
                Digital Store
              </Badge>
            </div>
            <h1 className="font-display font-bold text-3xl md:text-4xl text-foreground leading-tight">
              Premium AI Resources
            </h1>
            <p className="mt-1.5 text-sm md:text-base text-muted-foreground max-w-md">
              Browse battle-tested templates, eBooks, and toolkits. Purchases
              will be available once payments launch.
            </p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 md:px-8 py-10 space-y-14">
        {/* Payment launch notice */}
        <div
          className="flex items-center gap-3 rounded-xl border border-amber-500/30 bg-amber-500/5 px-5 py-3.5 text-sm"
          data-ocid="store-payment-notice"
        >
          <div className="h-7 w-7 rounded-full bg-amber-500/15 flex items-center justify-center shrink-0">
            <Clock className="h-4 w-4 text-amber-500" />
          </div>
          <div>
            <p className="font-semibold text-foreground">
              Browse freely — purchases available when payments launch
            </p>
            <p className="text-muted-foreground text-xs mt-0.5">
              All products are ready. Payment collection will activate once the
              payment gateway is set up.
            </p>
          </div>
        </div>

        {/* Products grid */}
        <section data-ocid="products-section">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center justify-between mb-6"
          >
            <div>
              <h2 className="font-display font-semibold text-xl text-foreground">
                All Products
              </h2>
              <p className="text-sm text-muted-foreground mt-0.5">
                {products.length} item{products.length !== 1 ? "s" : ""}{" "}
                available
              </p>
            </div>
          </motion.div>

          {isLoading ? (
            <div
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
              data-ocid="products-loading"
            >
              {[0, 1, 2].map((i) => (
                <div
                  key={i}
                  className="rounded-xl border border-border overflow-hidden"
                >
                  <div className="p-5 space-y-3">
                    <Skeleton className="h-12 w-12 rounded-xl" />
                    <Skeleton className="h-5 w-3/4" />
                    <Skeleton className="h-4 w-full" />
                    <Skeleton className="h-4 w-5/6" />
                  </div>
                  <div className="px-5 py-4 border-t border-border">
                    <Skeleton className="h-8 w-full" />
                  </div>
                </div>
              ))}
            </div>
          ) : isError ? (
            <div
              className="flex items-center gap-3 rounded-xl border border-destructive/30 bg-destructive/5 px-5 py-4 text-sm text-destructive"
              data-ocid="products-error"
            >
              <AlertCircle className="h-4 w-4 shrink-0" />
              Failed to load products. Please refresh the page.
            </div>
          ) : (
            <div
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
              data-ocid="store-products-grid"
            >
              {products.map((product, i) => (
                <motion.div
                  key={product.id.toString()}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.07 }}
                >
                  <ProductCard
                    product={product}
                    isPurchased={purchasedIds.has(product.id.toString())}
                    onBuyNow={handleViewProduct}
                    onDownload={handleDownload}
                  />
                </motion.div>
              ))}
            </div>
          )}
        </section>

        {/* My Downloads */}
        <section data-ocid="my-downloads-section">
          <div className="mb-6">
            <h2 className="font-display font-semibold text-xl text-foreground">
              My Downloads
            </h2>
            <p className="text-sm text-muted-foreground mt-0.5">
              Products you own — available for re-download anytime
            </p>
          </div>

          {!isAuthenticated ? (
            <div
              className="rounded-xl border border-dashed border-border bg-muted/10 p-10 text-center"
              data-ocid="downloads-login-prompt"
            >
              <LogIn className="h-10 w-10 text-muted-foreground mx-auto mb-3 opacity-50" />
              <p className="text-sm text-muted-foreground mb-4">
                Sign in to view your purchased products and download files.
              </p>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => login()}
                className="gap-2 border-primary/30 text-primary hover:bg-primary/10 transition-smooth"
                data-ocid="downloads-login-btn"
              >
                <LogIn className="h-4 w-4" />
                Sign In
              </Button>
            </div>
          ) : (
            <DownloadsSection
              purchases={purchases}
              products={products}
              onDownload={handleDownload}
            />
          )}
        </section>
      </div>

      {/* Product info modal (no purchase action) */}
      <ProductModal
        product={selectedProduct}
        isPurchased={
          selectedProduct !== null
            ? purchasedIds.has(selectedProduct.id.toString())
            : false
        }
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setSelectedProduct(null);
        }}
        onPurchase={() => {}}
        onDownload={handleDownload}
        isPurchasing={false}
      />
    </div>
  );
}
