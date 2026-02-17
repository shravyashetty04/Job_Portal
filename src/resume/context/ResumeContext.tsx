import { createContext, useContext, useCallback, useState, useEffect, useRef } from 'react';
import type { ResumeData, ResumeTemplate, ProjectEntry, ColorTheme } from '../types';
import { loadProofSubmission, saveProofSubmission } from '../utils/proof';
import type { ProofSubmission } from '../utils/proof';

const STORAGE_KEY = 'resumeBuilderData';
const TEMPLATE_KEY = 'resumeBuilderTemplate';
const COLOR_KEY = 'resumeBuilderColor';

const defaultData: ResumeData = {
  personal: { name: '', email: '', phone: '', location: '' },
  summary: '',
  education: [],
  experience: [],
  projects: [],
  skills: { technical: [], soft: [], tools: [] },
  links: {}
};

function loadData(): ResumeData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultData;
    const parsed = JSON.parse(raw) as ResumeData;
    return {
      ...defaultData,
      ...parsed,
      skills: parsed.skills ? { technical: parsed.skills.technical || [], soft: parsed.skills.soft || [], tools: parsed.skills.tools || [] } : defaultData.skills,
      projects: (parsed.projects || []).map((p: Partial<ProjectEntry>) => ({
        id: p.id ?? crypto.randomUUID?.() ?? '',
        title: p.title ?? '',
        description: p.description ?? '',
        techStack: Array.isArray(p.techStack) ? p.techStack : [],
        liveUrl: p.liveUrl,
        githubUrl: p.githubUrl
      }))
    };
  } catch {
    return defaultData;
  }
}

function loadTemplate(): ResumeTemplate {
  const t = localStorage.getItem(TEMPLATE_KEY);
  if (t === 'classic' || t === 'modern' || t === 'minimal') return t;
  return 'classic';
}

function loadColorTheme(): ColorTheme {
  const c = localStorage.getItem(COLOR_KEY);
  if (c === 'teal' || c === 'navy' || c === 'burgundy' || c === 'forest' || c === 'charcoal') return c;
  return 'teal';
}

interface ResumeContextValue {
  data: ResumeData;
  template: ResumeTemplate;
  colorTheme: ColorTheme;
  proof: ProofSubmission;
  updateData: (updater: (d: ResumeData) => ResumeData) => void;
  setTemplate: (t: ResumeTemplate) => void;
  setColorTheme: (c: ColorTheme) => void;
  setProof: (p: ProofSubmission | ((prev: ProofSubmission) => ProofSubmission)) => void;
}

const ResumeContext = createContext<ResumeContextValue | null>(null);

export function ResumeProvider({ children }: { children: React.ReactNode }) {
  const [data, setData] = useState<ResumeData>(() => loadData());
  const [template, setTemplateState] = useState<ResumeTemplate>(() => loadTemplate());
  const [colorTheme, setColorThemeState] = useState<ColorTheme>(() => loadColorTheme());
  const [proof, setProofState] = useState<ProofSubmission>(() => loadProofSubmission());
  const debounceRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  const updateData = useCallback((updater: (d: ResumeData) => ResumeData) => {
    setData(prev => updater(prev));
  }, []);

  useEffect(() => {
    debounceRef.current = setTimeout(() => {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    }, 400);
    return () => clearTimeout(debounceRef.current);
  }, [data]);

  const setTemplate = useCallback((t: ResumeTemplate) => {
    setTemplateState(t);
    localStorage.setItem(TEMPLATE_KEY, t);
  }, []);

  const setColorTheme = useCallback((c: ColorTheme) => {
    setColorThemeState(c);
    localStorage.setItem(COLOR_KEY, c);
  }, []);

  const setProof = useCallback((p: ProofSubmission | ((prev: ProofSubmission) => ProofSubmission)) => {
    setProofState(prev => {
      const next = typeof p === 'function' ? p(prev) : p;
      saveProofSubmission(next);
      return next;
    });
  }, []);

  return (
    <ResumeContext.Provider value={{ data, template, colorTheme, proof, updateData, setTemplate, setColorTheme, setProof }}>
      {children}
    </ResumeContext.Provider>
  );
}

export function useResume() {
  const ctx = useContext(ResumeContext);
  if (!ctx) throw new Error('useResume must be used within ResumeProvider');
  return ctx;
}
