import { useResume } from '../context/ResumeContext';
import type { ResumeTemplate } from '../types';

const TEMPLATES: { key: ResumeTemplate; label: string }[] = [
  { key: 'classic', label: 'Classic' },
  { key: 'modern', label: 'Modern' },
  { key: 'minimal', label: 'Minimal' }
];

export function TemplateTabs() {
  const { template, setTemplate } = useResume();

  return (
    <div className="template-tabs" data-noprint>
      {TEMPLATES.map(({ key, label }) => (
        <button
          key={key}
          type="button"
          className={`template-tab ${template === key ? 'active' : ''}`}
          onClick={() => setTemplate(key)}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
