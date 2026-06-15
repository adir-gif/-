import React, { useMemo, useState } from 'react';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { Screen, Text, Stack, Card, Button, TextField, SectionTitle } from '@/components';
import { useAppStore } from '@/store/appStore';
import { useTheme } from '@/theme/useTheme';
import { dayjs, today, weekStart } from '@/utils/date';

const PROMPT_KEYS = ['wins', 'friction', 'next'] as const;

export default function WeeklyReflection() {
  const router = useRouter();
  const { t } = useTranslation();
  const theme = useTheme();
  const reflections = useAppStore((s) => s.reflections);
  const addReflection = useAppStore((s) => s.addReflection);

  const wk = weekStart(today());
  const existing = useMemo(() => reflections.find((r) => r.weekStartDate === wk), [reflections, wk]);

  const [answers, setAnswers] = useState<Record<string, string>>(() => {
    const init: Record<string, string> = {};
    PROMPT_KEYS.forEach((k) => {
      init[k] = existing?.answers.find((a) => a.promptKey === k)?.answer ?? '';
    });
    return init;
  });
  const [saved, setSaved] = useState(false);

  function save() {
    addReflection(
      wk,
      PROMPT_KEYS.map((k) => ({ promptKey: k, answer: answers[k].trim() })).filter((a) => a.answer),
    );
    setSaved(true);
  }

  const history = reflections
    .filter((r) => r.weekStartDate !== wk)
    .sort((a, b) => (a.weekStartDate < b.weekStartDate ? 1 : -1));

  return (
    <Screen scroll>
      <Text variant="title" accessibilityRole="header">
        {t('reflection.title')}
      </Text>
      <Text variant="caption" color="textMuted" style={{ marginTop: 4, marginBottom: theme.spacing.lg }}>
        {t('reflection.weekOf', { date: dayjs(wk).format('MMM D') })}
      </Text>

      <Text variant="body" color="textSecondary" style={{ marginBottom: theme.spacing.lg }}>
        {t('reflection.intro')}
      </Text>

      <Stack gap="lg">
        {PROMPT_KEYS.map((k) => (
          <TextField
            key={k}
            label={t(`reflection.prompts.${k}`)}
            value={answers[k]}
            onChangeText={(v) => {
              setAnswers((a) => ({ ...a, [k]: v }));
              setSaved(false);
            }}
            placeholder={t('reflection.placeholder')}
            multiline
          />
        ))}

        <Button label={saved ? t('reflection.saved') : t('reflection.save')} onPress={save} />
        <Button label={t('common.close')} variant="ghost" onPress={() => router.back()} />

        {history.length > 0 && (
          <>
            <SectionTitle>{t('reflection.historyTitle')}</SectionTitle>
            {history.map((r) => (
              <Card key={r.id}>
                <Text variant="label" color="accent">
                  {t('reflection.weekOf', { date: dayjs(r.weekStartDate).format('MMM D') })}
                </Text>
                {r.answers.map((a) => (
                  <Text key={a.promptKey} variant="body" color="textSecondary" style={{ marginTop: theme.spacing.sm }}>
                    {a.answer}
                  </Text>
                ))}
              </Card>
            ))}
          </>
        )}
      </Stack>
    </Screen>
  );
}
