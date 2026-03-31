import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import * as Joi from 'joi';
import { AuthModule } from './auth/auth.module';
import { PrismaModule } from './prisma/prisma.module';
import { UploadsModule } from './uploads/uploads.module';
import { AnalysisModule } from './face-analysis/analysis.module';
import { PromptModule } from './prompt/prompt.module';
import { ProvidersModule } from './providers/providers.module';
import { GenerationModule } from './generation/generation.module';
import { UsersModule } from './users/users.module';
import { CatalogModule } from './catalog/catalog.module';
import { StorageModule } from './storage/storage.module';
import { AppController } from './app.controller';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: ['.env', '../../.env'],
      validationSchema: Joi.object({
        DATABASE_URL: Joi.string().required(),
        JWT_SECRET: Joi.string().required(),
        REDIS_URL: Joi.string().required(),
        PORT: Joi.number().default(3000),
        APP_ORIGIN: Joi.string().default('*'),
        STORAGE_DRIVER: Joi.string().default('local'),
        UPLOAD_BASE_URL: Joi.string().required(),
        FEATURE_MOCK_GENERATION: Joi.boolean().truthy('true').falsy('false').default(true),
        FEATURE_ALLOW_FUN_MODE: Joi.boolean().truthy('true').falsy('false').default(true),
        FEATURE_WATERMARK: Joi.boolean().truthy('true').falsy('false').default(true),
        DOUBAO_ENABLED: Joi.boolean().truthy('true').falsy('false').default(false),
        DOUBAO_BASE_URL: Joi.string().allow('').default(''),
        DOUBAO_API_KEY: Joi.string().allow('').default(''),
        DOUBAO_MODEL: Joi.string().allow('').default(''),
        DOUBAO_TIMEOUT_MS: Joi.number().default(30000),
        GENERATION_RETRY_COUNT: Joi.number().default(2),
        GENERATION_RETRY_DELAY_MS: Joi.number().default(1200)
      })
    }),
    PrismaModule,
    AuthModule,
    StorageModule,
    UploadsModule,
    AnalysisModule,
    PromptModule,
    ProvidersModule,
    GenerationModule,
    UsersModule,
    CatalogModule
  ],
  controllers: [AppController]
})
export class AppModule {}
