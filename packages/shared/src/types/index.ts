export type ProjectIntensity = 'light' | 'medium' | 'strong';
export type GenerationMode = 'consultation' | 'fun';

export type ProjectCatalogItem = {
  id: string;
  category: string;
  name: string;
  summary: string;
  defaultNaturalness: number;
  styleHints: string[];
};

export type StylePreset = {
  id: string;
  label: string;
  summary: string;
  promptTone: string;
};

export type DisclaimerSection = {
  id: string;
  title: string;
  body: string[];
};

export type FaceAnalysisSummary = {
  accepted: boolean;
  faceCount: number;
  frontalScore: number;
  blurScore: number;
  occlusionScore: number;
  requiresAgeConfirmation: boolean;
  reasons: string[];
};

export type SelectedProjectInput = {
  projectId: string;
  intensity: ProjectIntensity;
  naturalness: number;
  styleDirection?: string;
  note?: string;
};

export type PromptBuildInput = {
  projects: SelectedProjectInput[];
  stylePresetId: string;
  mode: GenerationMode;
  userNote?: string;
};

export type PromptBuildOutput = {
  version: string;
  prompt: string;
  negativePrompt: string;
  safetyPrompt: string;
  metadata: Record<string, unknown>;
};
