import React, { useState } from 'react';
import { Pressable, View } from 'react-native';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { Screen, Text, Button, TextField, Stack, Card } from '@/components';
import { useTheme } from '@/theme/useTheme';
import { useDirection } from '@/i18n/DirectionProvider';
import { useAppStore } from '@/store/appStore';

interface HabitDraft {
  title: string;
  cue: string;
  twoMinuteVersion: string;
}

const emptyDraft = (): HabitDraft => ({ title: '', cue: '', twoMinuteVersion: '' });

export default function Onboarding() {
  const router = useRouter();
  const { t } = useTranslation();
  const theme = useTheme();
  const { row } = useDirection();
  const store = useAppStore();

  const [step, setStep] = useState(0);
  const [identity, setIdentity] = useState('');
  const [drafts, setDrafts] = useState<HabitDraft[]>([emptyDraft()]);

  const examples = t('onboarding.identityExamples', { returnObjects: true }) as unknown as string[];
  const totalSteps = 4;

  const updateDraft = (i: number, patch: Partial<HabitDraft>) =>
    setDrafts((d) => d.map((draft, idx) => (idx === i ? { ...draft, ...patch } : draft)));

  const validHabits = drafts.filter((d) => d.title.trim().length > 0);
  const canContinueHabits = validHabits.length > 0;

  function finish() {
    let identityId: string | undefined;
    if (identity.trim()) identityId = store.addIdentity(identity).id;
    validHabits.forEach((d) => {
      store.addHabit({
        title: d.title.trim(),
        type: 'build',
        identityId,
        intention: {},
        twoMinuteVersion: d.twoMinuteVersion.trim() || d.title.trim(),
        cue: d.cue.trim() || undefined,
        schedule: { kind: 'daily' },
      });
    });
    store.completeOnboarding();
    router.replace('/(tabs)/today');
  }

  function skip() {
    store.completeOnboarding();
    router.replace('/(tabs)/today');
  }

  return (
    <Screen scroll>
      {/* progress + skip */}
      <View style={{ flexDirection: row, justifyContent: 'space-between', alignItems: 'center', marginBottom: theme.spacing.xl }}>
        <Text variant="caption" color="textMuted">
          {t('common.progressStep', { current: step + 1, total: totalSteps })}
        </Text>
        <Pressable onPress={skip} accessibilityRole="button">
          <Text variant="label" color="textMuted">
            {t('common.skip')}
          </Text>
        </Pressable>
      </View>

      {step === 0 && (
        <Stack gap="lg">
          <Text variant="display">{t('onboarding.welcomeTitle')}</Text>
          <Text variant="body" color="textSecondary">
            {t('onboarding.welcomeBody')}
          </Text>
          <Button label={t('onboarding.welcomeCta')} onPress={() => setStep(1)} />
        </Stack>
      )}

      {step === 1 && (
        <Stack gap="lg">
          <Text variant="title">{t('onboarding.identityTitle')}</Text>
          <Text variant="body" color="textSecondary">
            {t('onboarding.identityBody')}
          </Text>
          <TextField
            label={t('onboarding.identityPrefix')}
            value={identity}
            onChangeText={setIdentity}
            placeholder={t('onboarding.identityPlaceholder')}
            autoFocus
          />
          <View style={{ gap: theme.spacing.sm }}>
            <Text variant="caption" color="textMuted">
              {t('onboarding.identityExamplesTitle')}
            </Text>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: theme.spacing.sm }}>
              {examples.map((ex) => (
                <Pressable
                  key={ex}
                  onPress={() => setIdentity(ex)}
                  accessibilityRole="button"
                  style={{
                    backgroundColor: theme.colors.surfaceAlt,
                    paddingHorizontal: theme.spacing.md,
                    paddingVertical: theme.spacing.sm,
                    borderRadius: theme.radius.pill,
                  }}
                >
                  <Text variant="caption" color="textSecondary">
                    {ex}
                  </Text>
                </Pressable>
              ))}
            </View>
          </View>
          <NavRow onBack={() => setStep(0)} onNext={() => setStep(2)} backLabel={t('common.back')} nextLabel={t('common.next')} />
        </Stack>
      )}

      {step === 2 && (
        <Stack gap="lg">
          <Text variant="title">{t('onboarding.habitsTitle')}</Text>
          <Text variant="body" color="textSecondary">
            {t('onboarding.habitsBody')}
          </Text>
          {drafts.map((d, i) => (
            <Card key={i}>
              <Stack gap="md">
                <TextField
                  label={`${t('habit.titleLabel')} ${i + 1}`}
                  value={d.title}
                  onChangeText={(v) => updateDraft(i, { title: v })}
                  placeholder={t('onboarding.habitTitlePlaceholder')}
                />
                <TextField
                  label={t('onboarding.cueLabel')}
                  value={d.cue}
                  onChangeText={(v) => updateDraft(i, { cue: v })}
                  placeholder={t('onboarding.cuePlaceholder')}
                />
                <TextField
                  label={t('onboarding.twoMinTitle')}
                  helpText={t('onboarding.twoMinBody')}
                  value={d.twoMinuteVersion}
                  onChangeText={(v) => updateDraft(i, { twoMinuteVersion: v })}
                  placeholder={t('onboarding.twoMinPlaceholder')}
                />
              </Stack>
            </Card>
          ))}
          {drafts.length < 3 && (
            <Button label={t('onboarding.addAnother')} variant="ghost" onPress={() => setDrafts((d) => [...d, emptyDraft()])} />
          )}
          <NavRow
            onBack={() => setStep(1)}
            onNext={() => setStep(3)}
            backLabel={t('common.back')}
            nextLabel={t('common.next')}
            nextDisabled={!canContinueHabits}
          />
        </Stack>
      )}

      {step === 3 && (
        <Stack gap="lg">
          <Text variant="display">{t('onboarding.finishTitle')}</Text>
          <Text variant="body" color="textSecondary">
            {t('onboarding.finishBody')}
          </Text>
          {identity.trim() ? (
            <Card style={{ backgroundColor: theme.colors.accentSoft, borderColor: 'transparent' }}>
              <Text variant="caption" color="accent">
                {t('onboarding.identityPrefix')}
              </Text>
              <Text variant="heading">{identity.trim()}</Text>
            </Card>
          ) : null}
          <Button label={t('onboarding.finishCta')} onPress={finish} />
        </Stack>
      )}
    </Screen>
  );
}

function NavRow({
  onBack,
  onNext,
  backLabel,
  nextLabel,
  nextDisabled,
}: {
  onBack: () => void;
  onNext: () => void;
  backLabel: string;
  nextLabel: string;
  nextDisabled?: boolean;
}) {
  const { row } = useDirection();
  return (
    <View style={{ flexDirection: row, gap: 12 }}>
      <Button label={backLabel} variant="secondary" onPress={onBack} style={{ flex: 1 }} />
      <Button label={nextLabel} onPress={onNext} disabled={nextDisabled} style={{ flex: 1 }} />
    </View>
  );
}
