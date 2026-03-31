import { Button, Image, View } from '@tarojs/components';
import Taro, { useDidShow } from '@tarojs/taro';
import { CompareSlider } from '@/components/CompareSlider';
import { PageShell } from '@/components/PageShell';
import { SectionCard } from '@/components/SectionCard';
import { api } from '@/services/api';
import { useAppStore } from '@/store/useAppStore';

export default function PreviewPage() {
  const imagePath = useAppStore((state) => state.imagePath);
  const selectedProjects = useAppStore((state) => state.selectedProjects);
  const selectedStyle = useAppStore((state) => state.selectedStyle);
  const mode = useAppStore((state) => state.mode);
  const previewImage = useAppStore((state) => state.previewImage);
  const setPreviewImage = useAppStore((state) => state.setPreviewImage);
  const setJobId = useAppStore((state) => state.setJobId);

  useDidShow(async () => {
    if (!previewImage && imagePath) {
      const job = await api.createGeneration({
        imageId: 'mock-image',
        projects: selectedProjects,
        stylePresetId: selectedStyle,
        mode
      });
      setJobId(job.id);
      const result = await api.pollGeneration(job.id);
      setPreviewImage(result.previewResults[0]?.imageUrl);
    }
  });

  return (
    <PageShell title='前后对比预览' desc='结果仅为视觉参考，不代表医疗承诺。你可以切换模式、重生一次或进入总结页。'>
      <CompareSlider beforeUrl={imagePath} afterUrl={previewImage} />

      <SectionCard>
        <View className='section-title'>已选标签</View>
        <View style={{ marginTop: '14rpx', display: 'flex', flexWrap: 'wrap', gap: '12rpx' }}>
          {selectedProjects.map((item) => (
            <View key={item.projectId} style={{ padding: '10rpx 16rpx', borderRadius: '999rpx', background: 'rgba(151,134,231,0.14)', color: '#544973', fontSize: '23rpx' }}>
              {item.projectId}
            </View>
          ))}
        </View>
      </SectionCard>

      <SectionCard>
        <View className='section-title'>局部查看</View>
        <View style={{ display: 'grid', gap: '16rpx', marginTop: '16rpx' }}>
          {[1, 2].map((index) => (
            <View key={index} className='card' style={{ padding: '18rpx', background: 'rgba(255,255,255,0.72)' }}>
              <Image src={previewImage || imagePath || ''} mode='aspectFill' style={{ width: '100%', height: '220rpx', borderRadius: '20rpx' }} />
            </View>
          ))}
        </View>
      </SectionCard>

      <View style={{ display: 'flex', gap: '16rpx' }}>
        <Button className='ghost-btn' style={{ flex: 1 }} onClick={() => Taro.navigateBack()}>
          重新选择
        </Button>
        <Button className='primary-btn' style={{ flex: 1 }} onClick={() => Taro.navigateTo({ url: '/pages/summary/index' })}>
          查看总结
        </Button>
      </View>
    </PageShell>
  );
}
