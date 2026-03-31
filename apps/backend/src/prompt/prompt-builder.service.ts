import { Injectable } from '@nestjs/common';
import { PromptBuildInput, PromptBuildOutput, PROJECT_CATALOG, STYLE_PRESETS } from '@aesthetic-mirror/shared';
import {
  CORE_IDENTITY_PROMPT,
  INTENSITY_PROMPTS,
  NEGATIVE_PROMPT,
  PROJECT_PROMPT_MAP,
  PROMPT_VERSION,
  SAFETY_PROMPT,
  STYLE_PROMPT_MAP
} from './templates';

@Injectable()
export class PromptBuilderService {
  build(input: PromptBuildInput): PromptBuildOutput {
    const stylePreset = STYLE_PRESETS.find((item) => item.id === input.stylePresetId) ?? STYLE_PRESETS[0];

    const projectLines = input.projects.map((project) => {
      const catalog = PROJECT_CATALOG.find((item) => item.id === project.projectId);
      const fragment = PROJECT_PROMPT_MAP[project.projectId] ?? catalog?.summary ?? project.projectId;
      const intensity = INTENSITY_PROMPTS[project.intensity];
      const naturalnessHint =
        project.naturalness >= 80
          ? 'prioritize naturalness and restrained editing'
          : project.naturalness >= 60
            ? 'balance visible refinement with recognizability'
            : 'allow somewhat stronger visible changes but still keep realistic anatomy';

      return [fragment, intensity, naturalnessHint, project.styleDirection, project.note].filter(Boolean).join(', ');
    });

    const prompt = [
      'High-quality realistic portrait edit.',
      CORE_IDENTITY_PROMPT,
      `Editing mode: ${input.mode}.`,
      ...projectLines,
      `Style direction: ${STYLE_PROMPT_MAP[stylePreset.id]}.`,
      input.userNote ? `User note: ${input.userNote}.` : '',
      'Professional portrait lighting, realistic camera detail, natural skin texture, balanced facial anatomy.'
    ]
      .filter(Boolean)
      .join(' ');

    return {
      version: PROMPT_VERSION,
      prompt,
      negativePrompt: NEGATIVE_PROMPT,
      safetyPrompt: SAFETY_PROMPT,
      metadata: {
        stylePreset,
        projects: input.projects,
        examples: [
          {
            input: 'nose bridge enhancement + jawline refinement, light, natural glow-up, naturalness high',
            output:
              'High-quality realistic portrait edit focused on subtle refinement only, preserve identity, slightly enhance nose bridge definition, gently refine jawline, maintain natural skin and original proportions, elegant natural beauty result, realistic studio portrait look.'
          },
          {
            input: 'double eyelid enhancement + tear trough softening + smoother skin, medium, soft Korean',
            output:
              'Realistic face edit, preserve identity, naturally define eyelid crease, soften tear trough appearance, improve skin smoothness while preserving texture, soft Korean aesthetic, no exaggerated changes.'
          }
        ]
      }
    };
  }
}
