import { Button, View } from '@tarojs/components';
import { PageShell } from '@/components/PageShell';
import { SectionCard } from '@/components/SectionCard';
import { useAppStore } from '@/store/useAppStore';

export default function ProfilePage() {
  const disclaimers = useAppStore((state) => state.disclaimers);
  const selectedProjects = useAppStore((state) => state.selectedProjects);

  return (
    <PageShell title='个人中心' desc='查看记录、隐私说明与免责声明。此 demo 默认走本地 mock 流程。'>
      <SectionCard>
        <View className='section-title'>最近记录</View>
        <View className='section-desc'>{selectedProjects.length ? `最近一次共选择 ${selectedProjects.length} 个预览项目。` : '暂无历史记录。'}</View>
      </SectionCard>

      <SectionCard>
        <View className='section-title'>隐私设置</View>
        <View className='section-desc'>结果默认私密；支持删除记录、撤回人脸图片与发起数据删除请求。</View>
        <Button className='ghost-btn' style={{ marginTop: '16rpx' }}>
          删除我的数据
        </Button>
      </SectionCard>

      {disclaimers.map((item) => (
        <SectionCard key={item.id}>
          <View style={{ fontSize: '28rpx', fontWeight: 600 }}>{item.title}</View>
          {item.body.map((line) => (
            <View key={line} style={{ marginTop: '12rpx', fontSize: '24rpx', color: '#726b86', lineHeight: 1.8 }}>
              {line}
            </View>
          ))}
        </SectionCard>
      ))}
    </PageShell>
  );
}
