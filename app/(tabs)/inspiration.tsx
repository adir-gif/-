import React from 'react';
import { View } from 'react-native';
import { useRouter } from 'expo-router';
import { useTranslation } from 'react-i18next';
import { Screen, ScreenHeader, Card, Text, Stack, Pill } from '@/components';
import { INSPIRATION } from '@/content/inspiration';
import { useDirection } from '@/i18n/DirectionProvider';
import { useTheme } from '@/theme/useTheme';

export default function InspirationScreen() {
  const router = useRouter();
  const { t } = useTranslation();
  const { locale, row } = useDirection();
  const theme = useTheme();

  return (
    <Screen scroll>
      <ScreenHeader title={t('inspiration.title')} subtitle={t('inspiration.intro')} />
      <Stack gap="md">
        {INSPIRATION.map((item) => (
          <Card key={item.id} onPress={() => router.push(`/inspiration/${item.id}`)} accessibilityLabel={item.title[locale]}>
            <View style={{ flexDirection: row, justifyContent: 'space-between', alignItems: 'center', marginBottom: theme.spacing.sm }}>
              <Pill label={item.type === 'principle' ? t('inspiration.principleTag') : t('inspiration.storyTag')} tone="accent" />
              <Text variant="caption" color="textMuted">
                {item.minutes} min
              </Text>
            </View>
            <Text variant="heading">{item.title[locale]}</Text>
            <Text variant="body" color="textSecondary" numberOfLines={2} style={{ marginTop: 4 }}>
              {item.body[locale][0]}
            </Text>
            <Text variant="label" color="accent" style={{ marginTop: theme.spacing.md }}>
              {t('inspiration.readMore')} →
            </Text>
          </Card>
        ))}
      </Stack>
    </Screen>
  );
}
