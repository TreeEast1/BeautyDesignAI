import { PromptBuildOutput, SelectedProjectInput } from '@aesthetic-mirror/shared';

export type ProviderGenerateInput = {
  imageBuffer: Buffer;
  imageMimeType: string;
  selectedProjects: SelectedProjectInput[];
  prompt: PromptBuildOutput;
  mode: 'consultation' | 'fun';
};

export type ProviderGenerateOutput = {
  buffer: Buffer;
  mimeType: string;
  metadata: Record<string, unknown>;
};

export interface BeautyGenerationProvider {
  name: string;
  validateConfig(): void;
  healthCheck(): Promise<{ ok: boolean; message: string }>;
  generatePreview(input: ProviderGenerateInput): Promise<ProviderGenerateOutput>;
  normalizeResult(result: ProviderGenerateOutput): ProviderGenerateOutput;
}
