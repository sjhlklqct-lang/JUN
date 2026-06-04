import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Colors, Spacing, Typography } from '../theme/colors';

export default function StatusTimeline({ steps }) {
  return (
    <View style={styles.container}>
      {steps.map((step, index) => {
        const isLast = index === steps.length - 1;
        return (
          <View key={index} style={styles.stepRow}>
            <View style={styles.leftCol}>
              <View style={[
                styles.dot,
                step.done && styles.dotDone,
                step.active && styles.dotActive,
              ]}>
                {step.done && <View style={styles.checkInner} />}
                {step.active && <View style={styles.activePulse} />}
              </View>
              {!isLast && (
                <View style={[styles.line, step.done && styles.lineDone]} />
              )}
            </View>
            <View style={styles.content}>
              <Text style={[
                styles.stepTitle,
                step.active && styles.stepTitleActive,
                !step.done && !step.active && styles.stepTitlePending,
              ]}>
                {step.titleZh} / {step.titleEn}
              </Text>
              {step.timestamp ? (
                <Text style={styles.timestamp}>{step.timestamp}</Text>
              ) : (
                <Text style={styles.timestampPending}>待處理 / Pending</Text>
              )}
              {step.note ? <Text style={styles.note}>{step.note}</Text> : null}
            </View>
          </View>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { paddingVertical: Spacing.sm },
  stepRow: {
    flexDirection: 'row',
    minHeight: 56,
  },
  leftCol: {
    alignItems: 'center',
    width: 28,
    marginRight: Spacing.md,
  },
  dot: {
    width: 20,
    height: 20,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: Colors.border,
    backgroundColor: Colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dotDone: {
    borderColor: Colors.success,
    backgroundColor: Colors.success,
  },
  dotActive: {
    borderColor: Colors.accent,
    backgroundColor: Colors.accent,
  },
  checkInner: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.textInverse,
  },
  activePulse: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.textInverse,
  },
  line: {
    width: 2,
    flex: 1,
    backgroundColor: Colors.border,
    marginVertical: 2,
  },
  lineDone: {
    backgroundColor: Colors.success,
  },
  content: {
    flex: 1,
    paddingBottom: Spacing.md,
  },
  stepTitle: {
    ...Typography.body,
    color: Colors.textSecondary,
    fontWeight: '500',
  },
  stepTitleActive: {
    color: Colors.accent,
    fontWeight: '700',
  },
  stepTitlePending: {
    color: Colors.textMuted,
  },
  timestamp: {
    ...Typography.caption,
    color: Colors.textMuted,
    marginTop: 2,
  },
  timestampPending: {
    ...Typography.caption,
    color: Colors.textMuted,
    fontStyle: 'italic',
    marginTop: 2,
  },
  note: {
    ...Typography.bodySmall,
    color: Colors.textSecondary,
    backgroundColor: Colors.surfaceAlt,
    borderRadius: 6,
    padding: Spacing.sm,
    marginTop: Spacing.xs,
  },
});
