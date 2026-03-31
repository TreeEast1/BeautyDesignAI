import { View } from '@tarojs/components';
import React from 'react';

type Props = React.PropsWithChildren<{
  title?: string;
  desc?: string;
}>;

export function PageShell({ title, desc, children }: Props) {
  return (
    <View className='page-shell'>
      {title ? <View className='section-title'>{title}</View> : null}
      {desc ? <View className='section-desc'>{desc}</View> : null}
      <View style={{ marginTop: '24rpx' }}>{children}</View>
    </View>
  );
}
