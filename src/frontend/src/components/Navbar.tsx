import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import { Link } from "@tanstack/react-router";
import { LogOut, Zap } from "lucide-react";

export function Navbar() {
  const { isAuthenticated, principalId, logout } = useAuth();

  const shortId = principalId
    ? `${principalId.slice(0, 5)}…${principalId.slice(-4)}`
    : null;

  return (
    <header
      className="sticky top-0 z-50 w-full bg-card/90 backdrop-blur-md border-b border-primary/20"
      data-ocid="navbar"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
        {/* Logo */}
        <Link
          to={isAuthenticated ? "/dashboard" : "/"}
          className="flex items-center gap-2 group focus-visible:outline-none"
          data-ocid="navbar-logo"
        >
          <Zap
            className="w-5 h-5 text-primary transition-smooth group-hover:text-accent"
            strokeWidth={2.5}
          />
          <span className="font-display text-lg font-bold tracking-wide text-primary text-glow-blue group-hover:text-accent group-hover:text-glow-yellow transition-smooth">
            COPIE PAST-E
          </span>
        </Link>

        {/* Right side */}
        {isAuthenticated && (
          <nav className="flex items-center gap-3" data-ocid="navbar-actions">
            {shortId && (
              <span className="hidden sm:block text-muted-foreground font-mono text-xs neon-border-blue rounded px-2 py-1 bg-card">
                {shortId}
              </span>
            )}
            <Link to="/import">
              <Button
                variant="default"
                size="sm"
                className="bg-accent text-accent-foreground hover:bg-accent/90 font-display text-xs font-bold tracking-wider uppercase glow-yellow neon-border-yellow transition-smooth"
                data-ocid="navbar-import-btn"
              >
                ⚡ Import Listing
              </Button>
            </Link>
            <Button
              variant="ghost"
              size="icon"
              onClick={logout}
              className="text-muted-foreground hover:text-foreground hover:bg-secondary/50 transition-smooth"
              aria-label="Logout"
              data-ocid="navbar-logout-btn"
            >
              <LogOut className="w-4 h-4" />
            </Button>
          </nav>
        )}
      </div>
    </header>
  );
}
