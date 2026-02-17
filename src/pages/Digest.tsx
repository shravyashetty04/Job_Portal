import { useState, useMemo, useCallback } from "react";
import { jobs, Job } from "@/data/jobs";
import { usePreferences } from "@/hooks/usePreferences";
import { useJobStatus, JobStatus } from "@/hooks/useJobStatus";
import { computeMatchScore } from "@/lib/matchScore";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import {
  Mail,
  Clock,
  Copy,
  ExternalLink,
  MapPin,
  Briefcase,
  Sparkles,
  AlertTriangle,
  SearchX,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

interface DigestJob {
  id: number;
  title: string;
  company: string;
  location: string;
  experience: string;
  matchScore: number;
  applyUrl: string;
}

interface StoredDigest {
  date: string;
  jobs: DigestJob[];
  generatedAt: string;
}

function getTodayKey(): string {
  const now = new Date();
  const yyyy = now.getFullYear();
  const mm = String(now.getMonth() + 1).padStart(2, "0");
  const dd = String(now.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
}

function getStorageKey(date: string): string {
  return `jobTrackerDigest_${date}`;
}

function loadDigest(date: string): StoredDigest | null {
  try {
    const raw = localStorage.getItem(getStorageKey(date));
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function saveDigest(digest: StoredDigest): void {
  localStorage.setItem(getStorageKey(digest.date), JSON.stringify(digest));
}

function formatDate(dateStr: string): string {
  const [y, m, d] = dateStr.split("-").map(Number);
  const date = new Date(y, m - 1, d);
  return date.toLocaleDateString("en-US", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function digestToPlainText(digest: StoredDigest): string {
  const lines = [
    `Top 10 Jobs For You — 9AM Digest`,
    `Date: ${formatDate(digest.date)}`,
    ``,
    ...digest.jobs.map(
      (j, i) =>
        `${i + 1}. ${j.title} at ${j.company}\n   Location: ${j.location} | Experience: ${j.experience} | Match: ${j.matchScore}%\n   Apply: ${j.applyUrl}`
    ),
    ``,
    `This digest was generated based on your preferences.`,
    `Demo Mode: Daily 9AM trigger simulated manually.`,
  ];
  return lines.join("\n");
}

const Digest = () => {
  const { preferences, hasPreferences } = usePreferences();
  const navigate = useNavigate();
  const today = getTodayKey();
  const { historyMap } = useJobStatus();

  const [digest, setDigest] = useState<StoredDigest | null>(() => loadDigest(today));

  const canGenerate = hasPreferences;

  const generateDigest = useCallback(() => {
    // Check if already exists for today
    const existing = loadDigest(today);
    if (existing) {
      setDigest(existing);
      toast.info("Today's digest already exists. Loaded from storage.");
      return;
    }

    // Compute scores and sort
    const scored = jobs.map((job) => ({
      job,
      matchScore: computeMatchScore(job, preferences),
    }));

    // Sort by matchScore desc, then postedDaysAgo asc
    scored.sort((a, b) => {
      if (b.matchScore !== a.matchScore) return b.matchScore - a.matchScore;
      return a.job.postedDaysAgo - b.job.postedDaysAgo;
    });

    const top10 = scored.slice(0, 10);

    const newDigest: StoredDigest = {
      date: today,
      generatedAt: new Date().toISOString(),
      jobs: top10.map(({ job, matchScore }) => ({
        id: job.id,
        title: job.title,
        company: job.company,
        location: job.location,
        experience: job.experience,
        matchScore,
        applyUrl: job.applyUrl,
      })),
    };

    saveDigest(newDigest);
    setDigest(newDigest);
    toast.success("Digest generated and saved!");
  }, [today, preferences]);

  const copyToClipboard = useCallback(() => {
    if (!digest) return;
    navigator.clipboard
      .writeText(digestToPlainText(digest))
      .then(() => toast.success("Digest copied to clipboard!"))
      .catch(() => toast.error("Failed to copy."));
  }, [digest]);

  const createEmailDraft = useCallback(() => {
    if (!digest) return;
    const subject = encodeURIComponent("My 9AM Job Digest");
    const body = encodeURIComponent(digestToPlainText(digest));
    window.open(`mailto:?subject=${subject}&body=${body}`, "_self");
  }, [digest]);

  const recentStatusUpdates = useMemo(() => {
    const entries = Object.entries(historyMap);
    if (!entries.length) return [];

    const withJobs = entries
      .map(([idStr, meta]) => {
        const jobId = Number(idStr);
        if (Number.isNaN(jobId)) return null;
        const job = jobs.find((j) => j.id === jobId);
        if (!job) return null;
        return {
          job,
          status: meta.status as JobStatus,
          updatedAt: meta.updatedAt,
        };
      })
      .filter((v): v is { job: Job; status: JobStatus; updatedAt: string } => v !== null);

    withJobs.sort(
      (a, b) =>
        new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime(),
    );

    return withJobs.slice(0, 10);
  }, [historyMap]);

  // No preferences state
  if (!canGenerate) {
    return (
      <section className="px-s4 pt-s5 pb-s4">
        <h1 className="font-serif text-4xl font-semibold text-foreground">Daily Digest</h1>
        <p className="mt-s1 text-base text-muted-foreground prose-width">
          A curated summary of your top matches, delivered every morning.
        </p>
        <Card className="mt-s4 border-warning/30 bg-warning/5">
          <CardContent className="flex flex-col items-center justify-center py-s5 text-center">
            <AlertTriangle className="h-10 w-10 text-warning mb-s2" />
            <p className="font-serif text-xl font-medium text-foreground">
              Set preferences to generate a personalized digest.
            </p>
            <p className="mt-s1 text-sm text-muted-foreground max-w-sm">
              Head to Settings to configure your role keywords, skills, and location preferences.
            </p>
            <Button variant="outline" className="mt-s3" onClick={() => navigate("/settings")}>
              Go to Settings
            </Button>
          </CardContent>
        </Card>
      </section>
    );
  }

  return (
    <section className="px-s4 pt-s5 pb-s4">
      <h1 className="font-serif text-4xl font-semibold text-foreground">Daily Digest</h1>
      <p className="mt-s1 text-base text-muted-foreground prose-width">
        A curated summary of your top matches, delivered every morning.
      </p>

      {/* Generate Button */}
      <div className="mt-s3 flex flex-wrap items-center gap-s2">
        <Button onClick={generateDigest} size="lg">
          <Sparkles className="h-4 w-4 mr-2" />
          Generate Today's 9AM Digest (Simulated)
        </Button>
      </div>

      {/* Digest Content */}
      {digest ? (
        <div className="mt-s4">
          {/* Email-style card */}
          <div className="bg-digest rounded-lg p-s3 md:p-s4">
            <Card className="max-w-2xl mx-auto shadow-lg">
              <CardContent className="p-0">
                {/* Header */}
                <div className="border-b border-border px-s3 py-s3 md:px-s4">
                  <div className="flex items-center gap-2 text-primary">
                    <Mail className="h-5 w-5" />
                    <span className="text-xs font-medium uppercase tracking-wider">
                      9AM Digest
                    </span>
                  </div>
                  <h2 className="font-serif text-2xl font-semibold text-foreground mt-s1">
                    Top 10 Jobs For You
                  </h2>
                  <p className="text-sm text-muted-foreground mt-1 flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" />
                    {formatDate(digest.date)}
                  </p>
                </div>

                {/* Job List */}
                <div className="divide-y divide-border">
                  {digest.jobs.map((job, index) => (
                    <div
                      key={job.id}
                      className="px-s3 py-s2 md:px-s4 hover:bg-muted/50 transition-colors"
                    >
                      <div className="flex items-start justify-between gap-s2">
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="text-xs font-medium text-muted-foreground w-5 shrink-0">
                              {index + 1}.
                            </span>
                            <h3 className="font-serif text-base font-medium text-foreground truncate">
                              {job.title}
                            </h3>
                          </div>
                          <div className="ml-7">
                            <p className="text-sm text-muted-foreground">{job.company}</p>
                            <div className="flex flex-wrap items-center gap-2 mt-1 text-xs text-muted-foreground">
                              <span className="flex items-center gap-0.5">
                                <MapPin className="h-3 w-3" />
                                {job.location}
                              </span>
                              <span className="flex items-center gap-0.5">
                                <Briefcase className="h-3 w-3" />
                                {job.experience}
                              </span>
                              <Badge
                                variant={job.matchScore >= 60 ? "default" : "secondary"}
                                className="text-xs"
                              >
                                {job.matchScore}% match
                              </Badge>
                            </div>
                          </div>
                        </div>
                        <Button
                          variant="outline"
                          size="sm"
                          className="shrink-0 mt-1"
                          asChild
                        >
                          <a
                            href={job.applyUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                          >
                            Apply
                            <ExternalLink className="ml-1 h-3 w-3" />
                          </a>
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Footer */}
                <div className="border-t border-border px-s3 py-s3 md:px-s4">
                  <p className="text-xs text-muted-foreground text-center italic">
                    This digest was generated based on your preferences.
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Action Buttons */}
          <div className="mt-s3 flex flex-wrap gap-s2">
            <Button variant="outline" onClick={copyToClipboard}>
              <Copy className="h-4 w-4 mr-2" />
              Copy Digest to Clipboard
            </Button>
            <Button variant="outline" onClick={createEmailDraft}>
              <Mail className="h-4 w-4 mr-2" />
              Create Email Draft
            </Button>
          </div>

          {/* Simulation Note */}
          <p className="mt-s3 text-xs text-muted-foreground/60 italic">
            Demo Mode: Daily 9AM trigger simulated manually.
          </p>
        </div>
      ) : (
        <Card className="mt-s4">
          <CardContent className="flex flex-col items-center justify-center py-s5 text-center">
            <SearchX className="h-10 w-10 text-muted-foreground/40 mb-s2" />
            <p className="font-serif text-xl font-medium text-foreground">
              No matching roles today. Check again tomorrow.
            </p>
            <p className="mt-s1 text-sm text-muted-foreground max-w-sm">
              Click the button above to generate your first digest.
            </p>
          </CardContent>
        </Card>
      )}

      {/* Recent Status Updates */}
      <div className="mt-s5">
        <h2 className="font-serif text-2xl font-semibold text-foreground">
          Recent Status Updates
        </h2>
        <p className="mt-1 text-sm text-muted-foreground prose-width">
          Latest changes to your tracked jobs.
        </p>

        {recentStatusUpdates.length === 0 ? (
          <Card className="mt-s3">
            <CardContent className="py-s3 text-sm text-muted-foreground">
              No status changes yet. Update statuses from your Dashboard or Saved jobs.
            </CardContent>
          </Card>
        ) : (
          <Card className="mt-s3">
            <CardContent className="p-0 divide-y divide-border">
              {recentStatusUpdates.map(({ job, status, updatedAt }) => (
                <div
                  key={job.id}
                  className="flex items-center justify-between gap-s2 px-s3 py-s2"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-foreground truncate">
                      {job.title}
                    </p>
                    <p className="text-xs text-muted-foreground truncate">
                      {job.company}
                    </p>
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <Badge
                      variant="outline"
                      className={`text-xs ${
                        status === "Applied"
                          ? "bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-500/10 dark:text-blue-200 dark:border-blue-500/40"
                          : status === "Rejected"
                          ? "bg-red-50 text-red-700 border-red-200 dark:bg-red-500/10 dark:text-red-200 dark:border-red-500/40"
                          : status === "Selected"
                          ? "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-200 dark:border-emerald-500/40"
                          : "bg-secondary text-secondary-foreground border-transparent"
                      }`}
                    >
                      {status}
                    </Badge>
                    <span className="text-[11px] text-muted-foreground">
                      {new Date(updatedAt).toLocaleString(undefined, {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                        hour: "2-digit",
                        minute: "2-digit",
                      })}
                    </span>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        )}
      </div>
    </section>
  );
};

export default Digest;
