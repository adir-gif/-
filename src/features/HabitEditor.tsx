import React, { useMemo, useState } from 'react';
import { Alert, Platform, Pressable, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import {
  Screen,
  Text,
  Button,
  TextField,
  Stack,
  Card,
  SegmentedControl,
  SectionTitle,
  Divider,
} from '@/components';
import { useTheme } from '@/theme/useTheme';
import { useDirection } from '@/i18n/DirectionProvider';
import { useAppStore } from '@/store/appStore';
import { useActiveHabits, useHabit, useIdentities } from '@/store/selectors';
import { BUILD_LAWS, BREAK_LAWS, BREAK_LAW_FIELD } from '@/domain/fourLaws';
import { BreakingPlan, Habit, HabitType, Weekday } from '@/models/types';

interface Draft {
  type: HabitType;
  title: string;
  identityId?: string;
  scheduleKind: 'daily' | 'weekdays';
  weekdays: Weekday[];
  twoMinuteVersion: string;
  time: string;
  location: string;
  stackAfterHabitId?: string;
  cue: string;
  attractivenessNote: string;
  frictionNote: string;
  rewardNote: string;
  breakingPlan: BreakingPlan;
}

function fromHabit(h?: Habit): Draft {
  return {
    type: h?.type ?? 'build',
    title: h?.title ?? '',
    identityId: h?.identityId,
    scheduleKind: h?.schedule.kind === 'weekdays' ? 'weekdays' : 'daily',
    weekdays: h?.schedule.weekdays ?? [1, 2, 3, 4, 5],
    twoMinuteVersion: h?.twoMinuteVersion ?? '',
    time: h?.intention.time ?? '',
    location: h?.intention.location ?? '',
    stackAfterHabitId: h?.stackAfterHabitId,
    cue: h?.cue ?? '',
    attractivenessNote: h?.attractivenessNote ?? '',
    frictionNote: h?.frictionNote ?? '',
    rewardNote: h?.rewardNote ?? '',
    breakingPlan: h?.breakingPlan ?? {},
  };
}

const BUILD_FIELD_MAP = {
  obvious: 'cue',
  attractive: 'attractivenessNote',
  easy: 'frictionNote',
  satisfying: 'rewardNote',
} as const;

export function HabitEditor({ habitId }: { habitId?: string }) {
  const router = useRouter();
  const { t } = useTranslation();
  const theme = useTheme();
  const { row } = useDirection();
  const store = useAppStore();
  const existing = useHabit(habitId);
  const identities = useIdentities();
  const activeHabits = useActiveHabits();

  const [draft, setDraft] = useState<Draft>(() => fromHabit(existing));
  const set = <K extends keyof Draft>(key: K, value: Draft[K]) =>
    setDraft((d) => ({ ...d, [key]: value }));

  const weekdayLabels = t('habit.weekdayShort', { returnObjects: true }) as unknown as string[];
  const stackOptions = activeHabits.filter((h) => h.id !== habitId);
  const anchorHabit = stackOptions.find((h) => h.id === draft.stackAfterHabitId);

  const intentionPreview = useMemo(
    () =>
      t('habit.intentionSentence', {
        habit: draft.title || '…',
        time: draft.time || '…',
        location: draft.location || '…',
      }),
    [draft.title, draft.time, draft.location, t],
  );

  function save() {
    if (!draft.title.trim()) {
      notify(t('onboarding.needTitle'));
      return;
    }
    const payload = {
      title: draft.title.trim(),
      type: draft.type,
      identityId: draft.identityId,
      intention: { time: draft.time.trim() || undefined, location: draft.location.trim() || undefined },
      twoMinuteVersion: draft.twoMinuteVersion.trim() || draft.title.trim(),
      cue: draft.type === 'build' ? draft.cue.trim() || undefined : undefined,
      stackAfterHabitId: draft.stackAfterHabitId,
      schedule:
        draft.scheduleKind === 'weekdays'
          ? { kind: 'weekdays' as const, weekdays: draft.weekdays }
          : { kind: 'daily' as const },
      attractivenessNote: draft.attractivenessNote.trim() || undefined,
      frictionNote: draft.frictionNote.trim() || undefined,
      rewardNote: draft.rewardNote.trim() || undefined,
      breakingPlan: draft.type === 'break' ? draft.breakingPlan : undefined,
    };
    if (existing) store.updateHabit(existing.id, payload);
    else store.addHabit(payload);
    router.back();
  }

  function confirmDelete() {
    if (!existing) return;
    const doDelete = () => {
      store.deleteHabit(existing.id);
      router.back();
    };
    if (Platform.OS === 'web') {
      // RN Alert has no buttons on web; fall back to the browser confirm().
      const webConfirm = (globalThis as any).confirm as ((m: string) => boolean) | undefined;
      if (!webConfirm || webConfirm(t('habit.deleteConfirmBody'))) doDelete();
    } else {
      Alert.alert(t('habit.deleteConfirmTitle'), t('habit.deleteConfirmBody'), [
        { text: t('common.cancel'), style: 'cancel' },
        { text: t('common.delete'), style: 'destructive', onPress: doDelete },
      ]);
    }
  }

  return (
    <Screen scroll>
      <Text variant="title" accessibilityRole="header" style={{ marginBottom: theme.spacing.lg }}>
        {existing ? t('habit.editTitle') : t('habit.newTitle')}
      </Text>

      <Stack gap="lg">
        {/* Type */}
        <View style={{ gap: theme.spacing.sm }}>
          <Text variant="label" color="textSecondary">
            {t('habit.typeLabel')}
          </Text>
          <SegmentedControl
            value={draft.type}
            onChange={(v) => set('type', v)}
            options={[
              { value: 'build', label: t('habit.typeBuild') },
              { value: 'break', label: t('habit.typeBreak') },
            ]}
          />
        </View>

        <TextField
          label={t('habit.titleLabel')}
          value={draft.title}
          onChangeText={(v) => set('title', v)}
          placeholder={t('habit.titlePlaceholder')}
        />

        <TextField
          label={t('habit.twoMinLabel')}
          helpText={t('habit.twoMinHelp')}
          value={draft.twoMinuteVersion}
          onChangeText={(v) => set('twoMinuteVersion', v)}
          placeholder={t('habit.twoMinPlaceholder')}
        />

        {/* Identity link */}
        {identities.length > 0 && (
          <View style={{ gap: theme.spacing.sm }}>
            <Text variant="label" color="textSecondary">
              {t('habit.identityLabel')}
            </Text>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: theme.spacing.sm }}>
              <Chip label={t('habit.identityNone')} active={!draft.identityId} onPress={() => set('identityId', undefined)} />
              {identities.map((idn) => (
                <Chip
                  key={idn.id}
                  label={idn.statement}
                  active={draft.identityId === idn.id}
                  onPress={() => set('identityId', idn.id)}
                />
              ))}
            </View>
          </View>
        )}

        {/* Schedule */}
        <View style={{ gap: theme.spacing.sm }}>
          <Text variant="label" color="textSecondary">
            {t('habit.scheduleLabel')}
          </Text>
          <SegmentedControl
            value={draft.scheduleKind}
            onChange={(v) => set('scheduleKind', v)}
            options={[
              { value: 'daily', label: t('habit.scheduleDaily') },
              { value: 'weekdays', label: t('habit.scheduleWeekdays') },
            ]}
          />
          {draft.scheduleKind === 'weekdays' && (
            <View style={{ flexDirection: row, gap: theme.spacing.xs, marginTop: theme.spacing.sm }}>
              {weekdayLabels.map((lbl, idx) => {
                const wd = idx as Weekday;
                const active = draft.weekdays.includes(wd);
                return (
                  <Pressable
                    key={idx}
                    onPress={() =>
                      set(
                        'weekdays',
                        active ? draft.weekdays.filter((d) => d !== wd) : [...draft.weekdays, wd],
                      )
                    }
                    accessibilityRole="button"
                    accessibilityState={{ selected: active }}
                    style={{
                      flex: 1,
                      height: 40,
                      alignItems: 'center',
                      justifyContent: 'center',
                      borderRadius: theme.radius.sm,
                      backgroundColor: active ? theme.colors.accent : theme.colors.surfaceAlt,
                    }}
                  >
                    <Text variant="caption" color={active ? 'onAccent' : 'textSecondary'}>
                      {lbl}
                    </Text>
                  </Pressable>
                );
              })}
            </View>
          )}
        </View>

        {/* Implementation intention (build only) */}
        {draft.type === 'build' && (
          <Card>
            <Text variant="bodyStrong">{t('habit.intentionLabel')}</Text>
            <Text variant="caption" color="textMuted" style={{ marginBottom: theme.spacing.md }}>
              {t('habit.intentionHelp')}
            </Text>
            <Stack gap="md">
              <View style={{ flexDirection: row, gap: theme.spacing.md }}>
                <View style={{ flex: 1 }}>
                  <TextField label={t('habit.timeLabel')} value={draft.time} onChangeText={(v) => set('time', v)} placeholder={t('habit.timePlaceholder')} />
                </View>
                <View style={{ flex: 1 }}>
                  <TextField label={t('habit.locationLabel')} value={draft.location} onChangeText={(v) => set('location', v)} placeholder={t('habit.locationPlaceholder')} />
                </View>
              </View>
              <Text variant="body" color="accent">
                {intentionPreview}
              </Text>
            </Stack>
          </Card>
        )}

        {/* Habit stacking */}
        {stackOptions.length > 0 && (
          <Card>
            <Text variant="bodyStrong">{t('habit.stackLabel')}</Text>
            <Text variant="caption" color="textMuted" style={{ marginBottom: theme.spacing.md }}>
              {t('habit.stackHelp')}
            </Text>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: theme.spacing.sm }}>
              <Chip label={t('habit.stackNone')} active={!draft.stackAfterHabitId} onPress={() => set('stackAfterHabitId', undefined)} />
              {stackOptions.map((h) => (
                <Chip
                  key={h.id}
                  label={h.title}
                  active={draft.stackAfterHabitId === h.id}
                  onPress={() => set('stackAfterHabitId', h.id)}
                />
              ))}
            </View>
            {anchorHabit && (
              <Text variant="body" color="accent" style={{ marginTop: theme.spacing.md }}>
                {t('habit.stackSentence', { anchor: anchorHabit.title, habit: draft.title || '…' })}
              </Text>
            )}
          </Card>
        )}

        <Divider />

        {/* Four laws */}
        <SectionTitle>{draft.type === 'build' ? t('laws.buildSection') : t('laws.breakSection')}</SectionTitle>
        <Text variant="caption" color="textMuted">
          {draft.type === 'build' ? t('laws.buildIntro') : t('laws.breakIntro')}
        </Text>

        {draft.type === 'build'
          ? BUILD_LAWS.map((law) => {
              const field = BUILD_FIELD_MAP[law.key];
              return (
                <TextField
                  key={law.key}
                  label={t(`laws.build.${law.key}.title`)}
                  helpText={t(`laws.build.${law.key}.prompt`)}
                  value={draft[field]}
                  onChangeText={(v) => set(field, v)}
                  placeholder={t(`laws.build.${law.key}.placeholder`)}
                  multiline
                />
              );
            })
          : BREAK_LAWS.map((law) => {
              const field = BREAK_LAW_FIELD[law.key];
              return (
                <TextField
                  key={law.key}
                  label={t(`laws.break.${law.key}.title`)}
                  helpText={t(`laws.break.${law.key}.prompt`)}
                  value={draft.breakingPlan[field] ?? ''}
                  onChangeText={(v) => set('breakingPlan', { ...draft.breakingPlan, [field]: v })}
                  placeholder={t(`laws.break.${law.key}.placeholder`)}
                  multiline
                />
              );
            })}

        <View style={{ height: theme.spacing.md }} />
        <Button label={t('habit.saveCta')} onPress={save} />
        {existing && (
          <Button label={t('common.delete')} variant="danger" onPress={confirmDelete} />
        )}
        <Button label={t('common.cancel')} variant="ghost" onPress={() => router.back()} />
      </Stack>
    </Screen>
  );
}

function Chip({ label, active, onPress }: { label: string; active: boolean; onPress: () => void }) {
  const theme = useTheme();
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityState={{ selected: active }}
      style={{
        paddingHorizontal: theme.spacing.md,
        paddingVertical: theme.spacing.sm,
        borderRadius: theme.radius.pill,
        backgroundColor: active ? theme.colors.accent : theme.colors.surfaceAlt,
        maxWidth: 260,
      }}
    >
      <Text variant="caption" color={active ? 'onAccent' : 'textSecondary'} numberOfLines={1}>
        {label}
      </Text>
    </Pressable>
  );
}

function notify(msg: string) {
  if (Platform.OS === 'web') {
    const webAlert = (globalThis as any).alert as ((m: string) => void) | undefined;
    webAlert?.(msg);
  } else {
    Alert.alert(msg);
  }
}
