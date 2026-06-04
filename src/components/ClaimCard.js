import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Colors, Spacing, BorderRadius, Typography } from '../theme/colors';

const STATUS_CONFIG = {
  pending:  { label: '待審核 / Pending',   color: Colors.statusPending,  bg: '#FEF9EC' },
  review:   { label: '審核中 / In Review', color: Colors.statusReview,   bg: '#EBF5FB' },
  approved: { label: '已批准 / Approved',  color: Colors.statusApproved, bg: '#EAFAF1' },
  rejected: { label: '被拒絕 / Rejected',  color: Colors.statusRejected, bg: '#FDEDEC' },
  paid:     { label: '已付款 / Paid',      color: Colors.statusPaid,     bg: '#F5EEF8' },
};

export default function ClaimCard({ claim, onPress }) {
  const status = STATUS_CONFIG[claim.status] || STATUS_CONFIG.pending;

  return (
    <TouchableOpacity style={styles.card} onPress={onPress} activeOpacity={0.85}>
      <View style={styles.header}>
        <View style={styles.claimTypeTag}>
          <Text style={styles.claimTypeText}>{claim.type}</Text>
        </View>
        <View style={[styles.statusBadge, { backgroundColor: status.bg }]}>
          <View style={[styles.statusDot, { backgroundColor: status.color }]} />
          <Text style={[styles.statusText, { color: status.color }]}>{status.label}</Text>
        </View>
      </View>

      <Text style={styles.claimId}>#{claim.id}</Text>
      <Text style={styles.description}>{claim.description}</Text>

      <View style={styles.footer}>
        <View>
          <Text style={styles.footerLabel}>就診日期 / Date of Visit</Text>
          <Text style={styles.footerValue}>{claim.visitDate}</Text>
        </View>
        <View style={styles.amountContainer}>
          <Text style={styles.footerLabel}>理賠金額 / Amount</Text>
          <Text style={styles.amount}>HKD {claim.amount.toLocaleString()}</Text>
        </View>
      </View>

      <View style={styles.progressBar}>
        <View style={[styles.progressFill, { width: `${claim.progress}%`, backgroundColor: status.color }]} />
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    marginBottom: Spacing.md,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.sm,
  },
  claimTypeTag: {
    backgroundColor: Colors.surfaceAlt,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 3,
    borderRadius: BorderRadius.sm,
  },
  claimTypeText: {
    ...Typography.label,
    color: Colors.textSecondary,
  },
  statusBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.sm,
    paddingVertical: 4,
    borderRadius: BorderRadius.full,
  },
  statusDot: {
    width: 6,
    height: 6,
    borderRadius: 3,
    marginRight: 5,
  },
  statusText: {
    ...Typography.caption,
    fontWeight: '600',
  },
  claimId: {
    ...Typography.bodySmall,
    color: Colors.textMuted,
    marginBottom: 2,
  },
  description: {
    ...Typography.h4,
    color: Colors.textPrimary,
    marginBottom: Spacing.md,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    marginBottom: Spacing.sm,
  },
  footerLabel: {
    ...Typography.caption,
    color: Colors.textMuted,
    marginBottom: 2,
  },
  footerValue: {
    ...Typography.bodySmall,
    color: Colors.textSecondary,
    fontWeight: '500',
  },
  amountContainer: { alignItems: 'flex-end' },
  amount: {
    ...Typography.h4,
    color: Colors.primary,
  },
  progressBar: {
    height: 3,
    backgroundColor: Colors.divider,
    borderRadius: 2,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 2,
  },
});
