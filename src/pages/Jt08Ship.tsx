import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useTestChecklist } from "@/hooks/useTestChecklist";
import { CheckCircle2, Lock } from "lucide-react";
import { toast } from "sonner";

const Jt08Ship = () => {
  const { checkedCount, total, allPassed } = useTestChecklist();
  const navigate = useNavigate();

  useEffect(() => {
    if (!allPassed) {
      toast.warning("Complete all checklist tests before accessing Ship.");
      navigate("/jt/07-test", { replace: true });
    }
  }, [allPassed, navigate]);

  if (!allPassed) {
    // Brief placeholder; user will be redirected to /jt/07-test
    return null;
  }

  return (
    <section className="px-s4 pt-s5 pb-s4 max-w-2xl mx-auto">
      <h1 className="font-serif text-4xl font-semibold text-foreground">Ready to Ship</h1>
      <p className="mt-s1 text-base text-muted-foreground prose-width">
        All quality checks are green. Your Job Notification Tracker is ready for handoff.
      </p>

      <Card className="mt-s4">
        <CardHeader>
          <CardTitle className="font-serif text-xl flex items-center gap-2">
            <CheckCircle2 className="h-5 w-5 text-success" />
            Ship Gate Unlocked
          </CardTitle>
          <CardDescription>
            All <span className="font-medium text-foreground">{checkedCount}</span> of{" "}
            <span className="font-medium text-foreground">{total}</span> tests have passed.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-s3">
          <div className="flex flex-wrap items-center gap-s2">
            <Badge variant="secondary" className="flex items-center gap-1">
              <Lock className="h-3.5 w-3.5 text-success" />
              Ship Lock Released
            </Badge>
            <p className="text-sm text-muted-foreground">
              The project has cleared the built-in checklist gate.
            </p>
          </div>

          <div className="space-y-s1 text-sm text-muted-foreground">
            <p>
              You can now confidently present this Job Notification Tracker as production-ready for the
              purposes of this exercise. All core flows&mdash;preferences, matching, saving, status
              tracking, and digest generation&mdash;have been explicitly verified.
            </p>
          </div>

          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => navigate("/proof")}
            className="mt-s1"
          >
            View Proof of Work
          </Button>
        </CardContent>
      </Card>
    </section>
  );
};

export default Jt08Ship;

