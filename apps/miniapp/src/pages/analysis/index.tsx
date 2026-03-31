import { Button, Progress, View } from '@tarojs/components';
import Taro, { useDidShow } from '@tarojs/taro';
import { PageShell } from '@/components/PageShell';
import { SectionCard } from '@/components/SectionCard';
import { api } from '@/services/api';
import { useAppStore } from '@/store/useAppStore';

export default function AnalysisPage() {
  const analysis = useAppStore((state) => state.analysis);
  const setAnalysis = useAppStore((state) => state.setAnalysis);

  useDidShow(async () => {
    if (!analysis) {
      const result = await api.analyzeImage();
      setAnalysis(result);
    }
  });

  const statusItems = analysis
    ? [
        { label: '单人正脸', value: analysis.faceCount === 1 ? '通过' : '未通过' },
        { label: '清晰度', value: analysis.blurScore < 0.4 ? '良好' : '偏低' },
        { label: '遮挡程度', value: analysis.occlusionScore < 0.3 ? '可接受' : '偏高' },
        { label: '年龄确认', value: analysis.requiresAgeConfirmation ? '需确认已满 18 岁' : '已完成' }
      ]
    : [];

  return (
    <PageShell title='面部状态检查' desc='此步骤用于判断照片是否适合做 AI 视觉预览，并不会输出医疗诊断。'>
      <SectionCard>
        {analysis ? (
          <>
            {statusItems.map((item) => (
              <View key={item.label} style={{ display: 'flex', justifyContent: 'space-between', padding: '14rpx 0', borderBottom: '1px solid rgba(141,123,215,0.08)' }}>
                <View style={{ color: '#5f5674', fontSize: '26rpx' }}>{item.label}</View>
                <View style={{ color: '#2f2940', fontSize: '26rpx', fontWeight: 600 }}>{item.value}</View>
              </View>
            ))}
            <View style={{ marginTop: '18rpx', color: analysis.accepted ? '#3d7c63' : '#b85e6b', fontSize: '26rpx' }}>
              {analysis.accepted ? '照片可用于后续预览流程' : analysis.reasons.join('；')}
            </View>
          </>
        ) : (
          <>
            <Progress percent={65} strokeWidth={4} active />
            <View style={{ marginTop: '16rpx', color: '#7d758f', fontSize: '24rpx' }}>正在检查正脸质量、清晰度与合规性...</View>
          </>
        )}
      </SectionCard>

      <View style={{ display: 'flex', gap: '16rpx' }}>
        <Button className='ghost-btn' style={{ flex: 1 }} onClick={() => Taro.navigateBack()}>
          重拍 / 重传
        </Button>
        <Button
          className='primary-btn'
          style={{ flex: 1 }}
          disabled={!analysis?.accepted}
          onClick={() => Taro.navigateTo({ url: '/pages/projects/index' })}
        >
          选择项目
        </Button>
      </View>
    </PageShell>
  );
}
