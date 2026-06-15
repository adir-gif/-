import React from 'react';
import { View } from 'react-native';
import { useTranslation } from 'react-i18next';
import { useTheme } from '@/theme/useTheme';
import { Button, Text } from './primitives';

/** Friendly empty state with an optional call to action. */
export function EmptyState({
  glyph = '◇',
  title,
  body,
  ctaLabel,
  onPressCta,
}: {
  glyph?: string;
  title: string;
  body?: string;
  ctaLabel?: string;
  onPressCta?: () => void;
}) {
  const theme = useTheme();
  return (
    <View style={{ alignItems: 'center', gap: theme.spacing.md, paddingVertical: theme.spacing.xxxl }}>
      <Text variant="display" align="center" color="textMuted">
        {glyph}
      </Text>
      <Text variant="heading" align="center">
        {title}
      </Text>
      {body ? (
        <Text variant="body" color="textSecondary" align="center" style={{ maxWidth: 320 }}>
          {body}
        </Text>
      ) : null}
      {ctaLabel && onPressCta ? (
        <View style={{ marginTop: theme.spacing.md }}>
          <Button label={ctaLabel} onPress={onPressCta} fullWidth={false} />
        </View>
      ) : null}
    </View>
  );
}

/** Themed fallback shown by the ErrorBoundary. */
function ErrorFallback({ onRetry }: { onRetry: () => void }) {
  const { t } = useTranslation();
  const theme = useTheme();
  return (
    <View style={{ flex: 1, backgroundColor: theme.colors.bg, justifyContent: 'center', padding: theme.spacing.xl }}>
      <EmptyState
        glyph="⚠"
        title={t('errors.title')}
        body={t('errors.body')}
        ctaLabel={t('errors.retry')}
        onPressCta={onRetry}
      />
    </View>
  );
}

/** Catches render errors anywhere below and shows a recoverable error screen. */
export class ErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error: unknown) {
    // In production this is where we'd log to a local diagnostics buffer.
    if (__DEV__) console.warn('Cairn caught an error:', error);
  }

  render() {
    if (this.state.hasError) {
      return <ErrorFallback onRetry={() => this.setState({ hasError: false })} />;
    }
    return this.props.children;
  }
}
