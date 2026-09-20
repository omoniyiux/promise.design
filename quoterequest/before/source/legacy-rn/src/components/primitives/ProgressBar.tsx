import React from 'react';
import { View, StyleSheet, ViewStyle } from 'react-native';
import { colors, radii, dimensions } from '@/tokens/tokens';

// 'empty' = gray only, 'half' = green fills 50%, 'full' = green fills 100%
export type SegmentState = 'empty' | 'half' | 'full';

interface ProgressBarProps {
  segments: [SegmentState, SegmentState, SegmentState, SegmentState];
}

function Segment({ state }: { state: SegmentState }) {
  const fillWidth =
    state === 'full'
      ? dimensions.progressWidth
      : state === 'half'
      ? dimensions.progressHalfFill
      : 0;

  return (
    <View style={styles.segment}>
      {fillWidth > 0 && <View style={[styles.fill, { width: fillWidth }]} />}
    </View>
  );
}

export default function ProgressBar({ segments }: ProgressBarProps) {
  return (
    <View style={styles.container}>
      {segments.map((state, i) => (
        <Segment key={i} state={state} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    width: dimensions.contentWidth,
  } as ViewStyle,

  segment: {
    width: dimensions.progressWidth,
    height: dimensions.progressHeight,
    backgroundColor: colors.gray50,
    borderRadius: radii.md,
    overflow: 'hidden',
  } as ViewStyle,

  fill: {
    height: dimensions.progressHeight,
    backgroundColor: colors.green500,
    borderRadius: radii.md,
  } as ViewStyle,
});
