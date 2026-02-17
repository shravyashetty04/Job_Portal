import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import { Briefcase, Target, FileText } from "lucide-react";

// Job Portal: Jobs + Readiness + AI Resume (design5, readiness-booster, Ai_Resume)
const platformSections = [
  { label: "Jobs", path: "/", icon: Briefcase },
  { label: "Readiness", path: "/readiness", icon: Target },
  { label: "Resume", path: "/resume", icon: FileText },
];

export default function PlatformNavbar() {
  const { pathname } = useLocation();

  const isActive = (path: string) => {
    if (path === "/") return pathname === "/" || pathname.startsWith("/jobs");
    return pathname.startsWith(path);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/80">
      <div className="flex h-14 items-center px-4 md:px-6">
        <Link
          to="/"
          className="flex items-center gap-2 font-serif text-lg font-semibold text-foreground md:text-xl"
        >
          <Briefcase className="h-5 w-5 text-primary" />
          <span>Job Portal</span>
        </Link>
        <nav className="ml-8 flex items-center gap-1">
          {platformSections.map(({ label, path, icon: Icon }) => (
            <Link
              key={path}
              to={path}
              className={cn(
                "flex items-center gap-2 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                isActive(path)
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-secondary hover:text-foreground"
              )}
            >
              <Icon className="h-4 w-4" />
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
