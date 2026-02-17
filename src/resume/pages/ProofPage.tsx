import { useState } from 'react';
import { useResume } from '../context/ResumeContext';
import {
  getStepStatus,
  STEP_LABELS,
  isShipped,
  isValidUrl,
  getFinalSubmissionText,
  type ProofSubmission
} from '../utils/proof';

export function ProofPage() {
  const { data, proof, setProof } = useResume();
  const [copied, setCopied] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<keyof ProofSubmission, string>>>({});

  const stepStatus = getStepStatus(data);
  const shipped = isShipped(data, proof);

  const updateProof = (field: keyof ProofSubmission, value: string) => {
    setProof(p => ({ ...p, [field]: value }));
    setErrors(prev => {
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  const validateAndCopy = async () => {
    const next: Partial<Record<keyof ProofSubmission, string>> = {};
    if (!proof.lovableLink?.trim()) next.lovableLink = 'URL required';
    else if (!isValidUrl(proof.lovableLink)) next.lovableLink = 'Invalid URL';
    if (!proof.githubLink?.trim()) next.githubLink = 'URL required';
    else if (!isValidUrl(proof.githubLink)) next.githubLink = 'Invalid URL';
    if (!proof.deployedLink?.trim()) next.deployedLink = 'URL required';
    else if (!isValidUrl(proof.deployedLink)) next.deployedLink = 'Invalid URL';

    setErrors(next);
    if (Object.keys(next).length > 0) return;

    const text = getFinalSubmissionText(proof);
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      const ta = document.createElement('textarea');
      ta.value = text;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="proof-page">
      <h2>Proof & Submission</h2>

      {shipped && (
        <div className="proof-shipped-message">Project 3 Shipped Successfully.</div>
      )}

      <section className="proof-section">
        <h3>Step Completion Overview</h3>
        <ul className="proof-steps">
          {STEP_LABELS.map((label, i) => (
            <li key={i} className={stepStatus[i] ? 'completed' : ''}>
              {stepStatus[i] ? '✓' : '○'} {label}
            </li>
          ))}
        </ul>
      </section>

      <section className="proof-section">
        <h3>Artifact Collection (Required to mark Shipped)</h3>
        <div className="proof-inputs">
          <label>
            Lovable Project Link
            <input
              type="url"
              value={proof.lovableLink}
              onChange={e => updateProof('lovableLink', e.target.value)}
              placeholder="https://..."
              className={errors.lovableLink ? 'error' : ''}
            />
            {errors.lovableLink && <span className="proof-error">{errors.lovableLink}</span>}
          </label>
          <label>
            GitHub Repository Link
            <input
              type="url"
              value={proof.githubLink}
              onChange={e => updateProof('githubLink', e.target.value)}
              placeholder="https://github.com/..."
              className={errors.githubLink ? 'error' : ''}
            />
            {errors.githubLink && <span className="proof-error">{errors.githubLink}</span>}
          </label>
          <label>
            Deployed URL
            <input
              type="url"
              value={proof.deployedLink}
              onChange={e => updateProof('deployedLink', e.target.value)}
              placeholder="https://..."
              className={errors.deployedLink ? 'error' : ''}
            />
            {errors.deployedLink && <span className="proof-error">{errors.deployedLink}</span>}
          </label>
        </div>
      </section>

      <section className="proof-section proof-actions">
        <button type="button" className="btn-copy-final" onClick={validateAndCopy}>
          {copied ? 'Copied!' : 'Copy Final Submission'}
        </button>
      </section>
    </div>
  );
}
