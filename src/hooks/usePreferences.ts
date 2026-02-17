import { useState, useCallback } from "react";

export interface Preferences {
  roleKeywords: string;
  preferredLocations: string[];
  preferredModes: string[];
  experienceLevel: string;
  skills: string;
  minMatchScore: number;
}

const STORAGE_KEY = "jobTrackerPreferences";

const defaultPreferences: Preferences = {
  roleKeywords: "",
  preferredLocations: [],
  preferredModes: [],
  experienceLevel: "",
  skills: "",
  minMatchScore: 40,
};

function getStored(): Preferences | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function usePreferences() {
  const [preferences, setPreferences] = useState<Preferences>(
    () => getStored() ?? defaultPreferences
  );

  const hasPreferences = !!getStored();

  const save = useCallback((prefs: Preferences) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
    setPreferences(prefs);
  }, []);

  return { preferences, save, hasPreferences };
}
