import { PromptBuilderService } from '../src/prompt/prompt-builder.service';

describe('PromptBuilderService', () => {
  const service = new PromptBuilderService();

  it('builds identity-preserving prompt metadata', () => {
    const output = service.build({
      projects: [
        { projectId: 'nose_bridge_enhancement', intensity: 'light', naturalness: 90 },
        { projectId: 'jawline_refinement', intensity: 'light', naturalness: 85 }
      ],
      stylePresetId: 'natural_glow_up',
      mode: 'consultation'
    });

    expect(output.prompt).toContain('Preserve the person');
    expect(output.prompt).toContain('nose bridge');
    expect(output.negativePrompt).toContain('identity drift');
    expect(output.metadata).toHaveProperty('examples');
  });
});
