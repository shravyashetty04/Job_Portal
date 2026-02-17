import { useResume } from '../context/ResumeContext';
import type { ResumeData, ResumeTemplate, ColorTheme } from '../types';

const COLOR_MAP: Record<ColorTheme, string> = {
  teal: 'hsl(168, 60%, 40%)',
  navy: 'hsl(220, 60%, 35%)',
  burgundy: 'hsl(345, 60%, 35%)',
  forest: 'hsl(150, 50%, 30%)',
  charcoal: 'hsl(0, 0%, 25%)'
};

export function ResumePreview({ data, template, colorTheme }: { data?: ResumeData; template?: ResumeTemplate; colorTheme?: ColorTheme }) {
  const ctx = useResume();
  const d = data ?? ctx.data;
  const t = template ?? ctx.template;
  const c = colorTheme ?? ctx.colorTheme;
  return <ResumePreviewContent data={d} template={t} colorTheme={c} />;
}

function ResumePreviewContent({ data, template, colorTheme }: { data: ResumeData; template: ResumeTemplate; colorTheme: ColorTheme }) {
  const allSkills = [
    ...(data.skills?.technical || []),
    ...(data.skills?.soft || []),
    ...(data.skills?.tools || [])
  ];
  const hasPersonal = data.personal?.name || data.personal?.email || data.personal?.phone || data.personal?.location;
  const hasSummary = data.summary?.trim();
  const hasEducation = data.education?.some(e => e.degree || e.school || e.dates);
  const hasExperience = data.experience?.some(e => e.title || e.company || e.description);
  const hasProjects = data.projects?.some(p => p.title || p.description);
  const hasLinks = data.links?.github || data.links?.linkedin;

  const templateClass = `resume-template-${template}`;
  const accentColor = COLOR_MAP[colorTheme];

  const style = { '--accent-color': accentColor } as React.CSSProperties;

  if (template === 'modern') {
    return (
      <div className={`resume-preview ${templateClass}`} style={style}>
        <div className="modern-layout">
          <div className="modern-sidebar">
            {hasPersonal && (
              <div className="modern-header">
                <h1 className="preview-name">{data.personal?.name}</h1>
                <div className="preview-contact">
                  {[data.personal?.email, data.personal?.phone, data.personal?.location].filter(Boolean).join(' · ')}
                </div>
              </div>
            )}
            {allSkills.length > 0 && (
              <section className="preview-section">
                <h2 className="preview-section-title">Skills</h2>
                <div className="preview-skills-grouped">
                  {data.skills?.technical?.length ? (
                    <div className="skill-group">
                      <span className="skill-group-label">Technical</span>
                      <div className="skill-pills">{data.skills.technical.map((s, i) => <span key={i} className="skill-pill">{s}</span>)}</div>
                    </div>
                  ) : null}
                  {data.skills?.soft?.length ? (
                    <div className="skill-group">
                      <span className="skill-group-label">Soft</span>
                      <div className="skill-pills">{data.skills.soft.map((s, i) => <span key={i} className="skill-pill">{s}</span>)}</div>
                    </div>
                  ) : null}
                  {data.skills?.tools?.length ? (
                    <div className="skill-group">
                      <span className="skill-group-label">Tools</span>
                      <div className="skill-pills">{data.skills.tools.map((s, i) => <span key={i} className="skill-pill">{s}</span>)}</div>
                    </div>
                  ) : null}
                </div>
              </section>
            )}
            {hasLinks && (
              <section className="preview-section">
                <h2 className="preview-section-title">Links</h2>
                <div className="preview-links">
                  {data.links?.github && <a href={data.links.github} target="_blank" rel="noreferrer">GitHub</a>}
                  {data.links?.linkedin && <a href={data.links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>}
                </div>
              </section>
            )}
          </div>
          <div className="modern-main">
            {hasSummary && (
              <section className="preview-section">
                <h2 className="preview-section-title">Summary</h2>
                <p className="preview-summary">{data.summary}</p>
              </section>
            )}
            {hasExperience && (
              <section className="preview-section">
                <h2 className="preview-section-title">Experience</h2>
                {(data.experience || []).map(e => (e.title || e.company || e.description) ? (
                  <div key={e.id} className="preview-entry">
                    <strong>{e.title}</strong> @ {e.company} {e.dates ? `— ${e.dates}` : ''}
                    {e.description && (
                      <ul className="preview-bullets">
                        {e.description.split('\n').filter(Boolean).map((b, i) => <li key={i}>{b}</li>)}
                      </ul>
                    )}
                  </div>
                ) : null)}
              </section>
            )}
            {hasProjects && (
              <section className="preview-section">
                <h2 className="preview-section-title">Projects</h2>
                {(data.projects || []).map(p => (p.title || p.description) ? (
                  <div key={p.id} className="preview-project-card">
                    <div className="preview-project-title">{p.title}</div>
                    <p className="preview-project-desc">{p.description}</p>
                    {p.techStack?.length ? (
                      <div className="preview-tech-pills">
                        {p.techStack.map((t, i) => <span key={i} className="tech-pill">{t}</span>)}
                      </div>
                    ) : null}
                    {(p.liveUrl || p.githubUrl) && (
                      <div className="preview-project-links">
                        {p.liveUrl && <a href={p.liveUrl} target="_blank" rel="noreferrer">🔗</a>}
                        {p.githubUrl && <a href={p.githubUrl} target="_blank" rel="noreferrer">GitHub</a>}
                      </div>
                    )}
                  </div>
                ) : null)}
              </section>
            )}
            {hasEducation && (
              <section className="preview-section">
                <h2 className="preview-section-title">Education</h2>
                {(data.education || []).map(e => (e.degree || e.school || e.dates) ? (
                  <div key={e.id} className="preview-entry">
                    <strong>{e.degree}</strong> — {e.school} — {e.dates}
                  </div>
                ) : null)}
              </section>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`resume-preview ${templateClass}`} style={style}>
      {hasPersonal && (
        <div className="preview-header">
          <h1 className="preview-name">{data.personal?.name}</h1>
          <div className="preview-contact">
            {[data.personal?.email, data.personal?.phone, data.personal?.location].filter(Boolean).join(' · ')}
          </div>
        </div>
      )}
      {hasSummary && (
        <section className="preview-section">
          <h2 className="preview-section-title">Summary</h2>
          <p className="preview-summary">{data.summary}</p>
        </section>
      )}
      {hasEducation && (
        <section className="preview-section">
          <h2 className="preview-section-title">Education</h2>
          {(data.education || []).map(e => (e.degree || e.school || e.dates) ? (
            <div key={e.id} className="preview-entry">
              <strong>{e.degree}</strong> — {e.school} — {e.dates}
            </div>
          ) : null)}
        </section>
      )}
      {hasExperience && (
        <section className="preview-section">
          <h2 className="preview-section-title">Experience</h2>
          {(data.experience || []).map(e => (e.title || e.company || e.description) ? (
            <div key={e.id} className="preview-entry">
              <strong>{e.title}</strong> @ {e.company} {e.dates ? `— ${e.dates}` : ''}
              {e.description && (
                <ul className="preview-bullets">
                  {e.description.split('\n').filter(Boolean).map((b, i) => <li key={i}>{b}</li>)}
                </ul>
              )}
            </div>
          ) : null)}
        </section>
      )}
      {hasProjects && (
        <section className="preview-section">
          <h2 className="preview-section-title">Projects</h2>
          {(data.projects || []).map(p => (p.title || p.description) ? (
            <div key={p.id} className="preview-project-card">
              <div className="preview-project-title">{p.title}</div>
              <p className="preview-project-desc">{p.description}</p>
              {p.techStack?.length ? (
                <div className="preview-tech-pills">
                  {p.techStack.map((t, i) => <span key={i} className="tech-pill">{t}</span>)}
                </div>
              ) : null}
              {(p.liveUrl || p.githubUrl) && (
                <div className="preview-project-links">
                  {p.liveUrl && <a href={p.liveUrl} target="_blank" rel="noreferrer">🔗</a>}
                  {p.githubUrl && <a href={p.githubUrl} target="_blank" rel="noreferrer">GitHub</a>}
                </div>
              )}
            </div>
          ) : null)}
        </section>
      )}
      {allSkills.length > 0 && (
        <section className="preview-section">
          <h2 className="preview-section-title">Skills</h2>
          <div className="preview-skills-grouped">
            {data.skills?.technical?.length ? (
              <div className="skill-group">
                <span className="skill-group-label">Technical</span>
                <div className="skill-pills">{data.skills.technical.map((s, i) => <span key={i} className="skill-pill">{s}</span>)}</div>
              </div>
            ) : null}
            {data.skills?.soft?.length ? (
              <div className="skill-group">
                <span className="skill-group-label">Soft</span>
                <div className="skill-pills">{data.skills.soft.map((s, i) => <span key={i} className="skill-pill">{s}</span>)}</div>
              </div>
            ) : null}
            {data.skills?.tools?.length ? (
              <div className="skill-group">
                <span className="skill-group-label">Tools</span>
                <div className="skill-pills">{data.skills.tools.map((s, i) => <span key={i} className="skill-pill">{s}</span>)}</div>
              </div>
            ) : null}
          </div>
        </section>
      )}
      {hasLinks && (
        <section className="preview-section">
          <h2 className="preview-section-title">Links</h2>
          <div className="preview-links">
            {data.links?.github && <a href={data.links.github} target="_blank" rel="noreferrer">GitHub</a>}
            {data.links?.linkedin && <a href={data.links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>}
          </div>
        </section>
      )}
    </div>
  );
}
