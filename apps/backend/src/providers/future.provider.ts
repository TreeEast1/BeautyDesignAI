import { Injectable } from '@nestjs/common';
import { BeautyGenerationProvider, ProviderGenerateInput, ProviderGenerateOutput } from './provider.interface';

@Injectable()
export class FutureCustomEditProvider implements BeautyGenerationProvider {
  name = 'future-custom-edit';

  validateConfig() {}

  async healthCheck() {
    return { ok: true, message: 'Future custom edit provider placeholder ready' };
  }

  async generatePreview(_: ProviderGenerateInput): Promise<ProviderGenerateOutput> {
    throw new Error('FutureCustomEditProvider is not implemented yet.');
  }

  normalizeResult(result: ProviderGenerateOutput) {
    return result;
  }
}
