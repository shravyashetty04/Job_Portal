import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Code2, Video, BarChart3, AlertCircle } from "lucide-react";
import { createAnalysisEntry } from "../lib/jdAnalyzer";
import { saveEntry } from "../lib/history";

const MIN_JD_LENGTH = 200;

export default function Landing() {
  const navigate = useNavigate();
  const [jdText, setJdText] = useState("");
  const [company, setCompany] = useState("");
  const [role, setRole] = useState("");
  const [error, setError] = useState("");
  const [warning, setWarning] = useState("");

  const handleAnalyze = () => {
    setError("");
    setWarning("");

    const trimmed = jdText.trim();
    if (!trimmed) {
      setError("Job Description is required. Please paste the full JD.");
      return;
    }

    if (trimmed.length < MIN_JD_LENGTH) {
      setWarning("This JD is too short to analyze deeply. Paste full JD for better output.");
    }

    const entry = createAnalysisEntry(trimmed, company.trim(), role.trim());
    saveEntry(entry);
    navigate(`/readiness/results?id=${entry.id}`);
  };

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Hero */}
      <section className="flex-1 flex flex-col items-center justify-center px-6 py-16 text-center">
        <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
          Ace Your Placement
        </h1>
        <p className="text-xl text-muted-foreground max-w-xl mb-10">
          Paste a Job Description, get a personalized readiness report with skills, rounds, plan & questions.
        </p>

        {/* Analysis Form */}
        <div className="w-full max-w-2xl text-left space-y-4">
          <div>
            <label className="block text-sm font-medium text-foreground mb-1.5">
              Job Description <span className="text-destructive">*</span>
            </label>
            <textarea
              value={jdText}
              onChange={(e) => {
                setJdText(e.target.value);
                if (error) setError("");
                if (warning) setWarning("");
              }}
              rows={6}
              placeholder="Paste the full job description here..."
              className="w-full px-4 py-3 rounded-lg border border-border bg-card text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring resize-y"
            />
            <p className="text-xs text-muted-foreground mt-1">
              {jdText.trim().length} characters {jdText.trim().length > 0 && jdText.trim().length < MIN_JD_LENGTH && `(${MIN_JD_LENGTH - jdText.trim().length} more recommended)`}
            </p>
          </div>

          {error && (
            <div className="flex items-start gap-2 p-3 rounded-lg bg-destructive/10 border border-destructive/30 text-destructive text-sm">
              <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
              {error}
            </div>
          )}

          {warning && !error && (
            <div className="flex items-start gap-2 p-3 rounded-lg bg-warning/10 border border-warning/30 text-warning text-sm">
              <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
              {warning}
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">
                Company <span className="text-muted-foreground font-normal">(optional)</span>
              </label>
              <input
                type="text"
                value={company}
                onChange={(e) => setCompany(e.target.value)}
                placeholder="e.g. Amazon, Razorpay"
                className="w-full px-3 py-2.5 rounded-lg border border-border bg-card text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                maxLength={100}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-foreground mb-1.5">
                Role <span className="text-muted-foreground font-normal">(optional)</span>
              </label>
              <input
                type="text"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                placeholder="e.g. SDE Intern, Backend Engineer"
                className="w-full px-3 py-2.5 rounded-lg border border-border bg-card text-foreground text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                maxLength={100}
              />
            </div>
          </div>

          <button
            onClick={handleAnalyze}
            className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-3 rounded-lg font-medium bg-primary text-primary-foreground hover:bg-primary-hover transition-colors"
          >
            Analyze JD & Generate Plan
          </button>
        </div>
      </section>

      {/* Features */}
      <section className="px-6 py-16 bg-secondary">
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-card rounded-xl shadow-sm border border-border p-6 flex flex-col items-center text-center">
            <div className="w-12 h-12 rounded-lg bg-primary-light flex items-center justify-center text-primary mb-4">
              <Code2 className="w-6 h-6" />
            </div>
            <h2 className="text-lg font-semibold text-foreground mb-2">Skill Extraction</h2>
            <p className="text-muted-foreground text-sm">
              Automatically extract skills from any JD into categorized buckets.
            </p>
          </div>
          <div className="bg-card rounded-xl shadow-sm border border-border p-6 flex flex-col items-center text-center">
            <div className="w-12 h-12 rounded-lg bg-primary-light flex items-center justify-center text-primary mb-4">
              <Video className="w-6 h-6" />
            </div>
            <h2 className="text-lg font-semibold text-foreground mb-2">Round Mapping</h2>
            <p className="text-muted-foreground text-sm">
              Get predicted interview rounds with focus areas and preparation tips.
            </p>
          </div>
          <div className="bg-card rounded-xl shadow-sm border border-border p-6 flex flex-col items-center text-center">
            <div className="w-12 h-12 rounded-lg bg-primary-light flex items-center justify-center text-primary mb-4">
              <BarChart3 className="w-6 h-6" />
            </div>
            <h2 className="text-lg font-semibold text-foreground mb-2">7-Day Plan</h2>
            <p className="text-muted-foreground text-sm">
              Personalized daily preparation plan based on your skill gaps.
            </p>
          </div>
        </div>
      </section>

      <footer className="py-6 text-center text-muted-foreground text-sm border-t border-border">
        © {new Date().getFullYear()} Placement Prep. All rights reserved.
      </footer>
    </div>
  );
}
