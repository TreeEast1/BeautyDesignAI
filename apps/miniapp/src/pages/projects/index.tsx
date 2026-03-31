import { Button, Picker, Slider, Textarea, View } from '@tarojs/components';
import Taro from '@tarojs/taro';
import { PageShell } from '@/components/PageShell';
import { SectionCard } from '@/components/SectionCard';
import { ProjectChip } from '@/components/ProjectChip';
import { useAppStore } from '@/store/useAppStore';

const intensityOptions = ['light', 'medium', 'strong'];

export default function ProjectsPage() {
  const catalog = useAppStore((state) => state.catalog);
  const styles = useAppStore((state) => state.styles);
  const selectedProjects = useAppStore((state) => state.selectedProjects);
  const selectedStyle = useAppStore((state) => state.selectedStyle);
  const mode = useAppStore((state) => state.mode);
  const toggleProject = useAppStore((state) => state.toggleProject);
  const updateProject = useAppStore((state) => state.updateProject);
  const setStyle = useAppStore((state) => state.setStyle);
  const setMode = useAppStore((state) => state.setMode);

  const grouped = catalog.reduce<Record<string, typeof catalog>>((acc, item) => {
    acc[item.category] = acc[item.category] || [];
    acc[item.category].push(item);
    return acc;
  }, {});

  return (
    <PageShell title='选择预览方向' desc='支持多项目组合。建议先从轻度和高自然度开始，避免过度编辑造成辨识度下降。'>
      <SectionCard>
        <View style={{ display: 'flex', gap: '12rpx' }}>
          <Button className={mode === 'consultation' ? 'primary-btn' : 'ghost-btn'} style={{ flex: 1 }} onClick={() => setMode('consultation')}>
            咨询模式
          </Button>
          <Button className={mode === 'fun' ? 'primary-btn' : 'ghost-btn'} style={{ flex: 1 }} onClick={() => setMode('fun')}>
            趣味模式
          </Button>
        </View>
      </SectionCard>

      {Object.entries(grouped).map(([category, items]) => (
        <SectionCard key={category}>
          <View className='section-title'>
            {category === 'nose'
              ? '鼻部'
              : category === 'eyes'
                ? '眼部'
                : category === 'contour'
                  ? '轮廓'
                  : category === 'lips'
                    ? '唇部'
                    : '肤质 / 轻医美感'}
          </View>
          <View style={{ marginTop: '16rpx' }}>
            {items.map((item) => (
              <ProjectChip
                key={item.id}
                label={item.name}
                active={selectedProjects.some((selected) => selected.projectId === item.id)}
                onClick={() =>
                  toggleProject({
                    projectId: item.id,
                    intensity: 'light',
                    naturalness: item.defaultNaturalness,
                    styleDirection: item.styleHints[0]
                  })
                }
              />
            ))}
          </View>
        </SectionCard>
      ))}

      <SectionCard>
        <View className='section-title'>风格预设</View>
        <Picker
          mode='selector'
          range={styles.map((item) => item.label)}
          onChange={(event) => {
            const style = styles[Number(event.detail.value)];
            setStyle(style.id);
          }}
        >
          <View style={{ marginTop: '16rpx', padding: '24rpx', borderRadius: '24rpx', background: 'rgba(255,255,255,0.82)', color: '#4c4263' }}>
            {styles.find((item) => item.id === selectedStyle)?.label ?? '请选择风格预设'}
          </View>
        </Picker>
      </SectionCard>

      {selectedProjects.map((project) => {
        const catalogItem = catalog.find((item) => item.id === project.projectId);
        return (
          <SectionCard key={project.projectId}>
            <View style={{ fontSize: '28rpx', fontWeight: 600 }}>{catalogItem?.name}</View>
            <View style={{ marginTop: '14rpx', fontSize: '24rpx', color: '#756d89' }}>强度：{project.intensity}</View>
            <Picker
              mode='selector'
              range={intensityOptions}
              onChange={(event) => updateProject(project.projectId, { intensity: intensityOptions[Number(event.detail.value)] as 'light' | 'medium' | 'strong' })}
            >
              <View style={{ marginTop: '10rpx', padding: '18rpx', borderRadius: '20rpx', background: 'rgba(255,255,255,0.68)' }}>切换强度</View>
            </Picker>
            <View style={{ marginTop: '18rpx', fontSize: '24rpx', color: '#756d89' }}>自然度：{project.naturalness}</View>
            <Slider
              min={40}
              max={100}
              step={5}
              value={project.naturalness}
              activeColor='#9585e6'
              blockColor='#9585e6'
              onChange={(event) => updateProject(project.projectId, { naturalness: event.detail.value })}
            />
            <Textarea
              placeholder='可填写想保留的特征或细节偏好'
              maxlength={80}
              autoHeight
              value={project.note}
              onInput={(event) => updateProject(project.projectId, { note: event.detail.value })}
              style={{ marginTop: '10rpx', width: '100%', background: 'rgba(255,255,255,0.7)', borderRadius: '20rpx', padding: '20rpx', boxSizing: 'border-box' }}
            />
          </SectionCard>
        );
      })}

      <Button
        className='primary-btn'
        style={{ width: '100%', marginTop: '12rpx' }}
        disabled={!selectedProjects.length || !selectedStyle}
        onClick={() => Taro.navigateTo({ url: '/pages/preview/index' })}
      >
        生成预览
      </Button>
    </PageShell>
  );
}
