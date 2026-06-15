import React from 'react';
import { Linking, View } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { Screen, Text, Stack, Card, Button, Pill } from '@/components';
import { INSPIRATION } from '@/content/inspiration';
import { BOOK_URL } from '@/content/links';
import { useDirection } from '@/i18n/DirectionProvider';
import { useTheme } from '@/theme/useTheme';

export default function InspirationDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { t } = useTranslation();
  const { locale } = useDirection();
  const theme = useTheme();
  const item = INSPIRATION.find((i) => i.id === id);

  if (!item) {
    return (
      <Screen>
        <Text variant="body">{t('errors.title')}</Text>
        <Button label={t('common.close')} onPress={() => router.back()} variant="ghost" />
      </Screen>
    );
  }

  return (
    <Screen scroll>
      <Pill label={item.type === 'principle' ? t('inspiration.principleTag') : t('inspiration.storyTag')} tone="accent" />
      <Text variant="title" accessibilityRole="header" style={{ marginVertical: theme.spacing.md }}>
        {item.title[locale]}
      </Text>
      <Stack gap="md">
        {item.body[locale].map((para, i) => (
          <Text key={i} variant="body" color="textSecondary">
            {para}
          </Text>
        ))}

        {/* Respectful attribution + outbound purchase link */}
        <Card style={{ backgroundColor: theme.colors.accentSoft, borderColor: 'transparent', marginTop: theme.spacing.lg }}>
          <Text variant="label" color="accent">
            {t('settings.attributionTitle')}
          </Text>
          <Text variant="body" color="textSecondary" style={{ marginVertical: theme.spacing.sm }}>
            {t('settings.attributionBody')}
          </Text>
          <Button label={t('settings.attributionCta')} variant="secondary" fullWidth={false} onPress={() => Linking.openURL(BOOK_URL)} />
        </Card>

        <Button label={t('common.close')} variant="ghost" onPress={() => router.back()} />
      </Stack>
    </Screen>
  );
}
