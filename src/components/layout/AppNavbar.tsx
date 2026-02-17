import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";

const navItems = [
  { label: "Home", path: "/" },
  { label: "Dashboard", path: "/jobs/dashboard" },
  { label: "Saved", path: "/jobs/saved" },
  { label: "Digest", path: "/jobs/digest" },
  { label: "Settings", path: "/jobs/settings" },
  { label: "Proof", path: "/jobs/proof" },
];

const AppNavbar = () => {
  const { pathname } = useLocation();

  return (
    <nav className="border-b border-border bg-card px-s4 py-s2">
      <div className="flex items-center gap-s3">
        <Link to="/" className="font-serif text-lg font-semibold text-foreground">
          JobTracker
        </Link>
        <div className="flex items-center gap-1">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={cn(
                "rounded-md px-3 py-1.5 text-sm font-medium transition-colors",
                pathname === item.path
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:text-foreground hover:bg-secondary"
              )}
            >
              {item.label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default AppNavbar;
