import { useResume } from '../context/ResumeContext';
import type { ResumeTemplate } from '../types';

const TEMPLATES: { key: ResumeTemplate; label: string; description: string }[] = [
  { key: 'classic', label: 'Classic', description: 'Traditional single-column, serif headings, horizontal rules' },
  { key: 'modern', label: 'Modern', description: 'Two-column with colored sidebar' },
  { key: 'minimal', label: 'Minimal', description: 'Clean single-column, no borders, generous whitespace' }
];

export function TemplatePicker() {
  const { template, setTemplate } = useResume();

  return (
    <div className="template-picker" data-noprint>
      <div className="template-picker-label">Template</div>
      <div className="template-thumbnails">
        {TEMPLATES.map(({ key, label, description }) => (
          <button
            key={key}
            type="button"
            className={`template-thumbnail ${template === key ? 'active' : ''}`}
            onClick={() => setTemplate(key)}
            title={description}
          >
            <div className={`template-thumbnail-preview template-thumb-${key}`}>
              {template === key && <span className="template-checkmark">✓</span>}
            </div>
            <div className="template-thumbnail-label">{label}</div>
          </button>
        ))}
      </div>
    </div>
  );
}
