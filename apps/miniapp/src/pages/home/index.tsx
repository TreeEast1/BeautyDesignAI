import { Button, Swiper, SwiperItem, Text, View } from '@tarojs/components';
import Taro, { useDidShow } from '@tarojs/taro';
import { api } from '@/services/api';
import { PageShell } from '@/components/PageShell';
import { SectionCard } from '@/components/SectionCard';
import { useAppStore } from '@/store/useAppStore';

const presetCards = [
  { title: '自然焕颜', desc: '适合第一次体验，变化更克制' },
  { title: '柔和韩系', desc: '轻盈精致，保留个人辨识度' },
  { title: '通勤精修', desc: '适合职业场景与证件照风格沟通' }
];

export default function HomePage() {
  const setCatalog = useAppStore((state) => state.setCatalog);

  useDidShow(async () => {
    await api.boot();
    const result = await api.fetchCatalog();
    setCatalog({
      catalog: result.projects,
      styles: result.styles,
      disclaimers: result.disclaimers
    });
  });

  return (
    <PageShell>
      <SectionCard>
        <View style={{ fontSize: '54rpx', fontWeight: 600, lineHeight: 1.2, color: '#2f2940' }}>AI 美学预览与咨询辅助</View>
        <View style={{ marginTop: '18rpx', fontSize: '26rpx', lineHeight: 1.8, color: '#746c88' }}>
          上传清晰正脸照片，选择想关注的五官或轮廓项目，生成仅供参考的 AI 视觉预览，用于面诊前沟通与分享。
        </View>
        <View style={{ marginTop: '24rpx', display: 'flex', gap: '16rpx' }}>
          <Button className='primary-btn' onClick={() => Taro.navigateTo({ url: '/pages/upload/index' })}>
            上传照片
          </Button>
          <Button className='ghost-btn' onClick={() => Taro.navigateTo({ url: '/pages/upload/index?source=camera' })}>
            拍照体验
          </Button>
        </View>
        <View style={{ marginTop: '22rpx', fontSize: '22rpx', color: '#8f879f', lineHeight: 1.6 }}>
          AI 结果仅供视觉参考，不代表真实术后或治疗效果。最终方案需由持证专业人员线下面诊确认。
        </View>
      </SectionCard>

      <SectionCard>
        <View className='section-title'>热门方向</View>
        <Swiper style={{ height: '180rpx', marginTop: '18rpx' }} autoplay circular>
          {presetCards.map((item) => (
            <SwiperItem key={item.title}>
              <View
                style={{
                  height: '180rpx',
                  borderRadius: '24rpx',
                  padding: '28rpx',
                  background: 'linear-gradient(135deg, rgba(157,143,227,0.18), rgba(239,215,232,0.25))'
                }}
              >
                <Text style={{ fontSize: '30rpx', fontWeight: 600, color: '#41385a' }}>{item.title}</Text>
                <View style={{ marginTop: '14rpx', color: '#6e6683', fontSize: '24rpx' }}>{item.desc}</View>
              </View>
            </SwiperItem>
          ))}
        </Swiper>
      </SectionCard>

      <SectionCard>
        <View className='section-title'>双模式入口</View>
        <View className='section-desc'>咨询模式强调自然沟通，趣味模式更适合社交分享，但依然保持非医疗表述。</View>
        <View style={{ marginTop: '18rpx', display: 'grid', gap: '18rpx' }}>
          <View className='card' style={{ padding: '22rpx', background: 'rgba(255,255,255,0.72)' }}>
            <View style={{ fontSize: '28rpx', fontWeight: 600 }}>咨询模式</View>
            <View style={{ marginTop: '10rpx', color: '#7c748e', fontSize: '24rpx' }}>用于面诊前沟通重点与期望风格。</View>
          </View>
          <View className='card' style={{ padding: '22rpx', background: 'rgba(255,255,255,0.72)' }}>
            <View style={{ fontSize: '28rpx', fontWeight: 600 }}>趣味模式</View>
            <View style={{ marginTop: '10rpx', color: '#7c748e', fontSize: '24rpx' }}>用于生成轻分享结果卡，默认仍为私密状态。</View>
          </View>
        </View>
      </SectionCard>

      <SectionCard>
        <View className='section-title'>隐私与说明</View>
        <View className='section-desc'>
          进入下一步即表示你将先阅读并确认人脸处理同意、隐私政策、免责声明以及未成年人限制提示。
        </View>
      </SectionCard>
    </PageShell>
  );
}
