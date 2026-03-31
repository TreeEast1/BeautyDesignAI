import type { StylePreset } from '../types';

export const STYLE_PRESETS: StylePreset[] = [
  { id: 'natural_glow_up', label: '自然焕颜', summary: '轻量、真实、像状态更好的自己', promptTone: 'elegant natural beauty, refined studio portrait, subtle luminous realism' },
  { id: 'soft_korean', label: '柔和韩系', summary: '柔雾感、精致但克制', promptTone: 'soft Korean portrait aesthetic, airy skin tone, delicate and natural refinement' },
  { id: 'elegant_mature', label: '优雅成熟', summary: '利落、知性、高级感', promptTone: 'elegant mature beauty, polished and balanced portrait, calm confidence' },
  { id: 'camera_ready', label: '上镜轮廓', summary: '强化镜头表现但避免网红脸', promptTone: 'camera-friendly contour, realistic portrait definition, premium editorial polish' },
  { id: 'youthful_soft', label: '柔龄感', summary: '清新、柔软、减龄氛围', promptTone: 'gentle youthful portrait, soft light, naturally refreshed facial expression' },
  { id: 'office_polished', label: '通勤精修', summary: '职业场景下的自然精致', promptTone: 'office polished portrait, restrained elegance, healthy realistic skin texture' }
];
