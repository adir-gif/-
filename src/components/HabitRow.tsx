import React, { useEffect } from 'react';
import { Platform, Pressable, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import Svg, { Path } from 'react-native-svg';
import * as Haptics from 'expo-haptics';
import { useTranslation } from 'react-i18next';
import { Habit } from '@/models/types';
import { useAppStore } from '@/store/appStore';
import { useStreak, useIsCompletedToday } from '@/store/selectors';
import { useTheme } from '@/theme/useTheme';
import { useDirection } from '@/i18n/DirectionProvider';
import { Text, Pill } from './primitives';

function hapticTick() {
  if (Platform.OS === 'web') return;
  try {
    void Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Medium);
  } catch {
    /* haptics unavailable — no-op */
  }
}

/** Animated circular check-off control — the app's signature micro-interaction. */
function CheckButton({
  completed,
  onToggle,
  label,
}: {
  completed: boolean;
  onToggle: () => void;
  label: string;
}) {
  const theme = useTheme();
  const fill = useSharedValue(completed ? 1 : 0);
  const press = useSharedValue(1);

  useEffect(() => {
    fill.value = theme.reducedMotion
      ? withTiming(completed ? 1 : 0, { duration: 0 })
      : withSpring(completed ? 1 : 0, { damping: 12, stiffness: 200 });
  }, [completed, theme.reducedMotion, fill]);

  const fillStyle = useAnimatedStyle(() => ({
    transform: [{ scale: 0.4 + 0.6 * fill.value }],
    opacity: fill.value,
  }));
  const pressStyle = useAnimatedStyle(() => ({ transform: [{ scale: press.value }] }));

  return (
    <Pressable
      onPress={() => {
        hapticTick();
        if (!theme.reducedMotion) {
          press.value = withSpring(0.86, { damping: 14, stiffness: 320 }, () => {
            press.value = withSpring(1, { damping: 12, stiffness: 260 });
          });
        }
        onToggle();
      }}
      accessibilityRole="checkbox"
      accessibilityState={{ checked: completed }}
      accessibilityLabel={label}
      hitSlop={10}
    >
      <Animated.View
        style={[
          {
            width: 36,
            height: 36,
            borderRadius: 18,
            borderWidth: 2,
            borderColor: completed ? theme.colors.accent : theme.colors.border,
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: 'transparent',
          },
          pressStyle,
        ]}
      >
        <Animated.View
          style={[
            {
              position: 'absolute',
              width: 36,
              height: 36,
              borderRadius: 18,
              backgroundColor: theme.colors.accent,
              alignItems: 'center',
              justifyContent: 'center',
            },
            fillStyle,
          ]}
        >
          <Svg width={18} height={18} viewBox="0 0 24 24">
            <Path
              d="M5 13l4 4L19 7"
              stroke={theme.colors.onAccent}
              strokeWidth={3}
              fill="none"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </Svg>
        </Animated.View>
      </Animated.View>
    </Pressable>
  );
}

export function HabitRow({ habit, onPress }: { habit: Habit; onPress: () => void }) {
  const theme = useTheme();
  const { row } = useDirection();
  const { t } = useTranslation();
  const toggle = useAppStore((s) => s.toggleCompletion);
  const completed = useIsCompletedToday(habit.id);
  const streak = useStreak(habit);

  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={habit.title}
      style={({ pressed }) => ({
        flexDirection: row,
        alignItems: 'center',
        gap: theme.spacing.lg,
        padding: theme.spacing.lg,
        borderRadius: theme.radius.lg,
        backgroundColor: theme.colors.surface,
        borderWidth: 1,
        borderColor: theme.colors.border,
        opacity: pressed ? 0.92 : 1,
      })}
    >
      <CheckButton
        completed={completed}
        onToggle={() => toggle(habit.id)}
        label={`${completed ? t('streak.doneToday') : t('common.done')}: ${habit.title}`}
      />
      <View style={{ flex: 1, gap: 2 }}>
        <Text variant="bodyStrong" numberOfLines={1}>
          {habit.title}
        </Text>
        <Text variant="caption" color="textMuted" numberOfLines={1}>
          {habit.twoMinuteVersion}
        </Text>
      </View>
      <View style={{ alignItems: 'flex-end', gap: 4 }}>
        {streak && streak.current > 0 ? (
          <Text variant="label" color="accent">
            {`▲ ${t('streak.count', { count: streak.current })}`}
          </Text>
        ) : null}
        {streak?.atRisk ? <Pill label={t('streak.atRisk')} tone="atRisk" /> : null}
        {streak?.broken ? <Pill label={t('streak.broken')} tone="danger" /> : null}
      </View>
    </Pressable>
  );
}
