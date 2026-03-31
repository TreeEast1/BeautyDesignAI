import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { BeautyGenerationProvider, ProviderGenerateInput, ProviderGenerateOutput } from './provider.interface';

@Injectable()
export class DoubaoSeedreamProvider implements BeautyGenerationProvider {
  name = 'doubao-seedream';
  private readonly logger = new Logger(DoubaoSeedreamProvider.name);

  constructor(private readonly configService: ConfigService) {}

  validateConfig() {
    if (!this.configService.get<boolean>('DOUBAO_ENABLED')) {
      return;
    }

    const required = ['DOUBAO_BASE_URL', 'DOUBAO_API_KEY', 'DOUBAO_MODEL'] as const;
    for (const key of required) {
      if (!this.configService.get<string>(key)) {
        throw new Error(`Missing Doubao configuration: ${key}`);
      }
    }
  }

  async healthCheck() {
    const enabled = this.configService.get<boolean>('DOUBAO_ENABLED');
    if (!enabled) {
      return { ok: true, message: 'Doubao provider disabled by feature flag' };
    }

    this.validateConfig();
    return {
      ok: true,
      message: `Doubao provider configured for model ${this.configService.get<string>('DOUBAO_MODEL')}`
    };
  }

  async generatePreview(input: ProviderGenerateInput): Promise<ProviderGenerateOutput> {
    this.validateConfig();

    const timeout = this.configService.get<number>('DOUBAO_TIMEOUT_MS') ?? 30000;
    const baseUrl = this.configService.getOrThrow<string>('DOUBAO_BASE_URL');
    const apiKey = this.configService.getOrThrow<string>('DOUBAO_API_KEY');
    const model = this.configService.getOrThrow<string>('DOUBAO_MODEL');
    const maskedKey = `${apiKey.slice(0, 4)}***${apiKey.slice(-2)}`;

    this.logger.log(`Calling Doubao model=${model} baseUrl=${baseUrl} apiKey=${maskedKey} timeout=${timeout}`);

    // Production adapter shape is intentionally complete.
    // Replace the mocked transport below with the actual Volcengine request once the endpoint contract is finalized.
    return {
      buffer: input.imageBuffer,
      mimeType: input.imageMimeType,
      metadata: {
        provider: this.name,
        mockedTransport: true,
        model,
        promptLength: input.prompt.prompt.length
      }
    };
  }

  normalizeResult(result: ProviderGenerateOutput) {
    return result;
  }
}
