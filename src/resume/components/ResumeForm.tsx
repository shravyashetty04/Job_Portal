import { useState } from 'react';
import { useResume } from '../context/ResumeContext';
import { SkillsAccordion } from './SkillsAccordion';
import { ProjectsAccordion } from './ProjectsAccordion';
import { getBulletSuggestions } from '../utils/ats';
import { SAMPLE_DATA } from '../utils/sampleData';
import type { EducationEntry, ExperienceEntry } from '../types';

export function ResumeForm() {
  const { data, updateData } = useResume();
  const [expandedExp, setExpandedExp] = useState<Set<string>>(new Set());
  const [expandedEdu, setExpandedEdu] = useState<Set<string>>(new Set());

  const toggleExp = (id: string) => {
    setExpandedExp(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleEdu = (id: string) => {
    setExpandedEdu(prev => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const loadSample = () => {
    updateData(() => SAMPLE_DATA);
  };

  const updatePersonal = (field: string, value: string) => {
    updateData(d => ({
      ...d,
      personal: { ...d.personal, [field]: value }
    }));
  };

  const addEducation = () => {
    const entry: EducationEntry = { id: crypto.randomUUID(), degree: '', school: '', dates: '' };
    updateData(d => ({ ...d, education: [...(d.education || []), entry] }));
    setExpandedEdu(prev => new Set(prev).add(entry.id));
  };

  const updateEducation = (id: string, updates: Partial<EducationEntry>) => {
    updateData(d => ({
      ...d,
      education: (d.education || []).map(e => e.id === id ? { ...e, ...updates } : e)
    }));
  };

  const deleteEducation = (id: string) => {
    updateData(d => ({ ...d, education: (d.education || []).filter(e => e.id !== id) }));
    setExpandedEdu(prev => { const n = new Set(prev); n.delete(id); return n; });
  };

  const addExperience = () => {
    const entry: ExperienceEntry = { id: crypto.randomUUID(), title: '', company: '', dates: '', description: '' };
    updateData(d => ({ ...d, experience: [...(d.experience || []), entry] }));
    setExpandedExp(prev => new Set(prev).add(entry.id));
  };

  const updateExperience = (id: string, updates: Partial<ExperienceEntry>) => {
    updateData(d => ({
      ...d,
      experience: (d.experience || []).map(e => e.id === id ? { ...e, ...updates } : e)
    }));
  };

  const deleteExperience = (id: string) => {
    updateData(d => ({ ...d, experience: (d.experience || []).filter(e => e.id !== id) }));
    setExpandedExp(prev => { const n = new Set(prev); n.delete(id); return n; });
  };

  const updateLinks = (field: 'github' | 'linkedin', value: string) => {
    updateData(d => ({
      ...d,
      links: { ...d.links, [field]: value || undefined }
    }));
  };

  return (
    <div className="resume-form">
      <div className="form-actions">
        <button type="button" className="btn-load-sample" onClick={loadSample}>
          Load Sample Data
        </button>
      </div>

      <section className="form-section">
        <h3>Personal Info</h3>
        <label>Name<input type="text" value={data.personal?.name || ''} onChange={e => updatePersonal('name', e.target.value)} placeholder="Your name" /></label>
        <label>Email<input type="email" value={data.personal?.email || ''} onChange={e => updatePersonal('email', e.target.value)} placeholder="email@example.com" /></label>
        <label>Phone<input type="tel" value={data.personal?.phone || ''} onChange={e => updatePersonal('phone', e.target.value)} placeholder="+1 (555) 123-4567" /></label>
        <label>Location<input type="text" value={data.personal?.location || ''} onChange={e => updatePersonal('location', e.target.value)} placeholder="City, State" /></label>
      </section>

      <section className="form-section">
        <h3>Summary</h3>
        <textarea value={data.summary || ''} onChange={e => updateData(d => ({ ...d, summary: e.target.value }))} placeholder="Professional summary..." rows={4} />
      </section>

      <section className="form-section">
        <div className="section-header-row">
          <h3>Education</h3>
          <button type="button" className="btn-add" onClick={addEducation}>Add Entry</button>
        </div>
        {(data.education || []).map(e => {
          const isOpen = expandedEdu.has(e.id);
          return (
            <div key={e.id} className="accordion-item">
              <div className="accordion-header-row">
                <button type="button" className="accordion-header" onClick={() => toggleEdu(e.id)} aria-expanded={isOpen}>
                  {e.degree || e.school || 'Education entry'}
                  <span className="accordion-icon">{isOpen ? '−' : '+'}</span>
                </button>
                <button type="button" className="btn-delete" onClick={() => deleteEducation(e.id)} aria-label="Delete">×</button>
              </div>
              {isOpen && (
                <div className="accordion-body">
                  <label>Degree<input type="text" value={e.degree} onChange={ev => updateEducation(e.id, { degree: ev.target.value })} placeholder="B.S. Computer Science" /></label>
                  <label>School<input type="text" value={e.school} onChange={ev => updateEducation(e.id, { school: ev.target.value })} placeholder="University name" /></label>
                  <label>Dates<input type="text" value={e.dates} onChange={ev => updateEducation(e.id, { dates: ev.target.value })} placeholder="2018–2022" /></label>
                </div>
              )}
            </div>
          );
        })}
      </section>

      <section className="form-section">
        <div className="section-header-row">
          <h3>Experience</h3>
          <button type="button" className="btn-add" onClick={addExperience}>Add Entry</button>
        </div>
        {(data.experience || []).map(e => {
          const isOpen = expandedExp.has(e.id);
          const desc = e.description || '';
          const bullets = desc.split('\n').filter(Boolean);
          const suggestions = bullets.flatMap(b => getBulletSuggestions(b));
          return (
            <div key={e.id} className="accordion-item">
              <div className="accordion-header-row">
                <button type="button" className="accordion-header" onClick={() => toggleExp(e.id)} aria-expanded={isOpen}>
                  {e.title || e.company || 'Experience entry'}
                  <span className="accordion-icon">{isOpen ? '−' : '+'}</span>
                </button>
                <button type="button" className="btn-delete" onClick={() => deleteExperience(e.id)} aria-label="Delete">×</button>
              </div>
              {isOpen && (
                <div className="accordion-body">
                  <label>Title<input type="text" value={e.title} onChange={ev => updateExperience(e.id, { title: ev.target.value })} placeholder="Software Engineer" /></label>
                  <label>Company<input type="text" value={e.company} onChange={ev => updateExperience(e.id, { company: ev.target.value })} placeholder="Company name" /></label>
                  <label>Dates<input type="text" value={e.dates} onChange={ev => updateExperience(e.id, { dates: ev.target.value })} placeholder="2021–Present" /></label>
                  <label>
                    Description (one bullet per line)
                    <textarea value={desc} onChange={ev => updateExperience(e.id, { description: ev.target.value })} placeholder="Built feature X&#10;Improved performance by 50%&#10;Led team of 3" rows={4} />
                    {suggestions.length > 0 && (
                      <span className="bullet-suggestion">{suggestions[0]}</span>
                    )}
                  </label>
                </div>
              )}
            </div>
          );
        })}
      </section>

      <section className="form-section">
        <ProjectsAccordion />
      </section>

      <section className="form-section">
        <SkillsAccordion />
      </section>

      <section className="form-section">
        <h3>Links</h3>
        <label>GitHub<input type="url" value={data.links?.github || ''} onChange={e => updateLinks('github', e.target.value)} placeholder="https://github.com/username" /></label>
        <label>LinkedIn<input type="url" value={data.links?.linkedin || ''} onChange={e => updateLinks('linkedin', e.target.value)} placeholder="https://linkedin.com/in/username" /></label>
      </section>
    </div>
  );
}
