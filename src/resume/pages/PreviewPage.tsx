import { useState } from 'react';
import { useResume } from '../context/ResumeContext';
import { ResumePreview } from '../components/ResumePreview';
import { TemplatePicker } from '../components/TemplatePicker';
import { ColorPicker } from '../components/ColorPicker';
import { ATSScore } from '../components/ATSScore';
import { getExportWarning, resumeToPlainText } from '../utils/export';

export function PreviewPage() {
  const { data } = useResume();
  const [copied, setCopied] = useState(false);
  const [warning, setWarning] = useState<string | null>(null);
  const [showToast, setShowToast] = useState(false);

  const handlePrint = () => {
    const w = getExportWarning(data);
    if (w) setWarning(w);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
    setTimeout(() => window.print(), 100);
  };

  const handleCopy = async () => {
    const w = getExportWarning(data);
    if (w) setWarning(w);
    const text = resumeToPlainText(data);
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
    <div className="preview-page">
      <div className="preview-controls" data-noprint>
        <div className="preview-pickers">
          <TemplatePicker />
          <ColorPicker />
          <ATSScore />
        </div>
        <div className="preview-export-buttons">
          <button type="button" className="btn-export" onClick={handlePrint}>
            Print / Save as PDF
          </button>
          <button type="button" className="btn-export" onClick={handleCopy}>
            {copied ? 'Copied!' : 'Copy Resume as Text'}
          </button>
        </div>
      </div>
      {showToast && (
        <div className="toast" data-noprint>
          PDF export ready! Check your downloads.
        </div>
      )}
      {warning && (
        <div className="export-warning" data-noprint>
          {warning}
        </div>
      )}
      <div className="preview-resume-wrapper resume-print-area">
        <ResumePreview />
      </div>
    </div>
  );
}
