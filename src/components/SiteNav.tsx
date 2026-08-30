import { Link, useLocation } from "react-router-dom";

const navLinks = [
  { to: "/cv", label: "CV" },
  { to: "/projects", label: "Projects" },
  { to: "/writing", label: "Writing" },
];

const SiteNav = () => {
  const { pathname } = useLocation();

  return (
    <nav className="sticky top-0 z-20 bg-background/80 backdrop-blur-sm border-b border-border">
      <div className="container mx-auto px-4 max-w-6xl flex items-center justify-between h-14">
        <Link
          to="/"
          className="font-serif text-lg text-foreground hover:text-primary transition-colors duration-200"
        >
          Ivan Chulo
        </Link>
        <div className="flex items-center gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`text-sm transition-colors duration-200 ${
                pathname === link.to || (link.to !== "/" && pathname.startsWith(link.to))
                  ? "text-primary font-semibold"
                  : "text-muted-foreground hover:text-primary"
              }`}
            >
              {link.label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default SiteNav;
