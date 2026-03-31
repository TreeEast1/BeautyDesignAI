# Provider 架构

## 接口

每个图像生成 provider 统一实现：

- `validateConfig()`
- `generatePreview(input)`
- `healthCheck()`
- `normalizeResult(result)`

## 当前实现

### MockBeautyProvider

- 默认开发模式 provider
- 不依赖外部模型
- 输出可演示预览图

### DoubaoSeedreamProvider

- 读取环境变量
- 支持 base URL / API key / model ID 切换
- 日志脱敏
- 具备未来接真实 Volcengine API 的完整适配层结构

### FutureCustomEditProvider

- 为未来自定义编辑引擎预留

## 选择策略

- `DOUBAO_ENABLED=true` 时优先使用 Doubao
- 否则 `FEATURE_MOCK_GENERATION=true` 时使用 Mock
- 否则回退到 Future provider
