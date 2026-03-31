import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { BeautyGenerationProvider } from './provider.interface';
import { MockBeautyProvider } from './mock.provider';
import { DoubaoSeedreamProvider } from './doubao.provider';
import { FutureCustomEditProvider } from './future.provider';

@Injectable()
export class ProviderRegistryService {
  constructor(
    private readonly configService: ConfigService,
    private readonly mockProvider: MockBeautyProvider,
    private readonly doubaoProvider: DoubaoSeedreamProvider,
    private readonly futureProvider: FutureCustomEditProvider
  ) {}

  getActiveProvider(): BeautyGenerationProvider {
    if (this.configService.get<boolean>('DOUBAO_ENABLED')) {
      return this.doubaoProvider;
    }

    if (this.configService.get<boolean>('FEATURE_MOCK_GENERATION')) {
      return this.mockProvider;
    }

    return this.futureProvider;
  }

  listProviders() {
    return [this.mockProvider, this.doubaoProvider, this.futureProvider];
  }
}
