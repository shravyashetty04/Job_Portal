import { Job } from "@/data/jobs";
import { Preferences } from "@/hooks/usePreferences";

function parseCSV(input: string): string[] {
  return input
    .split(",")
    .map((s) => s.trim().toLowerCase())
    .filter(Boolean);
}

export function computeMatchScore(job: Job, prefs: Preferences): number {
  let score = 0;
  const roleKeywords = parseCSV(prefs.roleKeywords);
  const userSkills = parseCSV(prefs.skills);
  const titleLower = job.title.toLowerCase();
  const descLower = job.description.toLowerCase();

  // +25 if any roleKeyword in title
  if (roleKeywords.some((kw) => titleLower.includes(kw))) {
    score += 25;
  }

  // +15 if any roleKeyword in description
  if (roleKeywords.some((kw) => descLower.includes(kw))) {
    score += 15;
  }

  // +15 if location matches
  if (prefs.preferredLocations.includes(job.location)) {
    score += 15;
  }

  // +10 if mode matches
  if (prefs.preferredModes.includes(job.mode)) {
    score += 10;
  }

  // +10 if experience matches
  if (prefs.experienceLevel === job.experience) {
    score += 10;
  }

  // +15 if any skill overlap
  const jobSkillsLower = job.skills.map((s) => s.toLowerCase());
  if (userSkills.some((s) => jobSkillsLower.includes(s))) {
    score += 15;
  }

  // +5 if posted within 2 days
  if (job.postedDaysAgo <= 2) {
    score += 5;
  }

  // +5 if source is LinkedIn
  if (job.source === "LinkedIn") {
    score += 5;
  }

  return Math.min(score, 100);
}
