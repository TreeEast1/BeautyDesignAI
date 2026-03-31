import { ConfigService } from '@nestjs/config';
import { ProviderRegistryService } from '../src/providers/provider-registry.service';
import { MockBeautyProvider } from '../src/providers/mock.provider';
import { DoubaoSeedreamProvider } from '../src/providers/doubao.provider';
import { FutureCustomEditProvider } from '../src/providers/future.provider';

describe('ProviderRegistryService', () => {
  it('prefers doubao when enabled', () => {
    const config = new ConfigService({ DOUBAO_ENABLED: true, FEATURE_MOCK_GENERATION: true });
    const service = new ProviderRegistryService(
      config,
      new MockBeautyProvider(),
      new DoubaoSeedreamProvider(config),
      new FutureCustomEditProvider()
    );
    expect(service.getActiveProvider().name).toBe('doubao-seedream');
  });

  it('falls back to mock when mock mode enabled', () => {
    const config = new ConfigService({ DOUBAO_ENABLED: false, FEATURE_MOCK_GENERATION: true });
    const service = new ProviderRegistryService(
      config,
      new MockBeautyProvider(),
      new DoubaoSeedreamProvider(config),
      new FutureCustomEditProvider()
    );
    expect(service.getActiveProvider().name).toBe('mock');
  });
});
