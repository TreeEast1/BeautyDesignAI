import { Module } from '@nestjs/common';
import { MockBeautyProvider } from './mock.provider';
import { DoubaoSeedreamProvider } from './doubao.provider';
import { FutureCustomEditProvider } from './future.provider';
import { ProviderRegistryService } from './provider-registry.service';
import { ProvidersController } from './providers.controller';

@Module({
  providers: [MockBeautyProvider, DoubaoSeedreamProvider, FutureCustomEditProvider, ProviderRegistryService],
  controllers: [ProvidersController],
  exports: [ProviderRegistryService]
})
export class ProvidersModule {}
