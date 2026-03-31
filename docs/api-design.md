# API 设计

## 认证

### `POST /api/auth/guest`

创建访客用户并返回 JWT。

请求体：

```json
{
  "nickname": "小程序访客",
  "ageConfirmed": true
}
```

## 配置

### `GET /api/catalog`

返回项目目录、风格 preset、免责声明、特性开关。

## 上传与分析

### `POST /api/uploads`

上传单张图片，返回图片记录。

### `POST /api/analysis/:imageId`

执行 mock 面部检查，返回：

- `accepted`
- `faceCount`
- `frontalScore`
- `blurScore`
- `occlusionScore`
- `requiresAgeConfirmation`
- `reasons`

## 生成任务

### `POST /api/generations`

请求体：

```json
{
  "imageId": "img_xxx",
  "projects": [
    {
      "projectId": "nose_bridge_enhancement",
      "intensity": "light",
      "naturalness": 90
    }
  ],
  "stylePresetId": "natural_glow_up",
  "mode": "consultation"
}
```

### `GET /api/generations/:jobId`

轮询任务状态与预览结果。

### `GET /api/generations/:jobId/summary`

返回沟通摘要。

### `POST /api/generations/:jobId/save`

保存为方案记录。

## 用户中心

### `GET /api/me`

获取用户、同意记录、历史任务、保存方案。

### `POST /api/me/consents`

新增同意记录。

### `DELETE /api/me/data`

发起并执行自助数据删除。

## Provider 健康检查

### `GET /api/providers/health`

返回：

- 当前激活 provider
- 所有 provider 健康状态
