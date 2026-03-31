import type { ProjectCatalogItem } from '../types';

export const PROJECT_CATALOG: ProjectCatalogItem[] = [
  { id: 'nose_bridge_enhancement', category: 'nose', name: '鼻梁立体感提升', summary: '轻微增强鼻梁线条与立体度', defaultNaturalness: 85, styleHints: ['立体', '自然'] },
  { id: 'nose_tip_refinement', category: 'nose', name: '鼻尖精修', summary: '收敛鼻尖体积并保持柔和过渡', defaultNaturalness: 84, styleHints: ['精致', '柔和'] },
  { id: 'nostril_narrowing', category: 'nose', name: '鼻翼视觉收敛', summary: '适度收敛鼻翼宽度感', defaultNaturalness: 82, styleHints: ['清爽', '克制'] },
  { id: 'hump_smoothing', category: 'nose', name: '鼻背驼峰平顺化', summary: '弱化驼峰起伏并保留真实骨感', defaultNaturalness: 82, styleHints: ['顺滑', '平衡'] },
  { id: 'root_elevation', category: 'nose', name: '山根提升感', summary: '轻微增强山根衔接与轮廓清晰度', defaultNaturalness: 80, styleHints: ['清透', '精致'] },
  { id: 'double_eyelid_enhancement', category: 'eyes', name: '双眼皮线条优化', summary: '自然定义上睑褶皱线', defaultNaturalness: 86, styleHints: ['灵动', '自然'] },
  { id: 'eye_opening_effect', category: 'eyes', name: '开眼角视觉感', summary: '扩大眼部通透感但不过度拉伸', defaultNaturalness: 78, styleHints: ['轻盈', '明亮'] },
  { id: 'aegyo_sal_enhancement', category: 'eyes', name: '卧蚕丰润感', summary: '增加眼下柔和丰盈感', defaultNaturalness: 79, styleHints: ['甜美', '柔和'] },
  { id: 'upper_eyelid_lift', category: 'eyes', name: '上睑提拉感', summary: '改善眼周松垂视觉感', defaultNaturalness: 77, styleHints: ['利落', '清醒'] },
  { id: 'eye_shape_softening', category: 'eyes', name: '眼型柔化', summary: '让眼型过渡更平衡柔和', defaultNaturalness: 88, styleHints: ['温柔', '协调'] },
  { id: 'jawline_refinement', category: 'contour', name: '下颌线精修', summary: '轻微提升下颌线清晰度', defaultNaturalness: 81, styleHints: ['利落', '自然'] },
  { id: 'chin_extension', category: 'contour', name: '下巴延伸感', summary: '增加下庭比例协调感', defaultNaturalness: 75, styleHints: ['平衡', '立体'] },
  { id: 'cheek_contour_softening', category: 'contour', name: '面颊轮廓柔化', summary: '减少生硬棱角感，增强柔和度', defaultNaturalness: 83, styleHints: ['柔和', '高级'] },
  { id: 'lower_face_tightening', category: 'contour', name: '下庭紧致感', summary: '弱化下庭松散感，保持自然组织感', defaultNaturalness: 76, styleHints: ['清爽', '紧致'] },
  { id: 'masseter_reduction', category: 'contour', name: '咬肌收敛视觉感', summary: '适度收敛下颌外扩感', defaultNaturalness: 74, styleHints: ['轻盈', '上镜'] },
  { id: 'lip_shape_refinement', category: 'lips', name: '唇形精修', summary: '优化唇峰、唇珠与唇缘比例', defaultNaturalness: 86, styleHints: ['精致', '自然'] },
  { id: 'cupid_bow_enhancement', category: 'lips', name: '唇峰增强', summary: '增加上唇中央轮廓感', defaultNaturalness: 82, styleHints: ['细腻', '轻甜'] },
  { id: 'mouth_corner_lift', category: 'lips', name: '嘴角上扬感', summary: '轻微提亮嘴角状态', defaultNaturalness: 80, styleHints: ['亲和', '灵动'] },
  { id: 'smoother_skin', category: 'skin', name: '肤质柔滑感', summary: '轻度平整肤质但保留纹理', defaultNaturalness: 88, styleHints: ['透亮', '真实'] },
  { id: 'pore_refinement', category: 'skin', name: '毛孔细致化', summary: '收敛毛孔观感并保留真实皮肤颗粒', defaultNaturalness: 89, styleHints: ['细腻', '通透'] },
  { id: 'acne_mark_softening', category: 'skin', name: '痘印柔化', summary: '柔化局部色沉与痕迹', defaultNaturalness: 87, styleHints: ['匀净', '柔和'] },
  { id: 'nasolabial_fold_softening', category: 'skin', name: '法令纹柔化', summary: '弱化法令纹阴影感', defaultNaturalness: 79, styleHints: ['年轻感', '柔和'] },
  { id: 'tear_trough_softening', category: 'skin', name: '泪沟柔化', summary: '减淡眼下凹陷阴影', defaultNaturalness: 80, styleHints: ['精神', '清透'] },
  { id: 'apple_cheek_enhancement', category: 'skin', name: '苹果肌丰润感', summary: '增加中面部饱满与柔和光泽', defaultNaturalness: 77, styleHints: ['元气', '甜润'] }
];
