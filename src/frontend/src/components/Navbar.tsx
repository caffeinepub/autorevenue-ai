import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Link, useLocation } from "@tanstack/react-router";
import { Brain, LogIn, LogOut, Menu, User, X, Zap } from "lucide-react";
import { useState } from "react";
import { useAuth } from "../hooks/useAuth";
import { useIsCallerAdmin } from "../hooks/useBackend";

const NAV_LINKS = [
  { label: "Tools", href: "/tools" },
  { label: "Store", href: "/store" },
  { label: "Blog", href: "/blog" },
  { label: "API", href: "/api-tool" },
  { label: "Admin", href: "/admin" },
];

export function Navbar() {
  const { isAuthenticated, isLoading, login, logout, principalText } =
    useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const { data: isAdmin } = useIsCallerAdmin();

  const shortPrincipal = principalText
    ? `${principalText.slice(0, 5)}...${principalText.slice(-3)}`
    : null;

  return (
    <header
      className="sticky top-0 z-50 bg-card border-b border-border shadow-elevated"
      data-ocid="navbar"
    >
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-2 group"
          data-ocid="nav-logo"
        >
          <div className="relative flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10 border border-primary/30 group-hover:border-primary/60 transition-smooth">
            <Zap className="h-4 w-4 text-primary" />
            <div className="absolute inset-0 rounded-lg glow-primary opacity-0 group-hover:opacity-100 transition-smooth" />
          </div>
          <span className="font-display text-lg font-semibold tracking-tight">
            AutoRevenue <span className="text-primary">AI</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <nav
          className="hidden md:flex items-center gap-1"
          data-ocid="nav-links"
        >
          {NAV_LINKS.map((link) => {
            const active = location.pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                to={link.href}
                className={cn(
                  "px-3 py-1.5 rounded-md text-sm font-medium transition-smooth",
                  active
                    ? "text-primary bg-primary/10 border border-primary/20"
                    : "text-muted-foreground hover:text-foreground hover:bg-secondary/50",
                )}
              >
                {link.label}
              </Link>
            );
          })}
          {isAdmin && (
            <Link
              to="/superbrain"
              className={cn(
                "px-3 py-1.5 rounded-md text-sm font-medium transition-smooth flex items-center gap-1.5",
                location.pathname.startsWith("/superbrain")
                  ? "text-primary bg-primary/10 border border-primary/20"
                  : "text-muted-foreground hover:text-foreground hover:bg-secondary/50",
              )}
              data-ocid="nav-superbrain"
            >
              <Brain className="h-3.5 w-3.5" />
              Superbrain
            </Link>
          )}
        </nav>

        {/* Auth + mobile toggle */}
        <div className="flex items-center gap-2">
          {isAuthenticated ? (
            <div className="hidden md:flex items-center gap-2">
              <Link to="/account">
                <Button
                  variant="ghost"
                  size="sm"
                  className="gap-2 text-muted-foreground hover:text-foreground"
                  data-ocid="nav-account"
                >
                  <User className="h-3.5 w-3.5" />
                  <span className="font-mono text-xs">{shortPrincipal}</span>
                </Button>
              </Link>
              <Button
                variant="outline"
                size="sm"
                onClick={logout}
                className="gap-2"
                data-ocid="nav-logout"
              >
                <LogOut className="h-3.5 w-3.5" />
                Logout
              </Button>
            </div>
          ) : (
            <Button
              size="sm"
              onClick={login}
              disabled={isLoading}
              className="hidden md:flex gap-2 bg-primary/90 hover:bg-primary glow-primary"
              data-ocid="nav-login"
            >
              <LogIn className="h-3.5 w-3.5" />
              {isLoading ? "Connecting..." : "Login"}
            </Button>
          )}
          <button
            type="button"
            className="md:hidden p-2 rounded-md text-muted-foreground hover:text-foreground hover:bg-secondary/50 transition-smooth"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label="Toggle menu"
            data-ocid="nav-mobile-toggle"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div
          className="md:hidden border-t border-border bg-card px-4 pb-4"
          data-ocid="nav-mobile-menu"
        >
          <nav className="flex flex-col gap-1 pt-3">
            {NAV_LINKS.map((link) => {
              const active = location.pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  to={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={cn(
                    "px-3 py-2 rounded-md text-sm font-medium transition-smooth",
                    active
                      ? "text-primary bg-primary/10"
                      : "text-muted-foreground hover:text-foreground hover:bg-secondary/50",
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
            {isAdmin && (
              <Link
                to="/superbrain"
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "px-3 py-2 rounded-md text-sm font-medium transition-smooth flex items-center gap-1.5",
                  location.pathname.startsWith("/superbrain")
                    ? "text-primary bg-primary/10"
                    : "text-muted-foreground hover:text-foreground hover:bg-secondary/50",
                )}
                data-ocid="nav-mobile-superbrain"
              >
                <Brain className="h-3.5 w-3.5" />
                Superbrain
              </Link>
            )}
            <div className="mt-3 pt-3 border-t border-border">
              {isAuthenticated ? (
                <div className="flex flex-col gap-2">
                  <Link to="/account" onClick={() => setMobileOpen(false)}>
                    <Button
                      variant="ghost"
                      size="sm"
                      className="w-full justify-start gap-2"
                    >
                      <User className="h-3.5 w-3.5" />
                      My Account
                    </Button>
                  </Link>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={logout}
                    className="w-full gap-2"
                  >
                    <LogOut className="h-3.5 w-3.5" />
                    Logout
                  </Button>
                </div>
              ) : (
                <Button
                  size="sm"
                  onClick={login}
                  disabled={isLoading}
                  className="w-full gap-2 bg-primary/90 hover:bg-primary"
                >
                  <LogIn className="h-3.5 w-3.5" />
                  {isLoading ? "Connecting..." : "Login with Internet Identity"}
                </Button>
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
