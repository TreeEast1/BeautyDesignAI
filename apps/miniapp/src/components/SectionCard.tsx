import { View } from '@tarojs/components';
import React from 'react';

export function SectionCard({ children }: React.PropsWithChildren) {
  return (
    <View className='card' style={{ padding: '28rpx', marginBottom: '22rpx' }}>
      {children}
    </View>
  );
}
