import React from 'react';
import { View } from 'react-native';
import { Habit } from '@/models/types';
import { useAppStore } from '@/store/appStore';
import { isScheduledOn } from '@/domain/streaks';
import { addDays, today } from '@/utils/date';
import { useTheme } from '@/theme/useTheme';
import { useDirection } from '@/i18n/DirectionProvider';

/**
 * "Don't break the chain" strip: the last `length` days. Filled = completed,
 * hollow = missed scheduled day, faint = rest day, ringed = today.
 */
export function StreakChain({ habit, length = 14 }: { habit: Habit; length?: number }) {
  const theme = useTheme();
  const { isRTL } = useDirection();
  const completions = useAppStore((s) => s.completions);
  const t = today();
  const done = new Set(completions.filter((c) => c.habitId === habit.id).map((c) => c.date));

  const days: { key: string; scheduled: boolean; completed: boolean; isToday: boolean }[] = [];
  for (let i = length - 1; i >= 0; i--) {
    const key = addDays(t, -i);
    days.push({
      key,
      scheduled: isScheduledOn(habit.schedule, key),
      completed: done.has(key),
      isToday: key === t,
    });
  }

  return (
    <View
      style={{
        flexDirection: isRTL ? 'row-reverse' : 'row',
        gap: 4,
        alignItems: 'center',
      }}
      accessibilityLabel={`Recent activity: ${[...done].length} completions`}
    >
      {days.map((d) => {
        const bg = d.completed
          ? theme.colors.accent
          : d.scheduled
            ? 'transparent'
            : theme.colors.surfaceAlt;
        return (
          <View
            key={d.key}
            style={{
              width: 14,
              height: 14,
              borderRadius: 4,
              backgroundColor: bg,
              borderWidth: d.isToday ? 2 : d.completed ? 0 : 1,
              borderColor: d.isToday
                ? theme.colors.accent
                : d.scheduled
                  ? theme.colors.border
                  : 'transparent',
            }}
          />
        );
      })}
    </View>
  );
}
