import { View } from '@tarojs/components';

type Props = {
  active: boolean;
  label: string;
  onClick: () => void;
};

export function ProjectChip({ active, label, onClick }: Props) {
  return (
    <View
      onClick={onClick}
      style={{
        padding: '16rpx 22rpx',
        borderRadius: '999rpx',
        background: active ? 'linear-gradient(135deg, #9a8ae8, #dac8f0)' : 'rgba(255,255,255,0.78)',
        color: active ? '#fff' : '#463a5d',
        marginRight: '14rpx',
        marginBottom: '16rpx',
        fontSize: '24rpx',
        display: 'inline-flex',
        border: active ? 'none' : '1px solid rgba(151, 134, 231, 0.18)'
      }}
    >
      {label}
    </View>
  );
}
