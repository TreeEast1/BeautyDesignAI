# Prompt 工程策略

## 设计目标

- 保留用户身份与辨识度
- 仅模拟请求变更
- 保持真实皮肤纹理与比例
- 避免塑料感、网红脸、过度 V 脸
- 明确非医疗表述

## 模板层级

1. Core identity preservation prompt
2. Project prompt fragments
3. Style preset prompts
4. Intensity prompts
5. Negative prompt
6. Safety prompt
7. Metadata snapshot

## 示例 1

输入：

- 鼻梁立体感提升
- 下颌线精修
- 强度 light
- 风格 natural glow-up
- 自然度高

输出目标：

- subtle refinement only
- preserve identity
- slightly enhance nose bridge definition
- gently refine jawline
- maintain natural skin and original proportions
- elegant natural beauty result

## 示例 2

输入：

- 双眼皮线条优化
- 泪沟柔化
- 肤质柔滑感
- 强度 medium
- 风格 soft Korean

输出目标：

- realistic face edit
- preserve identity
- naturally define eyelid crease
- soften tear trough appearance
- improve skin smoothness while preserving texture
- soft Korean aesthetic
- no exaggerated changes

## 安全压制

negative prompt 压制：

- identity drift
- exaggerated implants
- plastic skin
- asymmetrical artifacts
- duplicate facial parts
- warped nose
- broken jawline
- low-resolution artifacts
- distorted lips / teeth
