# 技术设计

## Monorepo

- `apps/backend`: NestJS API、Prisma、Provider、Prompt、任务流
- `apps/miniapp`: Taro 小程序
- `packages/shared`: 共享类型和配置

## 后端分层

- Auth: 访客 JWT 登录
- Uploads: 图片上传与元信息记录
- Face Analysis: 质量检查、正脸检查、年龄确认提示
- Prompt Center: 统一构建 prompt
- Providers: 图像生成能力抽象
- Generation: 任务创建、状态轮询、结果落库
- Users: 个人中心、同意记录、删除流程

## 前端分层

- Pages: 页面级流程
- Components: PageShell、SectionCard、ProjectChip、CompareSlider、ConsentBanner
- Services: API 与 mock 适配
- Store: Zustand 单一状态源

## 扩展点

- 对象存储驱动
- 真正的人脸检测服务
- BullMQ / Redis 任务队列
- 管理后台
- 审核与内容安全
