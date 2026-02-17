import { useState } from 'react';
import { useResume } from '../context/ResumeContext';
import { TagInput } from './TagInput';
import { getBulletSuggestions } from '../utils/ats';
import type { ProjectEntry } from '../types';

export function ProjectsAccordion() {
  const { data, updateData } = useResume();
  const [expanded, setExpanded] = useState<Set<string>>(new Set());
  const projects = data.projects || [];

  const toggle = (id: string) => {
    setExpanded(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const addProject = () => {
    const entry: ProjectEntry = {
      id: crypto.randomUUID(),
      title: '',
      description: '',
      techStack: []
    };
    updateData(d => ({ ...d, projects: [...(d.projects || []), entry] }));
    setExpanded(prev => new Set(prev).add(entry.id));
  };

  const updateProject = (id: string, updates: Partial<ProjectEntry>) => {
    updateData(d => ({
      ...d,
      projects: (d.projects || []).map(p => p.id === id ? { ...p, ...updates } : p)
    }));
  };

  const deleteProject = (id: string) => {
    updateData(d => ({
      ...d,
      projects: (d.projects || []).filter(p => p.id !== id)
    }));
    setExpanded(prev => {
      const next = new Set(prev);
      next.delete(id);
      return next;
    });
  };

  return (
    <div className="projects-accordion">
      <div className="section-header-row">
        <h3>Projects</h3>
        <button type="button" className="btn-add" onClick={addProject}>Add Project</button>
      </div>
      {projects.map(p => {
        const isOpen = expanded.has(p.id);
        const suggestions = getBulletSuggestions(p.description || '');
        return (
          <div key={p.id} className="accordion-item project-entry">
            <div className="accordion-header-row">
              <button
                type="button"
                className="accordion-header"
                onClick={() => toggle(p.id)}
                aria-expanded={isOpen}
              >
                {p.title || 'Untitled Project'}
                <span className="accordion-icon">{isOpen ? '−' : '+'}</span>
              </button>
              <button type="button" className="btn-delete" onClick={() => deleteProject(p.id)} aria-label="Delete">×</button>
            </div>
            {isOpen && (
              <div className="accordion-body">
                <label>
                  Project Title
                  <input
                    type="text"
                    value={p.title}
                    onChange={e => updateProject(p.id, { title: e.target.value })}
                    placeholder="e.g. E-Commerce Platform"
                  />
                </label>
                <label>
                  Description
                  <div className="char-counter-wrap">
                    <textarea
                      value={p.description}
                      onChange={e => {
                        const v = e.target.value.slice(0, 200);
                        updateProject(p.id, { description: v });
                      }}
                      placeholder="Describe the project..."
                      maxLength={200}
                      rows={3}
                    />
                    <span className="char-counter">{p.description.length}/200</span>
                  </div>
                  {suggestions.length > 0 && (
                    <span className="bullet-suggestion">{suggestions[0]}</span>
                  )}
                </label>
                <label>
                  Tech Stack
                  <TagInput value={p.techStack} onChange={v => updateProject(p.id, { techStack: v })} />
                </label>
                <label>
                  Live URL
                  <input
                    type="url"
                    value={p.liveUrl || ''}
                    onChange={e => updateProject(p.id, { liveUrl: e.target.value })}
                    placeholder="https://..."
                  />
                </label>
                <label>
                  GitHub URL
                  <input
                    type="url"
                    value={p.githubUrl || ''}
                    onChange={e => updateProject(p.id, { githubUrl: e.target.value })}
                    placeholder="https://github.com/..."
                  />
                </label>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
