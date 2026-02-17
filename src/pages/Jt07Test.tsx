import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { useTestChecklist } from "@/hooks/useTestChecklist";
import { AlertTriangle, HelpCircle } from "lucide-react";

const Jt07Test = () => {
  const { items, state, checkedCount, total, allPassed, toggle, reset } = useTestChecklist();

  return (
    <section className="px-s4 pt-s5 pb-s4 max-w-2xl mx-auto">
      <h1 className="font-serif text-4xl font-semibold text-foreground">Job Tracker Test Checklist</h1>
      <p className="mt-s1 text-base text-muted-foreground prose-width">
        Verify critical behaviors before shipping your Job Notification Tracker.
      </p>

      <Card className="mt-s4">
        <CardHeader className="pb-s2">
          <CardTitle className="font-serif text-xl">Built-in Test Suite</CardTitle>
          <CardDescription>Track which behaviors have been manually verified.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-s3">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-foreground">
                Tests Passed: {checkedCount} / {total}
              </p>
              {!allPassed && (
                <p className="mt-0.5 flex items-center gap-1 text-xs text-warning">
                  <AlertTriangle className="h-3.5 w-3.5" />
                  Resolve all issues before shipping.
                </p>
              )}
            </div>
            <Button variant="outline" size="sm" onClick={reset}>
              Reset Test Status
            </Button>
          </div>

          <div className="space-y-s2">
            {items.map((item) => (
              <div
                key={item.id}
                className="flex items-start gap-s2 rounded-md border border-border/60 bg-muted/40 px-s2 py-1.5"
              >
                <Checkbox
                  id={item.id}
                  checked={state[item.id]}
                  onCheckedChange={() => toggle(item.id)}
                  className="mt-1"
                />
                <div className="flex-1 min-w-0">
                  <Label
                    htmlFor={item.id}
                    className="text-sm font-medium text-foreground cursor-pointer"
                  >
                    {item.label}
                  </Label>
                </div>
                <Tooltip>
                  <TooltipTrigger asChild>
                    <button
                      type="button"
                      className="ml-1 mt-0.5 text-muted-foreground hover:text-foreground"
                      aria-label={`How to test: ${item.label}`}
                    >
                      <HelpCircle className="h-4 w-4" />
                    </button>
                  </TooltipTrigger>
                  <TooltipContent className="max-w-xs text-xs leading-relaxed">
                    {item.howTo}
                  </TooltipContent>
                </Tooltip>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </section>
  );
};

export default Jt07Test;

