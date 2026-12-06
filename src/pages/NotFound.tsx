import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { MarginPattern } from "@/components/RawGlyphs";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="relative min-h-screen bg-background font-roboto text-foreground flex items-center justify-center px-6">
      <MarginPattern />
      <div className="relative z-10 max-w-[44ch] text-center">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-primary mb-2">404</p>
        <h1 className="font-serif text-3xl font-normal mb-3">Page not found</h1>
        <p className="font-mono text-xs text-muted-foreground mb-6">
          No route matches <code className="text-foreground">{location.pathname}</code>
        </p>
        <Link
          to="/"
          className="font-mono text-xs text-primary underline decoration-primary/45 underline-offset-[3px] hover:decoration-primary hover:text-accent transition-colors"
        >
          ← return home
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
