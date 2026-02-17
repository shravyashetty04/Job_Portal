import { useState } from "react";
import { jobs, Job } from "@/data/jobs";
import JobCard from "@/components/jobs/JobCard";
import JobDetailModal from "@/components/jobs/JobDetailModal";
import { useSavedJobs } from "@/hooks/useSavedJobs";
import { usePreferences } from "@/hooks/usePreferences";
import { computeMatchScore } from "@/lib/matchScore";
import { useJobStatus } from "@/hooks/useJobStatus";
import { Card, CardContent } from "@/components/ui/card";
import { Bookmark } from "lucide-react";

const Saved = () => {
  const [viewJob, setViewJob] = useState<Job | null>(null);
  const { savedIds, toggle, isSaved } = useSavedJobs();
  const { preferences, hasPreferences } = usePreferences();
  const { statusMap, setStatus } = useJobStatus();

  const savedJobs = jobs.filter((j) => savedIds.includes(j.id));

  return (
    <section className="px-s4 pt-s5 pb-s4">
      <h1 className="font-serif text-4xl font-semibold text-foreground">Saved Jobs</h1>
      <p className="mt-s1 text-base text-muted-foreground prose-width">
        {savedJobs.length} job{savedJobs.length !== 1 ? "s" : ""} bookmarked.
      </p>

      {savedJobs.length === 0 ? (
        <Card className="mt-s4">
          <CardContent className="flex flex-col items-center justify-center py-s5 text-center">
            <Bookmark className="h-10 w-10 text-muted-foreground/40 mb-s2" />
            <p className="font-serif text-xl font-medium text-foreground">No saved jobs yet.</p>
            <p className="mt-s1 text-sm text-muted-foreground max-w-sm">
              Bookmark jobs from the Dashboard to see them here.
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="mt-s3 grid gap-s2 sm:grid-cols-2 lg:grid-cols-3">
          {savedJobs.map((job) => (
            <JobCard
              key={job.id}
              job={job}
              isSaved={isSaved(job.id)}
              onToggleSave={toggle}
              onView={setViewJob}
              matchScore={hasPreferences ? computeMatchScore(job, preferences) : undefined}
              status={statusMap[job.id] ?? "Not Applied"}
              onStatusChange={setStatus}
            />
          ))}
        </div>
      )}

      <JobDetailModal job={viewJob} open={!!viewJob} onOpenChange={(o) => !o && setViewJob(null)} />
    </section>
  );
};

export default Saved;
