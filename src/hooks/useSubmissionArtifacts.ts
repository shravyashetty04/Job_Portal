import { useCallback, useState } from "react";

const STORAGE_KEY = "jobTrackerSubmissionArtifacts";

export interface SubmissionArtifacts {
  lovableUrl: string;
  githubUrl: string;
  liveUrl: string;
}

function getStoredArtifacts(): SubmissionArtifacts {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return {
        lovableUrl: "",
        githubUrl: "",
        liveUrl: "",
      };
    }
    const parsed = JSON.parse(raw) as Partial<SubmissionArtifacts>;
    return {
      lovableUrl: parsed.lovableUrl ?? "",
      githubUrl: parsed.githubUrl ?? "",
      liveUrl: parsed.liveUrl ?? "",
    };
  } catch {
    return {
      lovableUrl: "",
      githubUrl: "",
      liveUrl: "",
    };
  }
}

export function useSubmissionArtifacts() {
  const [artifacts, setArtifacts] = useState<SubmissionArtifacts>(() => getStoredArtifacts());

  const setArtifact = useCallback(
    <K extends keyof SubmissionArtifacts>(key: K, value: SubmissionArtifacts[K]) => {
      setArtifacts((prev) => {
        const next: SubmissionArtifacts = { ...prev, [key]: value };
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
        } catch {
          // ignore storage failures
        }
        return next;
      });
    },
    [],
  );

  return {
    artifacts,
    setArtifact,
  };
}

