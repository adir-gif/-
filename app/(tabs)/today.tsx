import React, { useMemo } from 'react';
import { View } from 'react-native';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { Screen, ScreenHeader, Card, Text, Stack, Button, EmptyState, HabitRow } from '@/components';
import { useTodayHabits } from '@/store/selectors';
import { useAppStore } from '@/store/appStore';
import { computeStreak } from '@/domain/streaks';
import { dailyIndex } from '@/domain/messages';
import { MICRO_MESSAGES } from '@/content/microMessages';
import { useDirection } from '@/i18n/DirectionProvider';
import { useTheme } from '@/theme/useTheme';
import { dayjs, today } from '@/utils/date';

export default function TodayScreen() {
  const router = useRouter();
  const { t } = useTranslation();
  const { locale } = useDirection();
  const theme = useTheme();
  const habits = useTodayHabits();
  const completions = useAppStore((s) => s.completions);
  const t0 = today();

  const message = useMemo(() => {
    const list = MICRO_MESSAGES[locale] ?? MICRO_MESSAGES.en;
    return list[dailyIndex(t0, list.length)];
  }, [locale, t0]);

  const statuses = useMemo(
    () => habits.map((h) => ({ habit: h, streak: computeStreak(h, completions, t0) })),
    [habits, completions, t0],
  );
  const remaining = statuses.filter((s) => !s.streak.completedToday).length;
  const atRisk = statuses.filter((s) => s.streak.atRisk);
  const dateLabel = dayjs(t0).format(t('today.dateFormat'));

  return (
    <Screen scroll>
      <ScreenHeader
        title={t('today.greeting')}
        subtitle={dateLabel}
        actionLabel={t('today.addHabit')}
        onAction={() => router.push('/habit/new')}
      />

      {/* Daily original micro-message */}
      <Card style={{ backgroundColor: theme.colors.accentSoft, borderColor: 'transparent', marginBottom: theme.spacing.lg }}>
        <Text variant="caption" color="accent" style={{ marginBottom: 4, letterSpacing: 0.5 }}>
          {t('common.appName').toUpperCase()}
        </Text>
        <Text variant="heading">{message}</Text>
      </Card>

      {habits.length === 0 ? (
        <EmptyState
          glyph="◇"
          title={t('today.emptyTitle')}
          body={t('today.emptyBody')}
          ctaLabel={t('today.emptyCta')}
          onPressCta={() => router.push('/habit/new')}
        />
      ) : (
        <Stack gap="md">
          {/* Never-miss-twice recovery nudge */}
          {atRisk.map(({ habit }) => (
            <Card key={`risk-${habit.id}`} style={{ borderColor: theme.colors.atRisk, borderWidth: 1.5 }}>
              <Text variant="label" color="atRisk" style={{ marginBottom: 4 }}>
                {t('streak.recoverTitle')} · {habit.title}
              </Text>
              <Text variant="body" color="textSecondary" style={{ marginBottom: theme.spacing.md }}>
                {t('streak.recoverBody')}
              </Text>
              <Button
                label={t('streak.recoverCta')}
                variant="secondary"
                fullWidth={false}
                onPress={() => useAppStore.getState().toggleCompletion(habit.id)}
              />
            </Card>
          ))}

          {remaining === 0 ? (
            <Card style={{ alignItems: 'center', gap: 6, paddingVertical: theme.spacing.xl }}>
              <Text variant="title" align="center">
                {t('today.allDoneTitle')}
              </Text>
              <Text variant="body" color="textSecondary" align="center">
                {t('today.allDoneBody')}
              </Text>
            </Card>
          ) : (
            <Text variant="label" color="textMuted">
              {t('today.remaining', { count: remaining })}
            </Text>
          )}

          <Stack gap="sm">
            {statuses.map(({ habit }) => (
              <HabitRow key={habit.id} habit={habit} onPress={() => router.push(`/habit/${habit.id}`)} />
            ))}
          </Stack>
        </Stack>
      )}
    </Screen>
  );
}
