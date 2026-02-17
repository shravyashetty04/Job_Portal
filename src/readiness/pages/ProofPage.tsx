import { useState, useEffect, useCallback } from "react";
import {
  CheckCircle2,
  Circle,
  Link as LinkIcon,
  Copy,
  Rocket,
  ShieldCheck,
  AlertCircle,
  ExternalLink,
} from "lucide-react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { toast } from "@/hooks/use-toast";
import {
  BUILD_STEPS,
  QUALITY_CHECKLIST,
  getStepsStatus,
  toggleStep,
  getChecklistStatus,
  toggleChecklist,
  getProofLinks,
  saveProofLinks,
  isValidUrl,
  isShipped,
  generateSubmissionText,
  type StepStatus,
  type ChecklistStatus,
  type ProofLinks,
} from "../lib/proofSystem";

export default function ProofPage() {
  const [steps, setSteps] = useState<StepStatus>({});
  const [checklist, setChecklist] = useState<ChecklistStatus>({});
  const [links, setLinks] = useState<ProofLinks>({ lovableProject: "", githubRepo: "", deployedUrl: "" });
  const [linkErrors, setLinkErrors] = useState<Partial<Record<keyof ProofLinks, string>>>({});
  const [shipped, setShipped] = useState(false);

  useEffect(() => {
    setSteps(getStepsStatus());
    setChecklist(getChecklistStatus());
    setLinks(getProofLinks());
  }, []);

  useEffect(() => {
    setShipped(isShipped());
  }, [steps, checklist, links]);

  const handleToggleStep = useCallback((id: string) => {
    const updated = toggleStep(id);
    setSteps({ ...updated });
  }, []);

  const handleToggleChecklist = useCallback((id: string) => {
    const updated = toggleChecklist(id);
    setChecklist({ ...updated });
  }, []);

  const handleLinkChange = useCallback((field: keyof ProofLinks, value: string) => {
    const updated = { ...links, [field]: value };
    setLinks(updated);
    saveProofLinks(updated);

    if (value.trim() && !isValidUrl(value)) {
      setLinkErrors((prev) => ({ ...prev, [field]: "Please enter a valid URL (https://...)" }));
    } else {
      setLinkErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
  }, [links]);

  const completedSteps = BUILD_STEPS.filter((s) => steps[s.id]).length;
  const completedChecklist = QUALITY_CHECKLIST.filter((c) => checklist[c.id]).length;
  const validLinks = [links.lovableProject, links.githubRepo, links.deployedUrl].filter(isValidUrl).length;

  const handleCopySubmission = () => {
    if (!isValidUrl(links.lovableProject) || !isValidUrl(links.githubRepo) || !isValidUrl(links.deployedUrl)) {
      toast({ title: "Missing links", description: "Please provide all 3 valid URLs before copying." });
      return;
    }
    const text = generateSubmissionText(links);
    navigator.clipboard.writeText(text);
    toast({ title: "Copied!", description: "Final submission text copied to clipboard." });
  };

  const linkFields: { key: keyof ProofLinks; label: string; placeholder: string }[] = [
    { key: "lovableProject", label: "Lovable Project Link", placeholder: "https://lovable.dev/projects/..." },
    { key: "githubRepo", label: "GitHub Repository Link", placeholder: "https://github.com/username/repo" },
    { key: "deployedUrl", label: "Deployed URL", placeholder: "https://your-app.lovable.app" },
  ];

  return (
    <div className="space-y-6 max-w-3xl mx-auto">
      {/* Status Badge */}
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-foreground">Proof & Submission</h1>
        <div
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold border ${
            shipped
              ? "bg-success/10 border-success text-success"
              : "bg-warning/10 border-warning text-warning"
          }`}
        >
          {shipped ? <Rocket className="w-4 h-4" /> : <AlertCircle className="w-4 h-4" />}
          {shipped ? "Shipped" : "In Progress"}
        </div>
      </div>

      {/* Shipped completion message */}
      {shipped && (
        <Card className="border-success/30 bg-success/5">
          <CardContent className="pt-6">
            <div className="text-center space-y-3">
              <ShieldCheck className="w-12 h-12 text-success mx-auto" />
              <div className="space-y-1">
                <p className="text-lg font-bold text-foreground">You built a real product.</p>
                <p className="text-sm text-muted-foreground">Not a tutorial. Not a clone.</p>
                <p className="text-sm text-muted-foreground">A structured tool that solves a real problem.</p>
                <p className="text-sm font-semibold text-primary mt-2">This is your proof of work.</p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Progress Summary */}
      <div className="grid grid-cols-3 gap-3">
        <div className="rounded-lg border border-border bg-card p-4 text-center">
          <p className="text-2xl font-bold text-foreground">{completedSteps}/8</p>
          <p className="text-xs text-muted-foreground mt-1">Steps</p>
        </div>
        <div className="rounded-lg border border-border bg-card p-4 text-center">
          <p className="text-2xl font-bold text-foreground">{completedChecklist}/10</p>
          <p className="text-xs text-muted-foreground mt-1">Checklist</p>
        </div>
        <div className="rounded-lg border border-border bg-card p-4 text-center">
          <p className="text-2xl font-bold text-foreground">{validLinks}/3</p>
          <p className="text-xs text-muted-foreground mt-1">Links</p>
        </div>
      </div>

      {/* A) Step Completion Overview */}
      <Card>
        <CardHeader>
          <CardTitle>Step Completion Overview</CardTitle>
          <CardDescription>Mark each build step as completed.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {BUILD_STEPS.map((step) => {
              const done = !!steps[step.id];
              return (
                <button
                  key={step.id}
                  onClick={() => handleToggleStep(step.id)}
                  className={`w-full flex items-start gap-3 p-3 rounded-lg border text-left transition-all ${
                    done
                      ? "border-success/40 bg-success/5"
                      : "border-border bg-card hover:bg-secondary"
                  }`}
                >
                  {done ? (
                    <CheckCircle2 className="w-5 h-5 text-success shrink-0 mt-0.5" />
                  ) : (
                    <Circle className="w-5 h-5 text-muted-foreground shrink-0 mt-0.5" />
                  )}
                  <div>
                    <p className={`text-sm font-medium ${done ? "text-foreground" : "text-foreground"}`}>
                      {step.title}
                    </p>
                    <p className="text-xs text-muted-foreground mt-0.5">{step.description}</p>
                  </div>
                  <span
                    className={`ml-auto shrink-0 text-xs font-medium px-2 py-0.5 rounded-full ${
                      done
                        ? "bg-success/10 text-success"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {done ? "Completed" : "Pending"}
                  </span>
                </button>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Quality Checklist */}
      <Card>
        <CardHeader>
          <CardTitle>Quality Checklist</CardTitle>
          <CardDescription>Verify all 10 quality requirements are met.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {QUALITY_CHECKLIST.map((item) => {
              const done = !!checklist[item.id];
              return (
                <button
                  key={item.id}
                  onClick={() => handleToggleChecklist(item.id)}
                  className={`w-full flex items-center gap-3 p-3 rounded-lg border text-left transition-all ${
                    done
                      ? "border-success/40 bg-success/5"
                      : "border-border bg-card hover:bg-secondary"
                  }`}
                >
                  {done ? (
                    <CheckCircle2 className="w-4 h-4 text-success shrink-0" />
                  ) : (
                    <Circle className="w-4 h-4 text-muted-foreground shrink-0" />
                  )}
                  <span className="text-sm text-foreground">{item.label}</span>
                </button>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* B) Artifact Inputs */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <LinkIcon className="w-5 h-5 text-primary" />
            Artifact Links
          </CardTitle>
          <CardDescription>All 3 links required for Shipped status.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {linkFields.map(({ key, label, placeholder }) => (
              <div key={key}>
                <label className="block text-sm font-medium text-foreground mb-1.5">
                  {label} <span className="text-destructive">*</span>
                </label>
                <div className="relative">
                  <input
                    type="url"
                    value={links[key]}
                    onChange={(e) => handleLinkChange(key, e.target.value)}
                    placeholder={placeholder}
                    className="w-full px-3 py-2.5 rounded-lg border border-border bg-card text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring pr-10"
                    maxLength={500}
                  />
                  {isValidUrl(links[key]) && (
                    <a
                      href={links[key]}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-primary hover:text-primary-hover"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                </div>
                {linkErrors[key] && (
                  <p className="text-xs text-destructive mt-1">{linkErrors[key]}</p>
                )}
                {links[key].trim() && isValidUrl(links[key]) && (
                  <p className="text-xs text-success mt-1">✓ Valid URL</p>
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Copy Final Submission */}
      <Card>
        <CardHeader>
          <CardTitle>Final Submission Export</CardTitle>
          <CardDescription>Copy the formatted submission text to clipboard.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="p-4 rounded-lg bg-secondary border border-border mb-4">
            <pre className="text-xs text-muted-foreground whitespace-pre-wrap font-mono leading-relaxed">
              {generateSubmissionText({
                lovableProject: links.lovableProject || "{pending}",
                githubRepo: links.githubRepo || "{pending}",
                deployedUrl: links.deployedUrl || "{pending}",
              })}
            </pre>
          </div>
          <button
            onClick={handleCopySubmission}
            className="inline-flex items-center gap-2 px-6 py-2.5 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:bg-primary-hover transition-colors"
          >
            <Copy className="w-4 h-4" />
            Copy Final Submission
          </button>
        </CardContent>
      </Card>
    </div>
  );
}
