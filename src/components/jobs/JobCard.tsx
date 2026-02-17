import { Job } from "@/data/jobs";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import { JobStatus } from "@/hooks/useJobStatus";
import { Bookmark, BookmarkCheck, MapPin, Briefcase, Clock } from "lucide-react";

interface JobCardProps {
  job: Job;
  isSaved: boolean;
  onToggleSave: (id: number) => void;
  onView: (job: Job) => void;
  matchScore?: number;
  status?: JobStatus;
  onStatusChange?: (id: number, status: JobStatus) => void;
}

function getStatusBadgeClass(status: JobStatus) {
  switch (status) {
    case "Applied":
      return "bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-500/10 dark:text-blue-200 dark:border-blue-500/40";
    case "Rejected":
      return "bg-red-50 text-red-700 border-red-200 dark:bg-red-500/10 dark:text-red-200 dark:border-red-500/40";
    case "Selected":
      return "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-200 dark:border-emerald-500/40";
    case "Not Applied":
    default:
      return "bg-secondary text-secondary-foreground border-transparent";
  }
}

const JobCard = ({
  job,
  isSaved,
  onToggleSave,
  onView,
  matchScore,
  status = "Not Applied",
  onStatusChange,
}: JobCardProps) => {
  return (
    <Card className="group cursor-pointer transition-shadow hover:shadow-md" onClick={() => onView(job)}>
      <CardContent className="p-s3">
        <div className="flex items-start justify-between gap-2">
          <div className="flex-1 min-w-0">
            <h3 className="font-serif text-lg font-medium text-foreground leading-snug truncate">
              {job.title}
            </h3>
            <p className="text-sm text-muted-foreground mt-0.5">{job.company}</p>
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="shrink-0 h-8 w-8"
            onClick={(e) => {
              e.stopPropagation();
              onToggleSave(job.id);
            }}
          >
            {isSaved ? (
              <BookmarkCheck className="h-4 w-4 text-primary" />
            ) : (
              <Bookmark className="h-4 w-4 text-muted-foreground" />
            )}
          </Button>
        </div>

        <div className="mt-s2 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
          <span className="flex items-center gap-1">
            <MapPin className="h-3 w-3" /> {job.location}
          </span>
          <span className="flex items-center gap-1">
            <Briefcase className="h-3 w-3" /> {job.mode}
          </span>
          <span className="flex items-center gap-1">
            <Clock className="h-3 w-3" /> {job.postedDaysAgo === 0 ? "Today" : `${job.postedDaysAgo}d ago`}
          </span>
        </div>

        <div className="mt-s2 flex flex-wrap gap-1">
          {job.skills.slice(0, 3).map((skill) => (
            <Badge key={skill} variant="secondary" className="text-xs">
              {skill}
            </Badge>
          ))}
          {job.skills.length > 3 && (
            <Badge variant="secondary" className="text-xs">
              +{job.skills.length - 3}
            </Badge>
          )}
        </div>

        <div className="mt-s2 flex flex-col gap-s1">
          <div className="flex items-center justify-between">
            <span className="text-xs text-muted-foreground">{job.salaryRange}</span>
            {matchScore !== undefined && (
              <Badge
                variant={matchScore >= 60 ? "default" : "secondary"}
                className="text-xs"
              >
                {matchScore}% match
              </Badge>
            )}
          </div>

          <div
            className="flex items-center justify-between"
            onClick={(e) => e.stopPropagation()}
          >
            <span className="text-xs text-muted-foreground">Status</span>
            <div className="flex items-center gap-2">
              <Badge
                variant="outline"
                className={`text-xs ${getStatusBadgeClass(status)}`}
              >
                {status}
              </Badge>
              {onStatusChange && (
                <ToggleGroup
                  type="single"
                  size="sm"
                  value={status}
                  onValueChange={(value) => {
                    if (!value) return;
                    onStatusChange(job.id, value as JobStatus);
                  }}
                  aria-label="Job application status"
                >
                  <ToggleGroupItem value="Not Applied" aria-label="Not Applied">
                    N
                  </ToggleGroupItem>
                  <ToggleGroupItem value="Applied" aria-label="Applied">
                    A
                  </ToggleGroupItem>
                  <ToggleGroupItem value="Rejected" aria-label="Rejected">
                    R
                  </ToggleGroupItem>
                  <ToggleGroupItem value="Selected" aria-label="Selected">
                    S
                  </ToggleGroupItem>
                </ToggleGroup>
              )}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default JobCard;
