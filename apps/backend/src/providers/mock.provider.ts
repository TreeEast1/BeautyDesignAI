import { Injectable } from '@nestjs/common';
import sharp from 'sharp';
import { BeautyGenerationProvider, ProviderGenerateInput, ProviderGenerateOutput } from './provider.interface';

@Injectable()
export class MockBeautyProvider implements BeautyGenerationProvider {
  name = 'mock';

  validateConfig() {}

  async healthCheck() {
    return { ok: true, message: 'Mock provider ready' };
  }

  async generatePreview(input: ProviderGenerateInput): Promise<ProviderGenerateOutput> {
    const label = input.selectedProjects.slice(0, 3).map((item) => item.projectId).join(' / ') || 'preview';
    const image = sharp(input.imageBuffer);
    const base = await image.metadata();
    const width = base.width ?? 960;
    const height = base.height ?? 1280;
    const svg = `
      <svg width="${width}" height="${height}">
        <defs>
          <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stop-color="rgba(220,208,255,0.20)"/>
            <stop offset="100%" stop-color="rgba(255,226,235,0.18)"/>
          </linearGradient>
        </defs>
        <rect width="100%" height="100%" fill="url(#g)" />
        <rect x="32" y="32" width="${width - 64}" height="160" rx="28" fill="rgba(255,255,255,0.45)" />
        <text x="64" y="92" font-size="34" font-family="Arial" fill="#3F3258">AestheticMirror Demo Preview</text>
        <text x="64" y="136" font-size="24" font-family="Arial" fill="#6D5E86">${label}</text>
        <text x="64" y="172" font-size="20" font-family="Arial" fill="#7A7190">For visual reference only</text>
      </svg>
    `;

    const buffer = await image
      .modulate({ saturation: 1.03, brightness: 1.02 })
      .linear(1.02, -4)
      .composite([{ input: Buffer.from(svg), top: 0, left: 0 }])
      .jpeg({ quality: 92 })
      .toBuffer();

    return {
      buffer,
      mimeType: 'image/jpeg',
      metadata: {
        mock: true,
        mode: input.mode
      }
    };
  }

  normalizeResult(result: ProviderGenerateOutput) {
    return result;
  }
}
