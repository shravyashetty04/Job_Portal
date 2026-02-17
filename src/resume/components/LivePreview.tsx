import { useResume } from '../context/ResumeContext';
import { ResumePreview } from './ResumePreview';

export function LivePreview() {
  const { data } = useResume();
  const hasContent =
    data.personal?.name ||
    data.personal?.email ||
    data.personal?.phone ||
    data.personal?.location ||
    data.summary?.trim() ||
    (data.education || []).some(e => e.degree || e.school || e.dates) ||
    (data.experience || []).some(e => e.title || e.company || e.description) ||
    (data.projects || []).some(p => p.title || p.description) ||
    (data.skills?.technical?.length ?? 0) + (data.skills?.soft?.length ?? 0) + (data.skills?.tools?.length ?? 0) > 0 ||
    data.links?.github ||
    data.links?.linkedin;

  return (
    <div className="live-preview">
      {hasContent ? (
        <ResumePreview />
      ) : (
        <div className="preview-empty">Live preview will appear here as you fill the form.</div>
      )}
    </div>
  );
}
