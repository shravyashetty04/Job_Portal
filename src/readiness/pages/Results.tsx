import { useState, useEffect, useCallback } from "react";
import { useSearchParams } from "react-router-dom";
import {
  Copy,
  Download,
  CheckCircle2,
  AlertTriangle,
  Zap,
  Target,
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
  type AnalysisEntry,
  type SkillConfidenceMap,
  getEntry,
  saveEntry,
  getAllSkills,
  computeFinalScore,
} from "../lib/history";

export default function Results() {
  const [searchParams] = useSearchParams();
  const entryId = searchParams.get("id");
  const [entry, setEntry] = useState<AnalysisEntry | null>(null);

  useEffect(() => {
    if (entryId) {
      const found = getEntry(entryId);
      if (found) setEntry(found);
    }
  }, [entryId]);

  const toggleSkill = useCallback(
    (skill: string) => {
      if (!entry) return;
      const newMap: SkillConfidenceMap = { ...entry.skillConfidenceMap };
      newMap[skill] = newMap[skill] === "know" ? "practice" : "know";
      const allSkills = getAllSkills(entry.extractedSkills);
      const newFinalScore = computeFinalScore(entry.baseScore, allSkills, newMap);
      const updated: AnalysisEntry = {
        ...entry,
        skillConfidenceMap: newMap,
        finalScore: newFinalScore,
        updatedAt: new Date().toISOString(),
      };
      setEntry(updated);
      saveEntry(updated);
    },
    [entry]
  );

  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    toast({ title: `${label} copied!`, description: "Pasted to your clipboard." });
  };

  const downloadTxt = () => {
    if (!entry) return;
    const allSkills = getAllSkills(entry.extractedSkills);
    const sections = [
      `=== PLACEMENT READINESS REPORT ===`,
      `Company: ${entry.company || "N/A"}`,
      `Role: ${entry.role || "N/A"}`,
      `Base Score: ${entry.baseScore}`,
      `Final Score: ${entry.finalScore}/100`,
      `Created: ${new Date(entry.createdAt).toLocaleDateString()}`,
      `Updated: ${new Date(entry.updatedAt).toLocaleDateString()}`,
      "",
      "--- KEY SKILLS ---",
      ...allSkills.map(
        (s) => `${s}: ${entry.skillConfidenceMap[s] === "know" ? "✅ I know this" : "⚠️ Need practice"}`
      ),
      "",
      "--- ROUND MAPPING ---",
      ...entry.roundMapping.map(
        (r, i) => `Round ${i + 1}: ${r.roundTitle}\n  Focus: ${r.focusAreas.join(", ")}\n  Why: ${r.whyItMatters}`
      ),
      "",
      "--- 7-DAY PLAN ---",
      ...entry.plan7Days.map(
        (d) => `Day ${d.day} - ${d.focus}: ${d.tasks.join(", ")}`
      ),
      "",
      "--- CHECKLIST ---",
      ...entry.checklist.flatMap((c) => [c.roundTitle + ":", ...c.items]),
      "",
      "--- PRACTICE QUESTIONS ---",
      ...entry.questions.map((q, i) => `${i + 1}. ${q}`),
    ];

    const blob = new Blob([sections.join("\n")], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `placement-report-${entry.id.slice(0, 8)}.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  if (!entry) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <p className="text-muted-foreground">No analysis found. Run one from the Home page or Dashboard.</p>
      </div>
    );
  }

  const allSkills = getAllSkills(entry.extractedSkills);
  const weakSkills = allSkills.filter((s) => entry.skillConfidenceMap[s] === "practice");
  const top3Weak = weakSkills.slice(0, 3);

  const scoreCircumference = 2 * Math.PI * 54;
  const scoreOffset = scoreCircumference - (entry.finalScore / 100) * scoreCircumference;

  const skillCategories: { key: keyof typeof entry.extractedSkills; label: string }[] = [
    { key: "coreCS", label: "Core CS" },
    { key: "languages", label: "Languages" },
    { key: "web", label: "Web" },
    { key: "data", label: "Data & ML" },
    { key: "cloud", label: "Cloud & DevOps" },
    { key: "testing", label: "Testing" },
    { key: "other", label: "Other" },
  ];

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Header with live score */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
        <div className="relative w-32 h-32 shrink-0">
          <svg viewBox="0 0 120 120" className="w-full h-full">
            <circle cx="60" cy="60" r="54" className="stroke-muted" strokeWidth="8" fill="none" />
            <circle
              cx="60" cy="60" r="54"
              className={entry.finalScore >= 60 ? "stroke-success" : "stroke-warning"}
              strokeWidth="8" fill="none"
              strokeDasharray={scoreCircumference}
              strokeDashoffset={scoreOffset}
              strokeLinecap="round"
              transform="rotate(-90 60 60)"
              style={{ transition: "stroke-dashoffset 0.5s ease-in-out" }}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="text-2xl font-bold text-foreground">{entry.finalScore}</span>
            <span className="text-[10px] text-muted-foreground">/ 100</span>
          </div>
        </div>
        <div>
          <h1 className="text-2xl font-bold text-foreground">
            {entry.company ? `Analysis for ${entry.company}` : "Placement Analysis"}
            {entry.role ? ` — ${entry.role}` : ""}
          </h1>
          <p className="text-sm text-muted-foreground mt-1">
            {new Date(entry.createdAt).toLocaleString()} · Base score: {entry.baseScore}
          </p>
          <p className="text-xs text-muted-foreground mt-1">
            Score updates live: +2 for each "I know", −2 for each "Need practice"
          </p>
        </div>
      </div>

      {/* Round Mapping Timeline */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Target className="w-5 h-5 text-primary" />
            Expected Round Flow
          </CardTitle>
          <CardDescription>
            Predicted interview rounds based on your JD analysis
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="relative">
            {entry.roundMapping.map((round, i) => {
              const isLast = i === entry.roundMapping.length - 1;
              return (
                <div key={i} className="flex gap-4">
                  <div className="flex flex-col items-center">
                    <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-xs font-bold shrink-0 z-10">
                      {i + 1}
                    </div>
                    {!isLast && (
                      <div className="w-0.5 flex-1 bg-primary/20 min-h-[2rem]" />
                    )}
                  </div>
                  <div className={`pb-6 ${isLast ? "pb-0" : ""} flex-1`}>
                    <div className="p-4 rounded-lg bg-card border border-border">
                      <h4 className="text-sm font-semibold text-foreground">{round.roundTitle}</h4>
                      <p className="text-xs text-primary font-medium mt-1">
                        {round.focusAreas.join(" · ")}
                      </p>
                      <div className="mt-2 pt-2 border-t border-border">
                        <p className="text-xs text-muted-foreground leading-relaxed">
                          <span className="font-medium text-foreground">Why this matters: </span>
                          {round.whyItMatters}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Skill self-assessment by category */}
      <Card>
        <CardHeader>
          <CardTitle>Skills Extracted from JD</CardTitle>
          <CardDescription>Toggle each skill to update your readiness score in real-time.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {skillCategories.map(({ key, label }) => {
              const skills = entry.extractedSkills[key];
              if (skills.length === 0) return null;
              return (
                <div key={key}>
                  <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2">{label}</p>
                  <div className="flex flex-wrap gap-2">
                    {skills.map((skill) => {
                      const isKnown = entry.skillConfidenceMap[skill] === "know";
                      return (
                        <button
                          key={skill}
                          onClick={() => toggleSkill(skill)}
                          className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium border transition-all duration-200 ${
                            isKnown
                              ? "bg-success/10 border-success text-success hover:bg-success/20"
                              : "bg-warning/10 border-warning text-warning hover:bg-warning/20"
                          }`}
                        >
                          {isKnown ? (
                            <CheckCircle2 className="w-4 h-4" />
                          ) : (
                            <AlertTriangle className="w-4 h-4" />
                          )}
                          {skill}
                          <span className="text-xs opacity-75">
                            {isKnown ? "I know this" : "Need practice"}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Export tools */}
      <Card>
        <CardHeader>
          <CardTitle>Export Tools</CardTitle>
          <CardDescription>Copy or download your personalized content.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-3">
            <button
              onClick={() => {
                const planText = entry.plan7Days.map(d => `Day ${d.day} - ${d.focus}: ${d.tasks.join(", ")}`).join("\n");
                copyToClipboard(planText, "7-day plan");
              }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-border bg-card text-foreground text-sm font-medium hover:bg-secondary transition-colors"
            >
              <Copy className="w-4 h-4" /> Copy 7-day plan
            </button>
            <button
              onClick={() => {
                const checklistText = entry.checklist.flatMap(c => [c.roundTitle + ":", ...c.items]).join("\n");
                copyToClipboard(checklistText, "Checklist");
              }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-border bg-card text-foreground text-sm font-medium hover:bg-secondary transition-colors"
            >
              <Copy className="w-4 h-4" /> Copy checklist
            </button>
            <button
              onClick={() => copyToClipboard(entry.questions.join("\n"), "Questions")}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-border bg-card text-foreground text-sm font-medium hover:bg-secondary transition-colors"
            >
              <Copy className="w-4 h-4" /> Copy questions
            </button>
            <button
              onClick={downloadTxt}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium hover:bg-primary-hover transition-colors"
            >
              <Download className="w-4 h-4" /> Download as TXT
            </button>
          </div>
        </CardContent>
      </Card>

      {/* 7-Day Plan */}
      <Card>
        <CardHeader>
          <CardTitle>7-Day Preparation Plan</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {entry.plan7Days.map((day) => (
              <div key={day.day} className="flex gap-3">
                <span className="shrink-0 w-8 h-8 rounded-full bg-primary-light text-primary text-xs font-semibold flex items-center justify-center">
                  D{day.day}
                </span>
                <div>
                  <p className="text-sm font-medium text-foreground">{day.focus}</p>
                  <ul className="mt-1 space-y-0.5">
                    {day.tasks.map((task, i) => (
                      <li key={i} className="text-xs text-muted-foreground">• {task}</li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Round Checklist */}
      <Card>
        <CardHeader>
          <CardTitle>Round Checklist</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {entry.checklist.map((section, i) => (
              <div key={i}>
                <p className="text-sm font-semibold text-foreground mb-1">{section.roundTitle}</p>
                <ul className="space-y-1">
                  {section.items.map((item, j) => (
                    <li key={j} className="text-sm text-muted-foreground">{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Practice Questions */}
      <Card>
        <CardHeader>
          <CardTitle>Practice Questions</CardTitle>
        </CardHeader>
        <CardContent>
          <ol className="space-y-2 text-sm">
            {entry.questions.map((q, i) => (
              <li key={i} className="text-foreground">{i + 1}. {q}</li>
            ))}
          </ol>
        </CardContent>
      </Card>

      {/* Action Next box */}
      {top3Weak.length > 0 && (
        <Card className="border-warning/30 bg-warning/5">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Zap className="w-5 h-5 text-warning" />
              Action Next
            </CardTitle>
            <CardDescription>Focus on your top weak areas to boost your score.</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div>
                <p className="text-sm font-medium text-foreground mb-2">Top weak skills:</p>
                <div className="flex flex-wrap gap-2">
                  {top3Weak.map((skill) => (
                    <span
                      key={skill}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-warning/10 text-warning text-sm font-medium border border-warning/30"
                    >
                      <AlertTriangle className="w-3.5 h-3.5" />
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
              <div className="pt-2 border-t border-warning/20">
                <p className="text-sm text-foreground font-medium">
                  🚀 Start Day 1 plan now.
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  Focus on: {top3Weak.join(", ")}. Check the 7-day plan above to get started.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
