import type { DisclaimerSection } from '../types';

export const DISCLAIMER_SECTIONS: DisclaimerSection[] = [
  {
    id: 'preview-only',
    title: 'AI 预览用途说明',
    body: [
      '本产品生成结果仅用于术前沟通、审美方向讨论与娱乐分享，不构成医疗建议、诊断或疗效承诺。',
      '生成图仅模拟可能的视觉方向，不代表真实术后或治疗后效果。'
    ]
  },
  {
    id: 'professional-confirmation',
    title: '专业面诊提醒',
    body: [
      '任何治疗方案、风险评估、适应症判断，必须由具备资质的专业医生在线下当面完成。',
      '请勿将本应用生成结果视为治疗保证或医疗结论。'
    ]
  },
  {
    id: 'minors',
    title: '未成年人保护',
    body: [
      '未满 18 周岁的用户不得使用本功能进行医美效果预览。',
      '如系统无法确认年龄，将要求进行年龄确认或限制进入相关流程。'
    ]
  },
  {
    id: 'privacy',
    title: '隐私与数据删除',
    body: [
      '上传的人脸图片仅在获得明确同意后用于分析与生成，可在个人中心随时删除记录或发起数据删除请求。',
      '默认结果为私密状态，分享需由用户主动触发。'
    ]
  }
];
