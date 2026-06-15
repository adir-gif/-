import React from 'react';
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleProp,
  Text as RNText,
  TextInput,
  TextStyle,
  View,
  ViewStyle,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTheme } from '@/theme/useTheme';
import { useDirection } from '@/i18n/DirectionProvider';
import { ColorTheme, TypeRole } from '@/theme/tokens';

type ColorToken = keyof ColorTheme;

/* ----------------------------------------------------------------- Text --- */
export function Text({
  children,
  variant = 'body',
  color = 'textPrimary',
  align,
  style,
  numberOfLines,
  accessibilityRole,
}: {
  children: React.ReactNode;
  variant?: TypeRole;
  color?: ColorToken | string;
  align?: TextStyle['textAlign'];
  style?: StyleProp<TextStyle>;
  numberOfLines?: number;
  accessibilityRole?: 'header' | 'text' | 'none';
}) {
  const theme = useTheme();
  const { textAlign } = useDirection();
  const resolved = (theme.colors as unknown as Record<string, string>)[color as string] ?? color;
  return (
    <RNText
      numberOfLines={numberOfLines}
      accessibilityRole={accessibilityRole}
      style={[
        theme.typography[variant],
        { color: resolved as string, textAlign: align ?? textAlign, writingDirection: 'auto' },
        style,
      ]}
    >
      {children}
    </RNText>
  );
}

/* --------------------------------------------------------------- Screen --- */
export function Screen({
  children,
  scroll = false,
  padded = true,
  style,
  contentStyle,
}: {
  children: React.ReactNode;
  scroll?: boolean;
  padded?: boolean;
  style?: StyleProp<ViewStyle>;
  contentStyle?: StyleProp<ViewStyle>;
}) {
  const theme = useTheme();
  const pad = padded ? { padding: theme.spacing.xl } : null;
  const base: ViewStyle = { flex: 1, backgroundColor: theme.colors.bg };
  if (scroll) {
    return (
      <SafeAreaView style={[base, style]} edges={['top', 'left', 'right']}>
        <ScrollView
          contentContainerStyle={[pad, { paddingBottom: theme.spacing.xxxl }, contentStyle]}
          showsVerticalScrollIndicator={false}
          keyboardShouldPersistTaps="handled"
        >
          {children}
        </ScrollView>
      </SafeAreaView>
    );
  }
  return (
    <SafeAreaView style={[base, style]} edges={['top', 'left', 'right']}>
      <View style={[{ flex: 1 }, pad, contentStyle]}>{children}</View>
    </SafeAreaView>
  );
}

/* --------------------------------------------------------------- Button --- */
export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';

export function Button({
  label,
  onPress,
  variant = 'primary',
  disabled = false,
  loading = false,
  fullWidth = true,
  style,
}: {
  label: string;
  onPress: () => void;
  variant?: ButtonVariant;
  disabled?: boolean;
  loading?: boolean;
  fullWidth?: boolean;
  style?: StyleProp<ViewStyle>;
}) {
  const theme = useTheme();
  const c = theme.colors;
  const palettes: Record<ButtonVariant, { bg: string; fg: string; border?: string }> = {
    primary: { bg: c.accent, fg: c.onAccent },
    secondary: { bg: c.surfaceAlt, fg: c.textPrimary },
    ghost: { bg: 'transparent', fg: c.accent },
    danger: { bg: 'transparent', fg: c.danger, border: c.danger },
  };
  const p = palettes[variant];
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled || loading}
      accessibilityRole="button"
      accessibilityState={{ disabled: disabled || loading }}
      style={({ pressed }) => [
        {
          minHeight: 48,
          paddingHorizontal: theme.spacing.xl,
          paddingVertical: theme.spacing.md,
          borderRadius: theme.radius.md,
          backgroundColor: p.bg,
          borderWidth: p.border ? 1.5 : 0,
          borderColor: p.border,
          alignItems: 'center',
          justifyContent: 'center',
          alignSelf: fullWidth ? 'stretch' : 'flex-start',
          opacity: disabled ? 0.45 : pressed ? 0.85 : 1,
        },
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={p.fg} />
      ) : (
        <RNText style={[theme.typography.bodyStrong, { color: p.fg }]}>{label}</RNText>
      )}
    </Pressable>
  );
}

/* ----------------------------------------------------------------- Card --- */
export function Card({
  children,
  style,
  onPress,
  accessibilityLabel,
}: {
  children: React.ReactNode;
  style?: StyleProp<ViewStyle>;
  onPress?: () => void;
  accessibilityLabel?: string;
}) {
  const theme = useTheme();
  const cardStyle: StyleProp<ViewStyle> = [
    {
      backgroundColor: theme.colors.surface,
      borderRadius: theme.radius.lg,
      padding: theme.spacing.lg,
      borderWidth: 1,
      borderColor: theme.colors.border,
    },
    theme.elevation.card,
    style,
  ];
  if (onPress) {
    return (
      <Pressable
        onPress={onPress}
        accessibilityRole="button"
        accessibilityLabel={accessibilityLabel}
        style={({ pressed }) => [cardStyle, { opacity: pressed ? 0.9 : 1 }]}
      >
        {children}
      </Pressable>
    );
  }
  return <View style={cardStyle}>{children}</View>;
}

