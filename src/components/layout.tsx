import React from 'react';
import { Switch, View } from 'react-native';
import { useTheme } from '@/theme/useTheme';
import { useDirection } from '@/i18n/DirectionProvider';
import { Button, Card, Text } from './primitives';

/** Large screen title with an optional trailing action. */
export function ScreenHeader({
  title,
  subtitle,
  actionLabel,
  onAction,
}: {
  title: string;
  subtitle?: string;
  actionLabel?: string;
  onAction?: () => void;
}) {
  const theme = useTheme();
  const { row } = useDirection();
  return (
    <View style={{ flexDirection: row, alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: theme.spacing.lg, gap: theme.spacing.md }}>
      <View style={{ flex: 1, gap: 2 }}>
        <Text variant="display" accessibilityRole="header">
          {title}
        </Text>
        {subtitle ? (
          <Text variant="body" color="textSecondary">
            {subtitle}
          </Text>
        ) : null}
      </View>
      {actionLabel && onAction ? (
        <Button label={actionLabel} onPress={onAction} variant="secondary" fullWidth={false} />
      ) : null}
    </View>
  );
}

export function SectionTitle({ children }: { children: React.ReactNode }) {
  const theme = useTheme();
  return (
    <Text variant="label" color="textMuted" style={{ marginTop: theme.spacing.lg, marginBottom: theme.spacing.sm, letterSpacing: 0.5 }}>
      {children}
    </Text>
  );
}

export function StatCard({ label, value, hint }: { label: string; value: string; hint?: string }) {
  const theme = useTheme();
  return (
    <Card style={{ flex: 1 }}>
      <Text variant="caption" color="textMuted">
        {label}
      </Text>
      <Text variant="title" color="accent" style={{ marginTop: theme.spacing.xs }}>
        {value}
      </Text>
      {hint ? (
        <Text variant="caption" color="textMuted" style={{ marginTop: 2 }}>
          {hint}
        </Text>
      ) : null}
    </Card>
  );
}

/** A settings list row: label + help text on the start edge, control at the end. */
export function SettingRow({
  label,
  help,
  control,
}: {
  label: string;
  help?: string;
  control: React.ReactNode;
}) {
  const theme = useTheme();
  const { row } = useDirection();
  return (
    <View
      style={{
        flexDirection: row,
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: theme.spacing.lg,
        paddingVertical: theme.spacing.md,
      }}
    >
      <View style={{ flex: 1, gap: 2 }}>
        <Text variant="body">{label}</Text>
        {help ? (
          <Text variant="caption" color="textMuted">
            {help}
          </Text>
        ) : null}
      </View>
      <View>{control}</View>
    </View>
  );
}

export function ThemedSwitch({ value, onValueChange }: { value: boolean; onValueChange: (v: boolean) => void }) {
  const theme = useTheme();
  return (
    <Switch
      value={value}
      onValueChange={onValueChange}
      trackColor={{ false: theme.colors.surfaceAlt, true: theme.colors.accent }}
      thumbColor={theme.colors.surface}
    />
  );
}
