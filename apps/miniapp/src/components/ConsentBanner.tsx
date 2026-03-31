import { View } from '@tarojs/components';

export function ConsentBanner() {
  return (
    <View className='card' style={{ padding: '22rpx 24rpx', marginBottom: '18rpx', background: 'rgba(255,255,255,0.76)' }}>
      <View style={{ fontSize: '24rpx', color: '#4a405f', lineHeight: 1.7 }}>
        上传前请确认：AI 结果仅供视觉参考，不构成医疗建议或效果保证；面部图片将在你同意后用于分析与生成；未成年人不得进入医美预览流程。
      </View>
    </View>
  );
}
