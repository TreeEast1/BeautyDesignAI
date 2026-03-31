# 数据库设计

## 核心表

### users

- 用户主表
- 支持 guest / wechat 扩展

### consent_records

- 人脸处理同意
- 隐私政策同意
- 免责声明同意

### uploaded_images

- 原始图片元信息
- 文件存储 key

### face_analysis_results

- 单人正脸检查
- 模糊度、遮挡、正面程度
- 年龄确认标记

### prompt_snapshots

- prompt version
- prompt / negative prompt / safety prompt
- metadata snapshot

### generation_jobs

- provider
- mode
- status
- retryCount
- progress

### selected_projects

- 每次任务内的项目选择明细

### preview_results

- 预览图片地址
- 缩略图 / 对比卡
- 输出 metadata

### saved_plans

- 用户保存的沟通摘要

### delete_requests

- 删除请求记录

## 设计原则

- Prompt 与结果解耦保存，便于审计与版本回放
- 生成任务与项目选择拆表，便于多选和分析
- 隐私删除流程保留 request 记录
