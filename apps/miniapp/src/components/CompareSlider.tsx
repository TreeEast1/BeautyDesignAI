import { Image, View } from '@tarojs/components';

type Props = {
  beforeUrl?: string;
  afterUrl?: string;
};

export function CompareSlider({ beforeUrl, afterUrl }: Props) {
  if (!beforeUrl || !afterUrl) {
    return null;
  }

  return (
    <View className='card' style={{ overflow: 'hidden', position: 'relative', padding: 0 }}>
      <Image src={beforeUrl} mode='widthFix' style={{ width: '100%', display: 'block' }} />
      <View style={{ position: 'absolute', inset: '0 0 0 50%', overflow: 'hidden', borderLeft: '4rpx solid rgba(255,255,255,0.95)' }}>
        <Image src={afterUrl} mode='widthFix' style={{ width: '200%', transform: 'translateX(-50%)', display: 'block' }} />
      </View>
      <View style={{ position: 'absolute', bottom: '20rpx', left: '20rpx', padding: '8rpx 16rpx', borderRadius: '999rpx', background: 'rgba(47,41,64,0.45)', color: '#fff', fontSize: '22rpx' }}>
        左侧原图 / 右侧预览
      </View>
    </View>
  );
}
