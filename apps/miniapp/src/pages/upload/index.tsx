import { Button, Image, View } from '@tarojs/components';
import Taro from '@tarojs/taro';
import { PageShell } from '@/components/PageShell';
import { SectionCard } from '@/components/SectionCard';
import { ConsentBanner } from '@/components/ConsentBanner';
import { useAppStore } from '@/store/useAppStore';

export default function UploadPage() {
  const imagePath = useAppStore((state) => state.imagePath);
  const setImagePath = useAppStore((state) => state.setImagePath);

  const chooseImage = async (sourceType: Array<'album' | 'camera'>) => {
    const result = await Taro.chooseImage({
      count: 1,
      sizeType: ['compressed'],
      sourceType
    });
    const path = result.tempFilePaths[0];
    setImagePath(path);
    Taro.setStorageSync('selected-image', path);
  };

  return (
    <PageShell title='上传清晰正脸照' desc='建议无遮挡、光线均匀、仅一人入镜。若年龄无法安全确认，系统会要求再次确认。'>
      <ConsentBanner />
      <SectionCard>
        <View style={{ display: 'flex', gap: '16rpx' }}>
          <Button className='primary-btn' onClick={() => chooseImage(['album'])}>
            从相册选择
          </Button>
          <Button className='ghost-btn' onClick={() => chooseImage(['camera'])}>
            直接拍照
          </Button>
        </View>

        {imagePath ? (
          <View style={{ marginTop: '24rpx' }}>
            <Image src={imagePath} mode='widthFix' style={{ width: '100%', borderRadius: '24rpx' }} />
          </View>
        ) : (
          <View style={{ marginTop: '24rpx', padding: '44rpx', borderRadius: '24rpx', background: 'rgba(250,247,255,0.82)', color: '#8b84a0', fontSize: '24rpx', textAlign: 'center' }}>
            支持正脸自拍、咨询前照片、证件照风格照片
          </View>
        )}
      </SectionCard>

      <SectionCard>
        <View style={{ fontSize: '26rpx', lineHeight: 1.7, color: '#6f6884' }}>
          上传要求：
          <View>1. 仅限 1 张正脸照，避免多人合照。</View>
          <View>2. 不接受明显模糊、重度遮挡、夸张滤镜照片。</View>
          <View>3. 未成年人不得使用医美预览流程。</View>
        </View>
      </SectionCard>

      <Button
        className='primary-btn'
        style={{ width: '100%', marginTop: '10rpx' }}
        disabled={!imagePath}
        onClick={() => Taro.navigateTo({ url: '/pages/analysis/index' })}
      >
        开始分析
      </Button>
    </PageShell>
  );
}
