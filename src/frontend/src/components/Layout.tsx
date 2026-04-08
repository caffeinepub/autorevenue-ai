import { Outlet } from "@tanstack/react-router";
import { Link } from "@tanstack/react-router";
import { ExternalLink, Zap } from "lucide-react";
import { ChatbotWidget } from "./ChatbotWidget";
import { Navbar } from "./Navbar";

const FOOTER_LINKS = [
  { label: "AI Tools", href: "/tools" },
  { label: "Digital Store", href: "/store" },
  { label: "Blog", href: "/blog" },
  { label: "API Tool", href: "/api-tool" },
  { label: "Admin", href: "/admin" },
  { label: "Account", href: "/account" },
];

export function Layout() {
  const year = new Date().getFullYear();
  const caffeinUrl = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(typeof window !== "undefined" ? window.location.hostname : "")}`;

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Navbar />

      <main className="flex-1">
        <Outlet />
      </main>

      <footer className="border-t border-border bg-card/80 backdrop-blur-sm mt-auto">
        <div className="container mx-auto px-4 py-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-2 mb-3">
                <div className="h-7 w-7 rounded-lg bg-primary/10 border border-primary/30 flex items-center justify-center">
                  <Zap className="h-3.5 w-3.5 text-primary" />
                </div>
                <span className="font-display font-semibold">
                  AutoRevenue <span className="text-primary">AI</span>
                </span>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
                Four automated revenue streams running 24/7 on the Internet
                Computer. Subscriptions, digital products, affiliate content,
                and pay-per-use AI tools.
              </p>
            </div>

            {/* Links */}
            <div>
              <h4 className="text-sm font-semibold text-foreground mb-3">
                Platform
              </h4>
              <nav className="space-y-2">
                {FOOTER_LINKS.map((link) => (
                  <Link
                    key={link.href}
                    to={link.href}
                    className="block text-sm text-muted-foreground hover:text-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>
            </div>

            {/* Status */}
            <div>
              <h4 className="text-sm font-semibold text-foreground mb-3">
                System Status
              </h4>
              <div className="space-y-2">
                {[
                  "AI Writing Tools",
                  "Digital Store",
                  "Affiliate Blog",
                  "Pay-per-use API",
                ].map((service) => (
                  <div
                    key={service}
                    className="flex items-center justify-between text-sm"
                  >
                    <span className="text-muted-foreground">{service}</span>
                    <div className="flex items-center gap-1.5">
                      <span className="h-1.5 w-1.5 rounded-full bg-accent pulse-soft" />
                      <span className="text-accent text-xs font-medium">
                        Online
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="border-t border-border pt-6 flex flex-col sm:flex-row items-center justify-between gap-2 text-sm text-muted-foreground">
            <p>
              © {year}. Built with love using{" "}
              <a
                href={caffeinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:text-primary/80 inline-flex items-center gap-0.5 transition-colors"
              >
                caffeine.ai
                <ExternalLink className="h-3 w-3" />
              </a>
            </p>
            <p className="text-xs">
              Powered by Internet Computer · Payments by Stripe
            </p>
          </div>
        </div>
      </footer>

      <ChatbotWidget />
    </div>
  );
}
