import { useMemo, useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useTestChecklist } from "@/hooks/useTestChecklist";
import { useSubmissionArtifacts } from "@/hooks/useSubmissionArtifacts";
import { CheckCircle2, Clipboard, ExternalLink, Info, Loader2 } from "lucide-react";
import { toast } from "sonner";

type ProjectStatus = "Not Started" | "In Progress" | "Shipped";

function isValidUrl(value: string): boolean {
  if (!value) return false;
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch {
    return false;
  }
}

const JtProof = () => {
  const { checkedCount, total, allPassed } = useTestChecklist();
  const { artifacts, setArtifact } = useSubmissionArtifacts();
  const [form, setForm] = useState(artifacts);
  const [errors, setErrors] = useState<Partial<Record<keyof typeof artifacts, string>>>({});
  const [copying, setCopying] = useState(false);

  const hasAllLinks = useMemo(
    () =>
      isValidUrl(artifacts.lovableUrl) &&
      isValidUrl(artifacts.githubUrl) &&
      isValidUrl(artifacts.liveUrl),
    [artifacts],
  );

  const projectStatus: ProjectStatus = useMemo(() => {
    if (!hasAllLinks && !allPassed) {
      return "Not Started";
    }
    if (hasAllLinks && allPassed) {
      return "Shipped";
    }
    return "In Progress";
  }, [hasAllLinks, allPassed]);

  const handleChange = (key: keyof typeof artifacts, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
  };

  const handleBlur = (key: keyof typeof artifacts) => {
    const value = form[key];
    if (!value) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
      setArtifact(key, "");
      return;
    }

    if (!isValidUrl(value)) {
      setErrors((prev) => ({ ...prev, [key]: "Enter a valid URL starting with http or https." }));
      return;
    }

    setErrors((prev) => ({ ...prev, [key]: undefined }));
    setArtifact(key, value);
  };

  const handleCopy = async () => {
    const lovable = artifacts.lovableUrl || form.lovableUrl;
    const github = artifacts.githubUrl || form.githubUrl;
    const live = artifacts.liveUrl || form.liveUrl;

    const submission = [
      "------------------------------------------",
      "Job Notification Tracker — Final Submission",
      "",
      `Lovable Project:`,
      lovable || "(not provided)",
      "",
      `GitHub Repository:`,
      github || "(not provided)",
      "",
      `Live Deployment:`,
      live || "(not provided)",
      "",
      "Core Features:",
      "- Intelligent match scoring",
      "- Daily digest simulation",
      "- Status tracking",
      "- Test checklist enforced",
      "------------------------------------------",
    ].join("\n");

    try {
      setCopying(true);
      await navigator.clipboard.writeText(submission);
      toast.success("Final submission copied to clipboard.");
    } catch {
      toast.error("Failed to copy submission. Please try again.");
    } finally {
      setCopying(false);
    }
  };

  const steps = [
    { id: 1, label: "Preferences & Settings", completed: true },
    { id: 2, label: "Dashboard & Filters", completed: true },
    { id: 3, label: "Saved Jobs Management", completed: true },
    { id: 4, label: "Daily Digest Engine", completed: true },
    { id: 5, label: "Status Tracking", completed: true },
    { id: 6, label: "Test Checklist", completed: allPassed },
    { id: 7, label: "Ship Gate", completed: allPassed },
    { id: 8, label: "Proof & Submission", completed: hasAllLinks && allPassed },
  ];

  const statusBadgeVariant =
    projectStatus === "Shipped"
      ? "default"
      : projectStatus === "In Progress"
      ? "secondary"
      : "outline";

  return (
    <section className="px-s4 pt-s5 pb-s4 max-w-3xl mx-auto">
      <header className="flex flex-col gap-s1">
        <p className="text-sm font-medium text-muted-foreground uppercase tracking-[0.16em]">
          Project 1
        </p>
        <div className="flex flex-wrap items-center gap-s2">
          <h1 className="font-serif text-4xl font-semibold text-foreground">
            Job Notification Tracker
          </h1>
          <Badge variant={statusBadgeVariant as any} className="ml-auto flex items-center gap-1">
            {projectStatus === "Shipped" && <CheckCircle2 className="h-3.5 w-3.5" />}
            {projectStatus}
          </Badge>
        </div>
        {projectStatus === "Shipped" && (
          <p className="text-sm text-muted-foreground">
            Project 1 Shipped Successfully.
          </p>
        )}
      </header>

      {/* Step Completion Summary */}
      <Card className="mt-s4">
        <CardHeader className="pb-s2">
          <CardTitle className="font-serif text-xl">Step Completion Summary</CardTitle>
          <CardDescription>
            High-level view of the 8 steps that make up Project 1.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-s2">
          <ul className="space-y-1.5">
            {steps.map((step) => (
              <li key={step.id} className="flex items-center gap-s2">
                <span className="text-xs text-muted-foreground w-6 shrink-0">
                  {step.id.toString().padStart(2, "0")}
                </span>
                <div className="flex-1 flex items-center justify-between gap-s2">
                  <span className="text-sm text-foreground">{step.label}</span>
                  <Badge
                    variant={step.completed ? "secondary" : "outline"}
                    className={step.completed ? "text-xs" : "text-xs opacity-80"}
                  >
                    {step.completed ? "Completed" : "Pending"}
                  </Badge>
                </div>
              </li>
            ))}
          </ul>
          <p className="mt-s1 flex items-center gap-1 text-xs text-muted-foreground">
            <Info className="h-3.5 w-3.5" />
            Project 1 is only considered shipped when all tests pass and all submission links are
            provided.
          </p>
        </CardContent>
      </Card>

      {/* Artifact Collection Inputs */}
      <Card className="mt-s4">
        <CardHeader className="pb-s2">
          <CardTitle className="font-serif text-xl">Artifact Collection</CardTitle>
          <CardDescription>
            Capture final links needed for review and deployment verification.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-s3">
          <div className="space-y-s1">
            <Label htmlFor="lovableUrl">Lovable Project Link</Label>
            <Input
              id="lovableUrl"
              type="url"
              placeholder="https://lovable.dev/projects/..."
              value={form.lovableUrl}
              onChange={(e) => handleChange("lovableUrl", e.target.value)}
              onBlur={() => handleBlur("lovableUrl")}
            />
            {errors.lovableUrl && (
              <p className="text-xs text-destructive mt-0.5">{errors.lovableUrl}</p>
            )}
          </div>

          <div className="space-y-s1">
            <Label htmlFor="githubUrl">GitHub Repository Link</Label>
            <Input
              id="githubUrl"
              type="url"
              placeholder="https://github.com/username/repo"
              value={form.githubUrl}
              onChange={(e) => handleChange("githubUrl", e.target.value)}
              onBlur={() => handleBlur("githubUrl")}
            />
            {errors.githubUrl && (
              <p className="text-xs text-destructive mt-0.5">{errors.githubUrl}</p>
            )}
          </div>

          <div className="space-y-s1">
            <Label htmlFor="liveUrl">Live Deployment URL</Label>
            <Input
              id="liveUrl"
              type="url"
              placeholder="https://your-deployment-url.com"
              value={form.liveUrl}
              onChange={(e) => handleChange("liveUrl", e.target.value)}
              onBlur={() => handleBlur("liveUrl")}
            />
            {errors.liveUrl && (
              <p className="text-xs text-destructive mt-0.5">{errors.liveUrl}</p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-s2 pt-s2 border-t border-border/60">
            <Button type="button" size="sm" variant="outline" onClick={handleCopy} disabled={copying}>
              {copying ? (
                <>
                  <Loader2 className="h-3.5 w-3.5 mr-2 animate-spin" />
                  Copying...
                </>
              ) : (
                <>
                  <Clipboard className="h-3.5 w-3.5 mr-2" />
                  Copy Final Submission
                </>
              )}
            </Button>
            {hasAllLinks ? (
              <span className="flex items-center gap-1 text-xs text-muted-foreground">
                <CheckCircle2 className="h-3.5 w-3.5 text-success" />
                All links captured. Ready for review.
              </span>
            ) : (
              <span className="flex items-center gap-1 text-xs text-muted-foreground">
                <ExternalLink className="h-3.5 w-3.5" />
                Provide all three links to complete Project 1.
              </span>
            )}
          </div>
        </CardContent>
      </Card>
    </section>
  );
};

export default JtProof;

