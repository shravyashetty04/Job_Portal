import type { ResumeData } from '../types';
import { computeATSScore } from './ats';

const PROOF_STORAGE_KEY = 'rb_final_submission';

export interface ProofSubmission {
  lovableLink: string;
  githubLink: string;
  deployedLink: string;
}

export function loadProofSubmission(): ProofSubmission {
  try {
    const raw = localStorage.getItem(PROOF_STORAGE_KEY);
    if (!raw) return { lovableLink: '', githubLink: '', deployedLink: '' };
    const parsed = JSON.parse(raw) as ProofSubmission;
    return {
      lovableLink: parsed.lovableLink ?? '',
      githubLink: parsed.githubLink ?? '',
      deployedLink: parsed.deployedLink ?? ''
    };
  } catch {
    return { lovableLink: '', githubLink: '', deployedLink: '' };
  }
}

export function saveProofSubmission(data: ProofSubmission): void {
  localStorage.setItem(PROOF_STORAGE_KEY, JSON.stringify(data));
}

const URL_REGEX = /^https?:\/\/[^\s]+$/i;

export function isValidUrl(url: string): boolean {
  if (!url?.trim()) return false;
  try {
    new URL(url.trim());
    return URL_REGEX.test(url.trim());
  } catch {
    return false;
  }
}

export function areProofLinksValid(proof: ProofSubmission): boolean {
  return (
    isValidUrl(proof.lovableLink) &&
    isValidUrl(proof.githubLink) &&
    isValidUrl(proof.deployedLink)
  );
}

export const STEP_LABELS = [
  'Personal Info',
  'Summary',
  'Education',
  'Experience',
  'Projects',
  'Skills',
  'Links',
  'Preview & Export'
];

function experienceHasBullets(data: ResumeData): boolean {
  const exp = data.experience || [];
  return exp.some(e => ((e as { description?: string }).description || '').trim().length > 0);
}

export function getStepStatus(data: ResumeData): boolean[] {
  const totalSkills =
    (data.skills?.technical?.length ?? 0) +
    (data.skills?.soft?.length ?? 0) +
    (data.skills?.tools?.length ?? 0);

  return [
    !!(data.personal?.name?.trim() && data.personal?.email?.trim()),
    (data.summary || '').trim().length > 50,
    (data.education || []).length >= 1,
    experienceHasBullets(data),
    (data.projects || []).length >= 1,
    totalSkills >= 5,
    !!(data.links?.github?.trim() || data.links?.linkedin?.trim()),
    computeATSScore(data) > 0
  ];
}

export function allStepsCompleted(data: ResumeData): boolean {
  return getStepStatus(data).every(Boolean);
}

function getChecklistPassed(data: ResumeData, proof: ProofSubmission): boolean[] {
  const totalSkills =
    (data.skills?.technical?.length ?? 0) +
    (data.skills?.soft?.length ?? 0) +
    (data.skills?.tools?.length ?? 0);

  return [
    !!data.personal?.name?.trim(),
    !!data.personal?.email?.trim(),
    (data.summary || '').trim().length > 50,
    (data.education || []).length >= 1,
    experienceHasBullets(data),
    (data.projects || []).length >= 1,
    totalSkills >= 5,
    !!(data.links?.github?.trim() || data.links?.linkedin?.trim()),
    computeATSScore(data) > 0,
    areProofLinksValid(proof)
  ];
}

export function allChecklistPassed(data: ResumeData, proof: ProofSubmission): boolean {
  return getChecklistPassed(data, proof).every(Boolean);
}

export function isShipped(
  data: ResumeData,
  proof: ProofSubmission
): boolean {
  return (
    allStepsCompleted(data) &&
    allChecklistPassed(data, proof) &&
    areProofLinksValid(proof)
  );
}

export function getFinalSubmissionText(proof: ProofSubmission): string {
  return `------------------------------------------
AI Resume Builder — Final Submission

Lovable Project: ${proof.lovableLink}
GitHub Repository: ${proof.githubLink}
Live Deployment: ${proof.deployedLink}

Core Capabilities:
- Structured resume builder
- Deterministic ATS scoring
- Template switching
- PDF export with clean formatting
- Persistence + validation checklist
------------------------------------------`;
}
