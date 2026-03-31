# AestheticMirror

AestheticMirror 是一个中文场景的「AI 美学预览与咨询辅助」项目，包含微信小程序前端与 NestJS 后端。用户上传清晰正脸照后，可选择鼻部、眼部、轮廓、唇部、肤质等方向生成 AI 视觉预览，用于面诊前沟通与轻分享。

重点原则：

- 仅供视觉参考，不构成医疗建议、诊断或疗效承诺
- 结果不保证与真实治疗效果一致
- 最终方案必须由持证专业人员在线下面诊确认
- 隐私优先，默认私密
- 包含未成年人限制、同意授权、免责声明与数据删除流程

## 项目结构

```text
AestheticMirror/
├── apps/
│   ├── backend/                # NestJS + Prisma + PostgreSQL + Redis-ready
│   └── miniapp/                # Taro + React + TypeScript 微信小程序
├── packages/
│   └── shared/                 # 共享类型、项目目录、风格预设、免责声明配置
├── docs/                       # 产品、技术、API、Prompt、DB 设计文档
├── docker-compose.yml          # PostgreSQL / Redis 本地依赖
└── .github/workflows/ci.yml
```

## 技术架构

### 前端

- Taro + React + TypeScript
- Zustand 状态管理
- 页面流程：首页 -> 上传 -> 分析 -> 项目选择 -> 预览 -> 摘要 -> 个人中心
- 支持 mock/demo 流程，无真实模型 API 也可演示

### 后端

- NestJS + TypeScript
- Prisma ORM + PostgreSQL
- JWT 访客登录
- 本地文件存储抽象，可扩展 OSS / COS / S3
- Provider 抽象：
  - `MockBeautyProvider`
  - `DoubaoSeedreamProvider`
  - `FutureCustomEditProvider`
- Prompt Template Center
- 异步生成任务 + 状态轮询 + 重试
- Provider 健康检查

## 核心流程

1. 用户进入首页，确认说明后上传或拍摄照片
2. 后端执行照片质量校验与单人正脸检查
3. 用户选择美学方向、强度、自然度、风格预设
4. Prompt Center 组装最终 prompt / negative prompt / safety prompt
5. 生成任务异步入队并轮询状态
6. 返回前后对比结果、局部卡片与沟通摘要
7. 用户可保存记录、分享结果卡、删除个人数据

## Prompt 体系

Prompt 不分散写死在业务代码中，而是集中在后端：

- 核心身份保留提示
- 项目级 prompt fragment 映射
- 风格 preset prompt
- 强度 prompt
- negative prompt
- safety prompt
- metadata snapshot 持久化

生成输入：

- 项目组合
- 强度
- 自然度
- 风格 preset
- 模式：咨询 / 趣味
- 用户补充说明

生成输出：

- `prompt`
- `negativePrompt`
- `safetyPrompt`
- `version`
- `metadata`

## Doubao / Volcengine 适配

项目已包含 `DoubaoSeedreamProvider`，后续接入真实接口时只需要补充环境变量和远程调用实现。

示例环境变量：

```bash
DOUBAO_ENABLED=false
DOUBAO_BASE_URL=https://api.example.com/v1
DOUBAO_API_KEY=replace-me
DOUBAO_MODEL=seedream-v1
DOUBAO_TIMEOUT_MS=30000
```

设计特点：

- 与业务逻辑隔离
- 支持模型 ID 切换
- 配置校验
- 健康检查
- 超时控制
- 日志中对密钥做脱敏
- normalizeResult 标准输出

## 本地开发

### 1. 安装依赖

```bash
npm install
```

### 2. 启动数据库与 Redis

```bash
docker compose up -d
```

### 3. 配置环境变量

```bash
cp .env.example .env
```

### 4. 初始化 Prisma

```bash
npm run prisma:generate
npm run prisma:migrate
npm run prisma:seed
```

### 5. 启动后端

```bash
npm run dev:backend
```

### 6. 启动微信小程序

```bash
npm run dev:miniapp
```

然后使用微信开发者工具打开 `apps/miniapp/dist`。

## Mock / Demo 模式

默认启用：

- `FEATURE_MOCK_GENERATION=true`
- 前端 `MOCK_MODE=true`

在该模式下：

- 不依赖真实图像模型 API
- 仍可跑通上传、分析、选择、生成、预览、总结流程
- `MockBeautyProvider` 会在原图上叠加轻量演示层，模拟 AI 预览结果

## API 概览

主要接口：

- `POST /api/auth/guest`
- `GET /api/catalog`
- `POST /api/uploads`
- `POST /api/analysis/:imageId`
- `POST /api/generations`
- `GET /api/generations/:jobId`
- `GET /api/generations/:jobId/summary`
- `POST /api/generations/:jobId/save`
- `GET /api/providers/health`
- `GET /api/me`
- `POST /api/me/consents`
- `DELETE /api/me/data`

详细内容见 [API 文档](./docs/api-design.md)。

## 数据库设计

已建模：

- users
- consent_records
- uploaded_images
- face_analysis_results
- generation_jobs
- selected_projects
- prompt_snapshots
- preview_results
- saved_plans
- delete_requests

详细说明见 [数据库设计](./docs/database-design.md)。

## 隐私与安全

- 结果页明确展示“仅供视觉参考”
- 不输出医疗诊断或治疗保证
- 未成年人限制
- 用户需先同意人脸处理
- 支持删除我的数据
- 默认私密分享

## 测试

当前已覆盖关键模块：

- Prompt 组装逻辑
- Provider 选择逻辑

运行：

```bash
npm test
```

## 部署建议

### 后端

- 部署为 Node.js 服务
- PostgreSQL 独立实例
- Redis 独立实例
- 文件存储先本地，后续可替换对象存储
- 通过反向代理暴露 `/api` 与 `/uploads`

### 小程序

- 使用 Taro 构建为微信小程序
- API 地址通过 `src/config/env.ts` 或后续 runtime 配置切换

## 后续扩展

- 替换 mock 人脸分析为真实 face landmark / frontal / occlusion 服务
- 接入真实 Doubao / Volcengine Seedream 图像编辑 API
- 加入 BullMQ 队列消费者
- 增加医生端 / 管理端
- 接入微信登录与对象存储
- 更精细的局部对比裁剪卡片

## 文档索引

- [产品设计](./docs/product-design.md)
- [技术设计](./docs/technical-design.md)
- [API 设计](./docs/api-design.md)
- [Provider 架构](./docs/provider-architecture.md)
- [Prompt 工程策略](./docs/prompt-strategy.md)
- [数据库设计](./docs/database-design.md)
- [前端页面地图](./docs/frontend-page-map.md)
