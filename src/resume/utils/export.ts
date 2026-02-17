import type { ResumeData } from '../types';

export function getExportWarning(data: ResumeData): string | null {
  const noName = !(data.personal?.name?.trim());
  const noContent = ((data.experience?.length ?? 0) === 0) && ((data.projects?.length ?? 0) === 0);
  if (noName || noContent) return 'Your resume may look incomplete.';
  return null;
}

export function resumeToPlainText(data: ResumeData): string {
  const lines: string[] = [];

  if (data.personal?.name) lines.push(data.personal.name);
  const contact = [data.personal?.email, data.personal?.phone, data.personal?.location]
    .filter(Boolean).join(' | ');
  if (contact) lines.push(contact);
  lines.push('');

  if (data.summary?.trim()) {
    lines.push('Summary');
    lines.push(data.summary.trim());
    lines.push('');
  }

  if (data.education?.some(e => e.degree || e.school || e.dates)) {
    lines.push('Education');
    data.education.forEach(e => {
      lines.push(`${e.degree || ''} — ${e.school || ''} — ${e.dates || ''}`);
    });
    lines.push('');
  }

  if (data.experience?.some(e => e.title || e.company)) {
    lines.push('Experience');
    data.experience.forEach(e => {
      const exp = e as { description?: string };
      lines.push(`${e.title || ''} @ ${e.company || ''} — ${e.dates || ''}`);
      (exp.description?.split('\n') || []).forEach(b => b.trim() && lines.push('  • ' + b.trim()));
    });
    lines.push('');
  }

  if (data.projects?.some(p => p.title || p.description)) {
    lines.push('Projects');
    data.projects.forEach(p => {
      lines.push(`${p.title || ''}${p.githubUrl ? ' — ' + p.githubUrl : ''}`);
      if (p.description?.trim()) lines.push('  ' + p.description.trim().replace(/\n/g, '\n  '));
    });
    lines.push('');
  }

  const allSkills = [
    ...(data.skills?.technical || []),
    ...(data.skills?.soft || []),
    ...(data.skills?.tools || [])
  ];
  if (allSkills.length) {
    lines.push('Skills');
    lines.push(allSkills.join(', '));
    lines.push('');
  }

  const links = [data.links?.github, data.links?.linkedin].filter(Boolean);
  if (links.length) {
    lines.push('Links');
    lines.push(links.join(' | '));
  }

  return lines.join('\n');
}
