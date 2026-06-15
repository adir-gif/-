import React from 'react';
import { View } from 'react-native';
import Svg, { Circle, Path, Line, G } from 'react-native-svg';
import { useTheme } from '@/theme/useTheme';
import { useDirection } from '@/i18n/DirectionProvider';
import { compoundingSeries } from '@/domain/compounding';

/* ----------------------------------------------------------- ProgressRing - */
export function ProgressRing({
  progress,
  size = 72,
  strokeWidth = 8,
  color,
  children,
}: {
  progress: number; // 0..1
  size?: number;
  strokeWidth?: number;
  color?: string;
  children?: React.ReactNode;
}) {
  const theme = useTheme();
  const stroke = color ?? theme.colors.accent;
  const r = (size - strokeWidth) / 2;
  const cx = size / 2;
  const circumference = 2 * Math.PI * r;
  const clamped = Math.max(0, Math.min(1, progress));
  const dash = circumference * clamped;

  return (
    <View style={{ width: size, height: size, alignItems: 'center', justifyContent: 'center' }}>
      <Svg width={size} height={size}>
        <G rotation={-90} origin={`${cx}, ${cx}`}>
          <Circle cx={cx} cy={cx} r={r} stroke={theme.colors.surfaceAlt} strokeWidth={strokeWidth} fill="none" />
          <Circle
            cx={cx}
            cy={cx}
            r={r}
            stroke={stroke}
            strokeWidth={strokeWidth}
            fill="none"
            strokeLinecap="round"
            strokeDasharray={`${dash}, ${circumference}`}
          />
        </G>
      </Svg>
      <View style={{ position: 'absolute', alignItems: 'center', justifyContent: 'center' }}>
        {children}
      </View>
    </View>
  );
}

/* ------------------------------------------------------ CompoundingChart -- */
/**
 * Two curves over `days`: +1%/day (growth) and -1%/day (decline). Values are
 * normalised to the max so the exponential fits the box. Mirrors horizontally
 * in RTL so the time axis flows from the reading-start edge.
 */
export function CompoundingChart({
  days = 365,
  width = 300,
  height = 160,
}: {
  days?: number;
  width?: number;
  height?: number;
}) {
  const theme = useTheme();
  const { isRTL } = useDirection();
  const series = compoundingSeries(days);
  const maxVal = series[series.length - 1].growth;
  const padX = 6;
  const padY = 10;
  const innerW = width - padX * 2;
  const innerH = height - padY * 2;

  const xFor = (day: number) => {
    const t = day / days;
    const x = padX + (isRTL ? 1 - t : t) * innerW;
    return x;
  };
  const yFor = (val: number) => padY + innerH - (val / maxVal) * innerH;

  const toPath = (key: 'growth' | 'decline') =>
    series
      .map((p, i) => `${i === 0 ? 'M' : 'L'} ${xFor(p.day).toFixed(1)} ${yFor(p[key]).toFixed(1)}`)
      .join(' ');

  const baselineY = yFor(1);

  return (
    <Svg width={width} height={height}>
      {/* baseline at value = 1.0 (today) */}
      <Line
        x1={padX}
        y1={baselineY}
        x2={width - padX}
        y2={baselineY}
        stroke={theme.colors.border}
        strokeWidth={1}
        strokeDasharray="3,4"
      />
      <Path d={toPath('decline')} stroke={theme.colors.chartBaseline} strokeWidth={2.5} fill="none" strokeLinecap="round" />
      <Path d={toPath('growth')} stroke={theme.colors.chartGood} strokeWidth={3} fill="none" strokeLinecap="round" />
    </Svg>
  );
}
