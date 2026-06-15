import React, { useMemo } from 'react';
import { View } from 'react-native';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import {
  Screen,
  ScreenHeader,
  Card,
  Text,
  Stack,
  StatCard,
  SectionTitle,
  EmptyState,
  CompoundingChart,
  ProgressRing,
  StreakChain,
} from '@/components';
import { useActiveHabits } from '@/store/selectors';
import { useAppStore } from '@/store/appStore';
import { completionRate, computeStreak, totalCompletions } from '@/domain/streaks';
import { compoundedGrowth } from '@/domain/compounding';
import { useTheme } from '@/theme/useTheme';
import { useDirection } from '@/i18n/DirectionProvider';
import { today } from '@/utils/date';

export default function ProgressScreen() {
  const router = useRouter();
  const { t } = useTranslation();
  const theme = useTheme();
  const { row } = useDirection();
  const habits = useActiveHabits();
  const completions = useAppStore((s) => s.completions);
  const identities = useAppStore((s) => s.identities);
  const t0 = today();

  const stats = useMemo(() => {
    if (habits.length === 0) return null;
    const perHabit = habits.map((h) => ({
      habit: h,
      streak: computeStreak(h, completions, t0),
      rate: completionRate(h, completions, 30, t0),
      total: totalCompletions(h.id, completions),
    }));
    const avgRate = perHabit.reduce((s, p) => s + p.rate, 0) / perHabit.length;
    const longest = perHabit.reduce((m, p) => Math.max(m, p.streak.longest), 0);
    const totalReps = perHabit.reduce((s, p) => s + p.total, 0);
    return { perHabit, avgRate, longest, totalReps };
  }, [habits, completions, t0]);

  const yearFactor = Math.round(compoundedGrowth(365));

  if (!stats || completions.length === 0) {
    return (
      <Screen scroll>
        <ScreenHeader title={t('progress.title')} />
        <EmptyState glyph="▲" title={t('progress.emptyTitle')} body={t('progress.emptyBody')} />
      </Screen>
    );
  }

  const tallyKey = identities.length > 0 ? 'progress.identityTally' : 'progress.identityTallyGeneric';

  return (
    <Screen scroll>
      <ScreenHeader
        title={t('progress.title')}
        actionLabel={t('reflection.title')}
        onAction={() => router.push('/reflection/weekly')}
      />

      <Stack gap="md">
        <View style={{ flexDirection: row, gap: theme.spacing.md }}>
          <StatCard
            label={t('progress.completionRate')}
            value={`${Math.round(stats.avgRate * 100)}%`}
            hint={t('progress.last30')}
          />
          <StatCard label={t('progress.longestStreak')} value={t('streak.count', { count: stats.longest })} />
        </View>

        {/* Identity reinforcement */}
        <Card style={{ backgroundColor: theme.colors.accentSoft, borderColor: 'transparent' }}>
          <Text variant="label" color="accent">
            {t('progress.identityTallyTitle')}
          </Text>
          <Text variant="heading" style={{ marginTop: 4 }}>
            {t(tallyKey, { count: stats.totalReps })}
          </Text>
        </Card>

        {/* Compounding chart */}
        <Card>
          <Text variant="bodyStrong">{t('progress.compoundingTitle')}</Text>
          <Text variant="caption" color="textMuted" style={{ marginBottom: theme.spacing.md }}>
            {t('progress.compoundingBody')}
          </Text>
          <View style={{ alignItems: 'center' }}>
            <CompoundingChart width={300} height={150} />
          </View>
          <View style={{ flexDirection: row, justifyContent: 'space-between', marginTop: theme.spacing.sm }}>
            <Text variant="caption" color="chartGood">
              ▲ {t('progress.growthLine')}
            </Text>
            <Text variant="caption" color="textMuted">
              ▼ {t('progress.baselineLine')}
            </Text>
          </View>
          <Text variant="caption" color="textSecondary" style={{ marginTop: theme.spacing.sm }}>
            {t('progress.compoundingCaption', { factor: yearFactor })}
          </Text>
        </Card>

        {/* Per-habit breakdown */}
        <SectionTitle>{t('progress.perHabitTitle')}</SectionTitle>
        {stats.perHabit.map(({ habit, streak, rate }) => (
          <Card key={habit.id} onPress={() => router.push(`/habit/${habit.id}`)} accessibilityLabel={habit.title}>
            <View style={{ flexDirection: row, alignItems: 'center', gap: theme.spacing.lg }}>
              <ProgressRing progress={rate} size={56} strokeWidth={6}>
                <Text variant="caption" color="textSecondary">
                  {Math.round(rate * 100)}%
                </Text>
              </ProgressRing>
              <View style={{ flex: 1, gap: 6 }}>
                <Text variant="bodyStrong" numberOfLines={1}>
                  {habit.title}
                </Text>
                <StreakChain habit={habit} length={14} />
                <Text variant="caption" color="textMuted">
                  {t('progress.currentStreak')}: {t('streak.count', { count: streak.current })}
                </Text>
              </View>
            </View>
          </Card>
        ))}
      </Stack>
    </Screen>
  );
}
