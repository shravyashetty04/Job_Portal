// ──────────────────────────────────────────────
// Proof & Submission System
// ──────────────────────────────────────────────

const SUBMISSION_KEY = "prp_final_submission";
const STEPS_KEY = "prp_steps_status";
const CHECKLIST_KEY = "prp_checklist_status";

// ──────────────────────────────────────────────
// 8 Build Steps
// ──────────────────────────────────────────────

export interface StepDefinition {
  id: string;
  title: string;
  description: string;
}

export const BUILD_STEPS: StepDefinition[] = [
  { id: "jd_extraction", title: "JD Skill Extraction", description: "Deterministic keyword-based skill extraction from job descriptions" },
  { id: "round_mapping", title: "Round Mapping Engine", description: "Predicted interview rounds with focus areas and rationale" },
  { id: "prep_plan", title: "7-Day Prep Plan", description: "Personalized daily preparation plan based on extracted skills" },
  { id: "readiness_scoring", title: "Interactive Readiness Scoring", description: "Live score updates based on skill confidence toggles" },
  { id: "history_persistence", title: "History Persistence", description: "localStorage-based analysis history with corruption handling" },
  { id: "input_validation", title: "Input Validation", description: "Required JD field, character length warnings, URL validation" },
  { id: "score_stability", title: "Score Stability Rules", description: "Base score locked on analyze, final score driven by confidence map" },
  { id: "export_tools", title: "Export Tools", description: "Copy-to-clipboard and download-as-TXT for all analysis sections" },
];

// ──────────────────────────────────────────────
// 10 Quality Checklist Items
// ──────────────────────────────────────────────

export interface ChecklistDefinition {
  id: string;
  label: string;
}

export const QUALITY_CHECKLIST: ChecklistDefinition[] = [
  { id: "cl_jd_required", label: "JD textarea is required — empty submission blocked" },
  { id: "cl_short_jd_warning", label: "Short JD (<200 chars) shows calm warning" },
  { id: "cl_skill_fallback", label: "Empty extraction defaults to Communication, Problem Solving, Basic Coding, Projects" },
  { id: "cl_base_score_locked", label: "Base score computed only on analyze — never mutated after" },
  { id: "cl_final_score_toggle", label: "Final score updates live when toggling skill confidence" },
  { id: "cl_history_corruption", label: "Corrupted localStorage entries skipped with user-friendly message" },
  { id: "cl_round_timeline", label: "Round mapping displays as visual timeline with rationale" },
  { id: "cl_plan_7days", label: "7-day plan generates personalized tasks per skill category" },
  { id: "cl_export_copy", label: "Copy buttons work for plan, checklist, and questions" },
  { id: "cl_export_download", label: "Download-as-TXT produces complete formatted report" },
];

// ──────────────────────────────────────────────
// Step completion state
// ──────────────────────────────────────────────

export type StepStatus = Record<string, boolean>;

export function getStepsStatus(): StepStatus {
  try {
    const raw = localStorage.getItem(STEPS_KEY);
    if (!raw) return {};
    return JSON.parse(raw);
  } catch {
    return {};
  }
}

export function saveStepsStatus(status: StepStatus) {
  localStorage.setItem(STEPS_KEY, JSON.stringify(status));
}

export function toggleStep(stepId: string): StepStatus {
  const current = getStepsStatus();
  current[stepId] = !current[stepId];
  saveStepsStatus(current);
  return current;
}

export function allStepsCompleted(): boolean {
  const status = getStepsStatus();
  return BUILD_STEPS.every((s) => status[s.id] === true);
}

// ──────────────────────────────────────────────
// Checklist completion state
// ──────────────────────────────────────────────

export type ChecklistStatus = Record<string, boolean>;

export function getChecklistStatus(): ChecklistStatus {
  try {
    const raw = localStorage.getItem(CHECKLIST_KEY);
    if (!raw) return {};
    return JSON.parse(raw);
  } catch {
    return {};
  }
}

export function saveChecklistStatus(status: ChecklistStatus) {
  localStorage.setItem(CHECKLIST_KEY, JSON.stringify(status));
}

export function toggleChecklist(itemId: string): ChecklistStatus {
  const current = getChecklistStatus();
  current[itemId] = !current[itemId];
  saveChecklistStatus(current);
  return current;
}

export function allChecklistPassed(): boolean {
  const status = getChecklistStatus();
  return QUALITY_CHECKLIST.every((c) => status[c.id] === true);
}

// ──────────────────────────────────────────────
// Proof links (artifact inputs)
// ──────────────────────────────────────────────

export interface ProofLinks {
  lovableProject: string;
  githubRepo: string;
  deployedUrl: string;
}

export function getProofLinks(): ProofLinks {
  try {
    const raw = localStorage.getItem(SUBMISSION_KEY);
    if (!raw) return { lovableProject: "", githubRepo: "", deployedUrl: "" };
    return JSON.parse(raw);
  } catch {
    return { lovableProject: "", githubRepo: "", deployedUrl: "" };
  }
}

export function saveProofLinks(links: ProofLinks) {
  localStorage.setItem(SUBMISSION_KEY, JSON.stringify(links));
}

export function allLinksProvided(): boolean {
  const links = getProofLinks();
  return isValidUrl(links.lovableProject) && isValidUrl(links.githubRepo) && isValidUrl(links.deployedUrl);
}

export function isValidUrl(url: string): boolean {
  if (!url.trim()) return false;
  try {
    const parsed = new URL(url.trim());
    return parsed.protocol === "http:" || parsed.protocol === "https:";
  } catch {
    return false;
  }
}

// ──────────────────────────────────────────────
// Shipped status
// ──────────────────────────────────────────────

export function isShipped(): boolean {
  return allStepsCompleted() && allChecklistPassed() && allLinksProvided();
}

// ──────────────────────────────────────────────
// Export text generation
// ──────────────────────────────────────────────

export function generateSubmissionText(links: ProofLinks): string {
  return `------------------------------------------
Placement Readiness Platform — Final Submission

Lovable Project: ${links.lovableProject}
GitHub Repository: ${links.githubRepo}
Live Deployment: ${links.deployedUrl}

Core Capabilities:
- JD skill extraction (deterministic)
- Round mapping engine
- 7-day prep plan
- Interactive readiness scoring
- History persistence
------------------------------------------`;
}