/* ----------------------------------------------------------------- Pill --- */
export function Pill({
  label,
  tone = 'neutral',
}: {
  label: string;
  tone?: 'neutral' | 'accent' | 'success' | 'atRisk' | 'danger';
}) {
  const theme = useTheme();
  const c = theme.colors;
  const map = {
    neutral: { bg: c.surfaceAlt, fg: c.textSecondary },
    accent: { bg: c.accentSoft, fg: c.accent },
    success: { bg: c.accentSoft, fg: c.success },
    atRisk: { bg: c.accentSoft, fg: c.atRisk },
    danger: { bg: c.accentSoft, fg: c.danger },
  } as const;
  const p = map[tone];
  return (
    <View
      style={{
        backgroundColor: p.bg,
        paddingHorizontal: theme.spacing.md,
        paddingVertical: theme.spacing.xs,
        borderRadius: theme.radius.pill,
        alignSelf: 'flex-start',
      }}
    >
      <RNText style={[theme.typography.caption, { color: p.fg }]}>{label}</RNText>
    </View>
  );
}

/* ------------------------------------------------------------ TextField --- */
export function TextField({
  label,
  value,
  onChangeText,
  placeholder,
  helpText,
  multiline = false,
  prefix,
  autoFocus,
}: {
  label?: string;
  value: string;
  onChangeText: (t: string) => void;
  placeholder?: string;
  helpText?: string;
  multiline?: boolean;
  prefix?: string;
  autoFocus?: boolean;
}) {
  const theme = useTheme();
  const { textAlign } = useDirection();
  return (
    <View style={{ gap: theme.spacing.xs }}>
      {label ? (
        <Text variant="label" color="textSecondary">
          {label}
        </Text>
      ) : null}
      <View
        style={{
          flexDirection: 'row',
          alignItems: 'center',
          backgroundColor: theme.colors.surface,
          borderWidth: 1,
          borderColor: theme.colors.border,
          borderRadius: theme.radius.md,
          paddingHorizontal: theme.spacing.lg,
          minHeight: 48,
        }}
      >
        {prefix ? (
          <RNText style={[theme.typography.body, { color: theme.colors.textMuted }]}>
            {prefix + ' '}
          </RNText>
        ) : null}
        <TextInput
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={theme.colors.textMuted}
          multiline={multiline}
          autoFocus={autoFocus}
          accessibilityLabel={label}
          style={[
            theme.typography.body,
            {
              flex: 1,
              color: theme.colors.textPrimary,
              textAlign,
              paddingVertical: theme.spacing.md,
              minHeight: multiline ? 88 : undefined,
              textAlignVertical: multiline ? 'top' : 'center',
            },
          ]}
        />
      </View>
      {helpText ? (
        <Text variant="caption" color="textMuted">
          {helpText}
        </Text>
      ) : null}
    </View>
  );
}

/* ------------------------------------------------- SegmentedControl ------- */
export function SegmentedControl<T extends string>({
  options,
  value,
  onChange,
}: {
  options: { value: T; label: string }[];
  value: T;
  onChange: (v: T) => void;
}) {
  const theme = useTheme();
  return (
    <View
      style={{
        flexDirection: 'row',
        backgroundColor: theme.colors.surfaceAlt,
        borderRadius: theme.radius.md,
        padding: 3,
      }}
    >
      {options.map((opt) => {
        const active = opt.value === value;
        return (
          <Pressable
            key={opt.value}
            onPress={() => onChange(opt.value)}
            accessibilityRole="button"
            accessibilityState={{ selected: active }}
            style={{
              flex: 1,
              minHeight: 40,
              alignItems: 'center',
              justifyContent: 'center',
              borderRadius: theme.radius.sm,
              backgroundColor: active ? theme.colors.surface : 'transparent',
            }}
          >
            <RNText
              style={[
                theme.typography.label,
                { color: active ? theme.colors.accent : theme.colors.textSecondary },
              ]}
            >
              {opt.label}
            </RNText>
          </Pressable>
        );
      })}
    </View>
  );
}

/* --------------------------------------------------------------- layout --- */
export function Divider() {
  const theme = useTheme();
  return <View style={{ height: 1, backgroundColor: theme.colors.border }} />;
}

export function Stack({
  children,
  gap = 'lg',
  style,
}: {
  children: React.ReactNode;
  gap?: keyof ReturnType<typeof useTheme>['spacing'];
  style?: StyleProp<ViewStyle>;
}) {
  const theme = useTheme();
  return <View style={[{ gap: theme.spacing[gap] }, style]}>{children}</View>;
}
