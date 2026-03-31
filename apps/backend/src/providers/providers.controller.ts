import { Controller, Get } from '@nestjs/common';
import { ProviderRegistryService } from './provider-registry.service';

@Controller('providers')
export class ProvidersController {
  constructor(private readonly providerRegistry: ProviderRegistryService) {}

  @Get('health')
  async health() {
    const providers = this.providerRegistry.listProviders();
    const result = await Promise.all(
      providers.map(async (provider) => ({
        name: provider.name,
        ...(await provider.healthCheck())
      }))
    );

    return {
      active: this.providerRegistry.getActiveProvider().name,
      providers: result
    };
  }
}
