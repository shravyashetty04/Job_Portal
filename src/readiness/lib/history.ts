import { z } from "zod";

// ──────────────────────────────────────────────
// Standardized Analysis Entry Schema (hardened)
// ──────────────────────────────────────────────

export interface ExtractedSkills {
  coreCS: string[];
  languages: string[];
  web: string[];
  data: string[];
  cloud: string[];
  testing: string[];
  other: string[];
}

export interface RoundMapping {
  roundTitle: string;
  focusAreas: string[];
  whyItMatters: string;
}

export interface ChecklistItem {
  roundTitle: string;
  items: string[];
}

export interface PlanDay {
  day: number;
  focus: string;
  tasks: string[];
}

export type SkillConfidence = "know" | "practice";
export interface SkillConfidenceMap {
  [skill: string]: SkillConfidence;
}

export interface AnalysisEntry {
  id: string;
  createdAt: string;
  company: string;
  role: string;
  jdText: string;
  extractedSkills: ExtractedSkills;
  roundMapping: RoundMapping[];
  checklist: ChecklistItem[];
  plan7Days: PlanDay[];
  questions: string[];
  baseScore: number;
  skillConfidenceMap: SkillConfidenceMap;
  finalScore: number;
  updatedAt: string;
}

// ──────────────────────────────────────────────
// Zod validation for runtime safety
// ──────────────────────────────────────────────

const extractedSkillsSchema = z.object({
  coreCS: z.array(z.string()),
  languages: z.array(z.string()),
  web: z.array(z.string()),
  data: z.array(z.string()),
  cloud: z.array(z.string()),
  testing: z.array(z.string()),
  other: z.array(z.string()),
});

const analysisEntrySchema = z.object({
  id: z.string(),
  createdAt: z.string(),
  company: z.string(),
  role: z.string(),
  jdText: z.string(),
  extractedSkills: extractedSkillsSchema,
  roundMapping: z.array(z.object({
    roundTitle: z.string(),
    focusAreas: z.array(z.string()),
    whyItMatters: z.string(),
  })),
  checklist: z.array(z.object({
    roundTitle: z.string(),
    items: z.array(z.string()),
  })),
  plan7Days: z.array(z.object({
    day: z.number(),
    focus: z.string(),
    tasks: z.array(z.string()),
  })),
  questions: z.array(z.string()),
  baseScore: z.number(),
  skillConfidenceMap: z.record(z.enum(["know", "practice"])),
  finalScore: z.number(),
  updatedAt: z.string(),
});

// ──────────────────────────────────────────────
// localStorage helpers with corruption handling
// ──────────────────────────────────────────────

const HISTORY_KEY = "placement_prep_history_v2";

export function getHistory(): { entries: AnalysisEntry[]; hadCorruption: boolean } {
  try {
    const raw = localStorage.getItem(HISTORY_KEY);
    if (!raw) return { entries: [], hadCorruption: false };

    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return { entries: [], hadCorruption: true };

    const valid: AnalysisEntry[] = [];
    let hadCorruption = false;

    for (const item of parsed) {
      const result = analysisEntrySchema.safeParse(item);
      if (result.success) {
        valid.push(result.data as AnalysisEntry);
      } else {
        hadCorruption = true;
      }
    }

    return { entries: valid, hadCorruption };
  } catch {
    return { entries: [], hadCorruption: true };
  }
}

export function saveHistory(entries: AnalysisEntry[]) {
  localStorage.setItem(HISTORY_KEY, JSON.stringify(entries));
}

export function saveEntry(entry: AnalysisEntry) {
  const { entries } = getHistory();
  const idx = entries.findIndex((e) => e.id === entry.id);
  if (idx >= 0) {
    entries[idx] = entry;
  } else {
    entries.unshift(entry);
  }
  saveHistory(entries);
}

export function getEntry(id: string): AnalysisEntry | undefined {
  const { entries } = getHistory();
  return entries.find((e) => e.id === id);
}

// ──────────────────────────────────────────────
// Score computation (stability rules)
// ──────────────────────────────────────────────

export function getAllSkills(extracted: ExtractedSkills): string[] {
  return [
    ...extracted.coreCS,
    ...extracted.languages,
    ...extracted.web,
    ...extracted.data,
    ...extracted.cloud,
    ...extracted.testing,
    ...extracted.other,
  ];
}

export function computeFinalScore(
  baseScore: number,
  allSkills: string[],
  confidenceMap: SkillConfidenceMap
): number {
  if (allSkills.length === 0) return baseScore;
  let delta = 0;
  for (const skill of allSkills) {
    if (confidenceMap[skill] === "know") {
      delta += 2;
    } else {
      delta -= 2;
    }
  }
  return Math.max(0, Math.min(100, baseScore + delta));
}
