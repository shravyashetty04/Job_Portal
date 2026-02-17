import { useCallback, useMemo, useState } from "react";

const STORAGE_KEY = "jobTrackerTestChecklist";

export type TestItemId =
  | "preferencesPersist"
  | "matchScoreCorrect"
  | "showOnlyMatches"
  | "saveJobPersist"
  | "applyOpensNewTab"
  | "statusPersist"
  | "statusFilterWorks"
  | "digestTop10"
  | "digestPersists"
  | "noConsoleErrors";

export interface TestChecklistItem {
  id: TestItemId;
  label: string;
  howTo: string;
}

const ITEMS: TestChecklistItem[] = [
  {
    id: "preferencesPersist",
    label: "Preferences persist after refresh",
    howTo:
      "Update your preferences in Settings, refresh the page, and confirm your selections are still applied.",
  },
  {
    id: "matchScoreCorrect",
    label: "Match score calculates correctly",
    howTo:
      "Set clear preferences and verify that roles closer to your skills, location, and experience show higher match scores.",
  },
  {
    id: "showOnlyMatches",
    label: "\"Show only matches\" toggle works",
    howTo:
      "On Dashboard, enable the match threshold toggle and confirm only jobs above your minimum score remain.",
  },
  {
    id: "saveJobPersist",
    label: "Save job persists after refresh",
    howTo:
      "Bookmark a job on Dashboard, refresh the page, and confirm it's still saved and visible on the Saved tab.",
  },
  {
    id: "applyOpensNewTab",
    label: "Apply opens in new tab",
    howTo:
      "Open a job detail or Digest entry and click Apply to confirm the external link opens in a separate browser tab.",
  },
  {
    id: "statusPersist",
    label: "Status update persists after refresh",
    howTo:
      "Change a job's status on Dashboard or Saved, refresh the page, and verify the status badge remains updated.",
  },
  {
    id: "statusFilterWorks",
    label: "Status filter works correctly",
    howTo:
      "Use the status filter on Dashboard to show only one status (e.g. Applied) and confirm only matching jobs remain.",
  },
  {
    id: "digestTop10",
    label: "Digest generates top 10 by score",
    howTo:
      "With preferences set, generate the Daily Digest and confirm it lists the 10 highest-scoring jobs first.",
  },
  {
    id: "digestPersists",
    label: "Digest persists for the day",
    howTo:
      "Generate today's Digest, refresh the page, and confirm the same Digest is loaded without regenerating.",
  },
  {
    id: "noConsoleErrors",
    label: "No console errors on main pages",
    howTo:
      "Open the browser console and navigate through Settings, Dashboard, Saved, and Digest ensuring no errors appear.",
  },
];

type ChecklistState = Record<TestItemId, boolean>;

function getStoredState(): ChecklistState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return ITEMS.reduce<ChecklistState>((acc, item) => {
        acc[item.id] = false;
        return acc;
      }, {} as ChecklistState);
    }
    const parsed = JSON.parse(raw) as Partial<Record<TestItemId, boolean>>;
    const base: ChecklistState = {} as ChecklistState;
    for (const item of ITEMS) {
      base[item.id] = !!parsed[item.id];
    }
    return base;
  } catch {
    return ITEMS.reduce<ChecklistState>((acc, item) => {
      acc[item.id] = false;
      return acc;
    }, {} as ChecklistState);
  }
}

export function useTestChecklist() {
  const [state, setState] = useState<ChecklistState>(() => getStoredState());

  const checkedCount = useMemo(
    () => Object.values(state).filter(Boolean).length,
    [state],
  );

  const allPassed = checkedCount === ITEMS.length;

  const toggle = useCallback((id: TestItemId) => {
    setState((prev) => {
      const next: ChecklistState = { ...prev, [id]: !prev[id] };
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore storage failures
      }
      return next;
    });
  }, []);

  const reset = useCallback(() => {
    setState(() => {
      const fresh = ITEMS.reduce<ChecklistState>((acc, item) => {
        acc[item.id] = false;
        return acc;
      }, {} as ChecklistState);
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(fresh));
      } catch {
        // ignore storage failures
      }
      return fresh;
    });
  }, []);

  return {
    items: ITEMS,
    state,
    checkedCount,
    total: ITEMS.length,
    allPassed,
    toggle,
    reset,
  };
}

