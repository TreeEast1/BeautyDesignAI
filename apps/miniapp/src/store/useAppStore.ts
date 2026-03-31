import { create } from 'zustand';

type FaceAnalysisSummary = import('@aesthetic-mirror/shared').FaceAnalysisSummary;
type ProjectCatalogItem = import('@aesthetic-mirror/shared').ProjectCatalogItem;
type SelectedProjectInput = import('@aesthetic-mirror/shared').SelectedProjectInput;
type StylePreset = import('@aesthetic-mirror/shared').StylePreset;

type AppState = {
  catalog: ProjectCatalogItem[];
  styles: StylePreset[];
  disclaimers: { id: string; title: string; body: string[] }[];
  imagePath?: string;
  analysis?: FaceAnalysisSummary;
  selectedProjects: SelectedProjectInput[];
  selectedStyle?: string;
  mode: 'consultation' | 'fun';
  currentJobId?: string;
  previewImage?: string;
  summary?: Record<string, string>;
  setCatalog: (payload: Pick<AppState, 'catalog' | 'styles' | 'disclaimers'>) => void;
  setImagePath: (path: string) => void;
  setAnalysis: (analysis: FaceAnalysisSummary) => void;
  toggleProject: (project: SelectedProjectInput) => void;
  updateProject: (projectId: string, patch: Partial<SelectedProjectInput>) => void;
  setStyle: (styleId: string) => void;
  setMode: (mode: 'consultation' | 'fun') => void;
  setJobId: (jobId: string) => void;
  setPreviewImage: (url: string) => void;
  setSummary: (summary: Record<string, string>) => void;
};

export const useAppStore = create<AppState>((set) => ({
  catalog: [],
  styles: [],
  disclaimers: [],
  selectedProjects: [],
  mode: 'consultation',
  setCatalog: (payload) => set(payload),
  setImagePath: (path) => set({ imagePath: path }),
  setAnalysis: (analysis) => set({ analysis }),
  toggleProject: (project) =>
    set((state) => {
      const exists = state.selectedProjects.some((item) => item.projectId === project.projectId);
      return {
        selectedProjects: exists
          ? state.selectedProjects.filter((item) => item.projectId !== project.projectId)
          : [...state.selectedProjects, project]
      };
    }),
  updateProject: (projectId, patch) =>
    set((state) => ({
      selectedProjects: state.selectedProjects.map((item) => (item.projectId === projectId ? { ...item, ...patch } : item))
    })),
  setStyle: (styleId) => set({ selectedStyle: styleId }),
  setMode: (mode) => set({ mode }),
  setJobId: (jobId) => set({ currentJobId: jobId }),
  setPreviewImage: (url) => set({ previewImage: url }),
  setSummary: (summary) => set({ summary })
}));
