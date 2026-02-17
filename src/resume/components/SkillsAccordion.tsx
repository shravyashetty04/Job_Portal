import { useState } from 'react';
import { useResume } from '../context/ResumeContext';
import { TagInput } from './TagInput';
import type { SkillsData } from '../types';

const SUGGESTED_SKILLS: SkillsData = {
  technical: ['TypeScript', 'React', 'Node.js', 'PostgreSQL', 'GraphQL'],
  soft: ['Team Leadership', 'Problem Solving'],
  tools: ['Git', 'Docker', 'AWS']
};

const CATEGORIES = [
  { key: 'technical' as const, label: 'Technical Skills' },
  { key: 'soft' as const, label: 'Soft Skills' },
  { key: 'tools' as const, label: 'Tools & Technologies' }
];

export function SkillsAccordion() {
  const { data, updateData } = useResume();
  const [expanded, setExpanded] = useState<Set<string>>(new Set(['technical']));
  const [loading, setLoading] = useState(false);

  const skills = data.skills || { technical: [], soft: [], tools: [] };

  const toggle = (key: string) => {
    setExpanded(prev => {
      const next = new Set(prev);
      if (next.has(key)) next.delete(key);
      else next.add(key);
      return next;
    });
  };

  const updateSkills = (key: keyof SkillsData, value: string[]) => {
    updateData(d => ({
      ...d,
      skills: { ...d.skills, [key]: value }
    }));
  };

  const suggestSkills = () => {
    setLoading(true);
    setTimeout(() => {
      updateData(d => ({
        ...d,
        skills: {
          technical: [...new Set([...(d.skills?.technical || []), ...SUGGESTED_SKILLS.technical])],
          soft: [...new Set([...(d.skills?.soft || []), ...SUGGESTED_SKILLS.soft])],
          tools: [...new Set([...(d.skills?.tools || []), ...SUGGESTED_SKILLS.tools])]
        }
      }));
      setLoading(false);
    }, 1000);
  };

  return (
    <div className="skills-accordion">
      <div className="section-header-row">
        <h3>Skills</h3>
        <button type="button" className="btn-suggest" onClick={suggestSkills} disabled={loading}>
          {loading ? 'Adding…' : '✨ Suggest Skills'}
        </button>
      </div>
      {CATEGORIES.map(({ key, label }) => {
        const list = skills[key] || [];
        const isOpen = expanded.has(key);
        return (
          <div key={key} className="accordion-item">
            <button
              type="button"
              className="accordion-header"
              onClick={() => toggle(key)}
              aria-expanded={isOpen}
            >
              {label} ({list.length})
              <span className="accordion-icon">{isOpen ? '−' : '+'}</span>
            </button>
            {isOpen && (
              <div className="accordion-body">
                <TagInput value={list} onChange={v => updateSkills(key, v)} />
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
