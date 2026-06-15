import React from 'react';
import { Alert, Linking, Platform, View } from 'react-native';
import { useTranslation } from 'react-i18next';
import {
  Screen,
  ScreenHeader,
  Card,
  Text,
  Stack,
  Button,
  SegmentedControl,
  SectionTitle,
  SettingRow,
  ThemedSwitch,
  Divider,
} from '@/components';
import { useSettings } from '@/store/selectors';
import { useAppStore } from '@/store/appStore';
import { BOOK_URL, APP_VERSION } from '@/content/links';
import { Locale, ThemePreference } from '@/models/types';
import { useTheme } from '@/theme/useTheme';

export default function SettingsScreen() {
  const { t } = useTranslation();
  const theme = useTheme();
  const settings = useSettings();
  const store = useAppStore();

  function confirmReset() {
    const doReset = () => store.resetAll();
    if (Platform.OS === 'web') {
      const webConfirm = (globalThis as any).confirm as ((m: string) => boolean) | undefined;
      if (!webConfirm || webConfirm(t('settings.resetConfirmBody'))) doReset();
    } else {
      Alert.alert(t('settings.resetConfirmTitle'), t('settings.resetConfirmBody'), [
        { text: t('common.cancel'), style: 'cancel' },
        { text: t('settings.resetAll'), style: 'destructive', onPress: doReset },
      ]);
    }
  }

  return (
    <Screen scroll>
      <ScreenHeader title={t('settings.title')} />

      <Stack gap="sm">
        {/* Language */}
        <SectionTitle>{t('settings.languageSection')}</SectionTitle>
        <Card>
          <SettingRow
            label={t('settings.followSystem')}
            control={
              <ThemedSwitch
                value={settings.followSystemLocale}
                onValueChange={(v) => store.updateSettings({ followSystemLocale: v })}
              />
            }
          />
          {!settings.followSystemLocale && (
            <>
              <Divider />
              <View style={{ paddingTop: theme.spacing.md }}>
                <SegmentedControl<Locale>
                  value={settings.locale}
                  onChange={(v) => store.updateSettings({ locale: v })}
                  options={[
                    { value: 'en', label: t('settings.languageEn') },
                    { value: 'he', label: t('settings.languageHe') },
                  ]}
                />
              </View>
            </>
          )}
        </Card>

        {/* Appearance */}
        <SectionTitle>{t('settings.appearanceSection')}</SectionTitle>
        <Card>
          <SegmentedControl<ThemePreference>
            value={settings.themePreference}
            onChange={(v) => store.updateSettings({ themePreference: v })}
            options={[
              { value: 'system', label: t('settings.themeSystem') },
              { value: 'light', label: t('settings.themeLight') },
              { value: 'dark', label: t('settings.themeDark') },
            ]}
          />
        </Card>

        {/* Motion + reminders */}
        <SectionTitle>{t('settings.motionSection')}</SectionTitle>
        <Card>
          <SettingRow
            label={t('settings.reduceMotion')}
            help={t('settings.reduceMotionHelp')}
            control={
              <ThemedSwitch value={settings.reducedMotion} onValueChange={(v) => store.updateSettings({ reducedMotion: v })} />
            }
          />
          <Divider />
          <SettingRow
            label={t('settings.reminders')}
            help={t('settings.remindersHelp')}
            control={
              <ThemedSwitch value={settings.remindersEnabled} onValueChange={(v) => store.updateSettings({ remindersEnabled: v })} />
            }
          />
        </Card>

        {/* Data */}
        <SectionTitle>{t('settings.dataSection')}</SectionTitle>
        <Card>
          <Stack gap="md">
            <View>
              <Button label={t('settings.loadSample')} variant="secondary" onPress={() => store.loadSampleData()} />
              <Text variant="caption" color="textMuted" style={{ marginTop: theme.spacing.sm }}>
                {t('settings.loadSampleHelp')}
              </Text>
            </View>
            <Button label={t('settings.resetAll')} variant="danger" onPress={confirmReset} />
          </Stack>
        </Card>

        {/* Privacy */}
        <SectionTitle>{t('settings.privacySection')}</SectionTitle>
        <Card>
          <Text variant="body" color="textSecondary">
            {t('settings.privacyBody')}
          </Text>
        </Card>

        {/* About + attribution */}
        <SectionTitle>{t('settings.aboutSection')}</SectionTitle>
        <Card style={{ backgroundColor: theme.colors.accentSoft, borderColor: 'transparent' }}>
          <Text variant="label" color="accent">
            {t('settings.attributionTitle')}
          </Text>
          <Text variant="body" color="textSecondary" style={{ marginVertical: theme.spacing.sm }}>
            {t('settings.attributionBody')}
          </Text>
          <Button label={t('settings.attributionCta')} variant="secondary" fullWidth={false} onPress={() => Linking.openURL(BOOK_URL)} />
        </Card>
        <Text variant="caption" color="textMuted" style={{ marginTop: theme.spacing.md }}>
          {t('common.appName')} · {t('settings.version', { version: APP_VERSION })}
        </Text>
      </Stack>
    </Screen>
  );
}
