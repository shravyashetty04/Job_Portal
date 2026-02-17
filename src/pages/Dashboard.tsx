import { useState, useMemo } from "react";
import { jobs, Job } from "@/data/jobs";
import JobCard from "@/components/jobs/JobCard";
import JobDetailModal from "@/components/jobs/JobDetailModal";
import FilterBar, { Filters } from "@/components/jobs/FilterBar";
import { useSavedJobs } from "@/hooks/useSavedJobs";
import { usePreferences } from "@/hooks/usePreferences";
import { useJobStatus } from "@/hooks/useJobStatus";
import { computeMatchScore } from "@/lib/matchScore";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Card, CardContent } from "@/components/ui/card";
import { AlertTriangle, SlidersHorizontal, SearchX } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router-dom";

const defaultFilters: Filters = {
  keyword: "",
  location: "all",
  mode: "all",
  experience: "all",
  source: "all",
  sort: "latest",
  status: "all",
};

function extractSalaryNum(s: string): number {
  const match = s.match(/(\d+)/);
  return match ? parseInt(match[1], 10) : 0;
}

const Dashboard = () => {
  const [filters, setFilters] = useState<Filters>(defaultFilters);
  const [viewJob, setViewJob] = useState<Job | null>(null);
  const [matchOnly, setMatchOnly] = useState(false);
  const { toggle, isSaved } = useSavedJobs();
  const { preferences, hasPreferences } = usePreferences();
  const { statusMap, setStatus } = useJobStatus();
  const navigate = useNavigate();

  const scored = useMemo(() => {
    return jobs.map((job) => ({
      job,
      matchScore: hasPreferences ? computeMatchScore(job, preferences) : 0,
    }));
  }, [preferences, hasPreferences]);

  const filtered = useMemo(() => {
    let result = [...scored];

    if (filters.keyword) {
      const kw = filters.keyword.toLowerCase();
      result = result.filter(
        (r) =>
          r.job.title.toLowerCase().includes(kw) ||
          r.job.company.toLowerCase().includes(kw)
      );
    }
    if (filters.location !== "all") result = result.filter((r) => r.job.location === filters.location);
    if (filters.mode !== "all") result = result.filter((r) => r.job.mode === filters.mode);
    if (filters.experience !== "all") result = result.filter((r) => r.job.experience === filters.experience);
    if (filters.source !== "all") result = result.filter((r) => r.job.source === filters.source);

    if (filters.status !== "all") {
      result = result.filter(
        (r) => (statusMap[r.job.id] ?? "Not Applied") === filters.status,
      );
    }

    if (matchOnly && hasPreferences) {
      result = result.filter((r) => r.matchScore >= preferences.minMatchScore);
    }

    if (filters.sort === "latest") {
      result.sort((a, b) => a.job.postedDaysAgo - b.job.postedDaysAgo);
    } else if (filters.sort === "oldest") {
      result.sort((a, b) => b.job.postedDaysAgo - a.job.postedDaysAgo);
    } else if (filters.sort === "matchScore") {
      result.sort((a, b) => b.matchScore - a.matchScore);
    } else if (filters.sort === "salary") {
      result.sort((a, b) => extractSalaryNum(b.job.salaryRange) - extractSalaryNum(a.job.salaryRange));
    }

    return result;
  }, [filters, scored, matchOnly, hasPreferences, preferences.minMatchScore, statusMap]);

  return (
    <section className="px-s4 pt-s5 pb-s4">
      <h1 className="font-serif text-4xl font-semibold text-foreground">Dashboard</h1>
      <p className="mt-s1 text-base text-muted-foreground prose-width">
        {filtered.length} job{filtered.length !== 1 ? "s" : ""} found across all sources.
      </p>

      {!hasPreferences && (
        <Card className="mt-s3 border-warning/30 bg-warning/5">
          <CardContent className="flex items-center gap-s2 py-s2 px-s3">
            <AlertTriangle className="h-5 w-5 text-warning shrink-0" />
            <p className="text-sm text-foreground/80 flex-1">
              Set your preferences to activate intelligent matching.
            </p>
            <Button variant="outline" size="sm" onClick={() => navigate("/settings")} className="shrink-0">
              <SlidersHorizontal className="h-3.5 w-3.5 mr-1" /> Set Preferences
            </Button>
          </CardContent>
        </Card>
      )}

      <div className="mt-s3">
        <FilterBar filters={filters} onChange={setFilters} />
      </div>

      {hasPreferences && (
        <div className="mt-s2 flex items-center gap-2">
          <Switch id="match-toggle" checked={matchOnly} onCheckedChange={setMatchOnly} />
          <Label htmlFor="match-toggle" className="text-sm text-muted-foreground cursor-pointer">
            Show only jobs above my threshold ({preferences.minMatchScore}%)
          </Label>
        </div>
      )}

      <div className="mt-s3 grid gap-s2 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map(({ job, matchScore }) => (
          <JobCard
            key={job.id}
            job={job}
            isSaved={isSaved(job.id)}
            onToggleSave={toggle}
            onView={setViewJob}
            matchScore={hasPreferences ? matchScore : undefined}
              status={statusMap[job.id] ?? "Not Applied"}
              onStatusChange={setStatus}
          />
        ))}
      </div>

      {filtered.length === 0 && (
        <Card className="mt-s4">
          <CardContent className="flex flex-col items-center justify-center py-s5 text-center">
            <SearchX className="h-10 w-10 text-muted-foreground/40 mb-s2" />
            <p className="font-serif text-xl font-medium text-foreground">No roles match your criteria.</p>
            <p className="mt-s1 text-sm text-muted-foreground max-w-sm">
              Adjust filters or lower your match threshold in Settings.
            </p>
          </CardContent>
        </Card>
      )}

      <JobDetailModal job={viewJob} open={!!viewJob} onOpenChange={(o) => !o && setViewJob(null)} />
    </section>
  );
};

export default Dashboard;
