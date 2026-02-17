import type { ResumeData } from '../types';

function startsWithActionVerb(text: string): boolean {
  const firstWord = text.trim().toLowerCase().split(/\s+/)[0];
  const verbs = ['built', 'developed', 'designed', 'implemented', 'led', 'improved', 'created', 'optimized', 'automated'];
  return firstWord ? verbs.includes(firstWord) : false;
}

function hasNumericIndicator(text: string): boolean {
  return /[\d%xXkKmM]|\d+/.test(text);
}

export function getBulletSuggestions(text: string): string[] {
  if (!text.trim()) return [];
  const suggestions: string[] = [];
  if (!startsWithActionVerb(text)) suggestions.push('Start with a strong action verb.');
  if (!hasNumericIndicator(text)) suggestions.push('Add measurable impact (numbers).');
  return suggestions;
}

const ACTION_VERBS = [
  'built', 'led', 'designed', 'improved', 'created', 'developed',
  'implemented', 'optimized', 'automated', 'managed', 'delivered'
];

function summaryContainsActionVerbs(text: string): boolean {
  const lower = (text || '').toLowerCase();
  return ACTION_VERBS.some(verb => lower.includes(verb));
}

function experienceHasBullets(data: ResumeData): boolean {
  const exp = data.experience || [];
  return exp.some(e => {
    const desc = (e as { description?: string }).description || '';
    return desc.trim().length > 0;
  });
}

export function computeATSScore(data: ResumeData): number {
  let score = 0;

  if (data.personal?.name?.trim()) score += 10;
  if (data.personal?.email?.trim()) score += 10;
  if ((data.summary || '').trim().length > 50) score += 10;
  if (experienceHasBullets(data)) score += 15;
  if ((data.education || []).length >= 1) score += 10;

  const totalSkills = (data.skills?.technical?.length ?? 0) + (data.skills?.soft?.length ?? 0) + (data.skills?.tools?.length ?? 0);
  if (totalSkills >= 5) score += 10;

  if ((data.projects || []).length >= 1) score += 10;
  if (data.personal?.phone?.trim()) score += 5;
  if (data.links?.linkedin?.trim()) score += 5;
  if (data.links?.github?.trim()) score += 5;
  if (summaryContainsActionVerbs(data.summary || '')) score += 10;

  return Math.min(score, 100);
}

export function getATSScoreLabel(score: number): 'Needs Work' | 'Getting There' | 'Strong Resume' {
  if (score <= 40) return 'Needs Work';
  if (score <= 70) return 'Getting There';
  return 'Strong Resume';
}

export function getATSScoreZone(score: number): 'red' | 'amber' | 'green' {
  if (score <= 40) return 'red';
  if (score <= 70) return 'amber';
  return 'green';
}

export interface ImprovementSuggestion {
  text: string;
  points: number;
}

export function getImprovementSuggestions(data: ResumeData): ImprovementSuggestion[] {
  const suggestions: ImprovementSuggestion[] = [];

  if (!data.personal?.name?.trim()) suggestions.push({ text: 'Add your name (+10 points)', points: 10 });
  if (!data.personal?.email?.trim()) suggestions.push({ text: 'Add your email (+10 points)', points: 10 });
  if ((data.summary || '').trim().length <= 50) suggestions.push({ text: 'Add a professional summary, 50+ chars (+10 points)', points: 10 });
  if (!experienceHasBullets(data)) suggestions.push({ text: 'Add at least 1 experience entry with bullets (+15 points)', points: 15 });
  if ((data.education || []).length < 1) suggestions.push({ text: 'Add at least 1 education entry (+10 points)', points: 10 });

  const totalSkills = (data.skills?.technical?.length ?? 0) + (data.skills?.soft?.length ?? 0) + (data.skills?.tools?.length ?? 0);
  if (totalSkills < 5) suggestions.push({ text: 'Add at least 5 skills (+10 points)', points: 10 });

  if ((data.projects || []).length < 1) suggestions.push({ text: 'Add at least 1 project (+10 points)', points: 10 });
  if (!data.personal?.phone?.trim()) suggestions.push({ text: 'Add your phone number (+5 points)', points: 5 });
  if (!data.links?.linkedin?.trim()) suggestions.push({ text: 'Add LinkedIn link (+5 points)', points: 5 });
  if (!data.links?.github?.trim()) suggestions.push({ text: 'Add GitHub link (+5 points)', points: 5 });
  if (!summaryContainsActionVerbs(data.summary || '')) suggestions.push({ text: 'Use action verbs in summary (built, led, designed, etc.) (+10 points)', points: 10 });

  return suggestions;
}
