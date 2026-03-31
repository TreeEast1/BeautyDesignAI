import { Button, View } from '@tarojs/components';
import Taro, { useDidShow } from '@tarojs/taro';
import { PageShell } from '@/components/PageShell';
import { SectionCard } from '@/components/SectionCard';
import { api } from '@/services/api';
import { useAppStore } from '@/store/useAppStore';

export default function SummaryPage() {
  const currentJobId = useAppStore((state) => state.currentJobId);
  const summary = useAppStore((state) => state.summary);
  const setSummary = useAppStore((state) => state.setSummary);

  useDidShow(async () => {
    if (!summary && currentJobId) {
      const result = await api.fetchSummary(currentJobId);
      setSummary(result);
    }
  });

  return (
    <PageShell title='沟通摘要' desc='便于你在正式面诊前梳理偏好方向与重点问题。'>
      {summary ? (
        <>
          {Object.entries(summary).map(([key, value]) => (
            <SectionCard key={key}>
              <View style={{ fontSize: '28rpx', fontWeight: 600, marginBottom: '10rpx' }}>{key}</View>
              <View style={{ fontSize: '24rpx', color: '#6f6884', lineHeight: 1.8 }}>{value}</View>
            </SectionCard>
          ))}
        </>
      ) : null}

      <SectionCard>
        <View className='section-title'>分享说明</View>
        <View className='section-desc'>默认私密。若分享，请在卡片上保留“AI 视觉参考”字样，避免误导为真实疗效结果。</View>
      </SectionCard>

      <Button className='primary-btn' style={{ width: '100%' }} onClick={() => Taro.navigateTo({ url: '/pages/profile/index' })}>
        进入个人中心
      </Button>
    </PageShell>
  );
}
