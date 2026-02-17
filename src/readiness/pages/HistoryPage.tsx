import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Clock, ChevronRight, Trash2, AlertCircle } from "lucide-react";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { type AnalysisEntry, getHistory, saveHistory, getAllSkills } from "../lib/history";

export default function HistoryPage() {
  const [entries, setEntries] = useState<AnalysisEntry[]>([]);
  const [hadCorruption, setHadCorruption] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const result = getHistory();
    setEntries(result.entries);
    setHadCorruption(result.hadCorruption);
  }, []);

  const deleteEntry = (id: string) => {
    const updated = entries.filter((e) => e.id !== id);
    saveHistory(updated);
    setEntries(updated);
  };

  return (
    <div className="space-y-4 max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold text-foreground">Analysis History</h1>
      <p className="text-sm text-muted-foreground">Click any entry to view and edit your skill assessments.</p>

      {hadCorruption && (
        <div className="flex items-start gap-2 p-3 rounded-lg bg-warning/10 border border-warning/30 text-warning text-sm">
          <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
          One saved entry couldn't be loaded. Create a new analysis.
        </div>
      )}

      {entries.length === 0 && !hadCorruption && (
        <div className="flex flex-col items-center justify-center min-h-[40vh] text-center">
          <Clock className="w-12 h-12 text-muted-foreground mb-4" />
          <h2 className="text-xl font-semibold text-foreground mb-2">No History Yet</h2>
          <p className="text-muted-foreground">Run an analysis from the Home page or Dashboard to see results here.</p>
        </div>
      )}

      {entries.map((entry) => {
        const allSkills = getAllSkills(entry.extractedSkills);
        const knownCount = allSkills.filter((s) => entry.skillConfidenceMap[s] === "know").length;
        return (
          <Card
            key={entry.id}
            className="cursor-pointer hover:border-primary/50 transition-colors"
            onClick={() => navigate(`/results?id=${entry.id}`)}
          >
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardTitle className="text-base">
                  {entry.company ? `Analysis for ${entry.company}` : "Placement Analysis"}
                  {entry.role ? ` — ${entry.role}` : ""}
                </CardTitle>
                <div className="flex items-center gap-2">
                  <span
                    className={`text-sm font-bold ${
                      entry.finalScore >= 60 ? "text-success" : "text-warning"
                    }`}
                  >
                    {entry.finalScore}/100
                  </span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      deleteEntry(entry.id);
                    }}
                    className="p-1 rounded hover:bg-destructive/10 text-muted-foreground hover:text-destructive transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                  <ChevronRight className="w-4 h-4 text-muted-foreground" />
                </div>
              </div>
              <CardDescription>
                {new Date(entry.createdAt).toLocaleString()} · {knownCount}/{allSkills.length} skills confident
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-1.5">
                {allSkills.map((skill) => (
                  <span
                    key={skill}
                    className={`text-xs px-2 py-0.5 rounded-full ${
                      entry.skillConfidenceMap[skill] === "know"
                        ? "bg-success/10 text-success"
                        : "bg-warning/10 text-warning"
                    }`}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
