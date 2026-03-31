import { Controller, Get } from '@nestjs/common';
import { DISCLAIMER_SECTIONS, PROJECT_CATALOG, STYLE_PRESETS } from '@aesthetic-mirror/shared';

@Controller('catalog')
export class CatalogController {
  @Get()
  getCatalog() {
    return {
      projects: PROJECT_CATALOG,
      styles: STYLE_PRESETS,
      disclaimers: DISCLAIMER_SECTIONS,
      featureFlags: {
        allowFunMode: process.env.FEATURE_ALLOW_FUN_MODE === 'true',
        watermark: process.env.FEATURE_WATERMARK === 'true'
      }
    };
  }
}
