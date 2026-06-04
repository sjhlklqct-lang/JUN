import React from 'react';
import {
  View, Text, ScrollView, TouchableOpacity,
  StyleSheet, SafeAreaView, StatusBar,
} from 'react-native';
import { Colors, Spacing, BorderRadius, Typography } from '../theme/colors';
import ClaimCard from '../components/ClaimCard';

const MOCK_USER = {
  name: 'Chan Tai Man',
  nameZh: '陳大文',
  policyNo: 'HK-IPMI-2024-88321',
  memberSince: '2021',
};

const MOCK_POLICY = {
  plan: 'Premier Global Plan',
  annualLimit: 2000000,
  used: 348500,
  renewalDate: '2025-01-15',
};

const QUICK_ACTIONS = [
  { id: 'claim',    icon: '📋', labelZh: '提交理賠',   labelEn: 'Submit Claim',     screen: 'ClaimSubmit' },
  { id: 'track',    icon: '🔍', labelZh: '追蹤理賠',   labelEn: 'Track Claim',      screen: 'ClaimTracking' },
  { id: 'policy',   icon: '📄', labelZh: '我的保單',   labelEn: 'My Policy',        screen: 'Policy' },
  { id: 'network',  icon: '🏥', labelZh: '醫療網絡',   labelEn: 'Medical Network',  screen: 'MedicalNetwork' },
];

const RECENT_CLAIMS = [
  {
    id: 'CLM-2024-0931',
    type: '門診 / Outpatient',
    description: 'General Consultation – Dr. Lee Clinic',
    visitDate: '12 Dec 2024',
    amount: 1200,
    status: 'approved',
    progress: 100,
  },
  {
    id: 'CLM-2024-0887',
    type: '住院 / Inpatient',
    description: 'Appendectomy – HK Adventist Hospital',
    visitDate: '28 Nov 2024',
    amount: 42000,
    status: 'review',
    progress: 60,
  },
  {
    id: 'CLM-2024-0864',
    type: '專科 / Specialist',
    description: 'Cardiology Consultation',
    visitDate: '15 Nov 2024',
    amount: 3800,
    status: 'pending',
    progress: 20,
  },
];

export default function HomeScreen({ navigation }) {
  const usedPercent = Math.round((MOCK_POLICY.used / MOCK_POLICY.annualLimit) * 100);

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="light-content" backgroundColor={Colors.primary} />
      <ScrollView showsVerticalScrollIndicator={false}>

        {/* Header */}
        <View style={styles.header}>
          <View style={styles.headerTop}>
            <View>
              <Text style={styles.greeting}>早安 Good Morning,</Text>
              <Text style={styles.userName}>{MOCK_USER.nameZh} {MOCK_USER.name}</Text>
            </View>
            <TouchableOpacity style={styles.notifBtn}>
              <Text style={styles.notifIcon}>🔔</Text>
              <View style={styles.notifBadge} />
            </TouchableOpacity>
          </View>

          {/* Policy Card */}
          <View style={styles.policyCard}>
            <View style={styles.policyCardHeader}>
              <Text style={styles.policyPlan}>{MOCK_POLICY.plan}</Text>
              <Text style={styles.policyNo}>{MOCK_USER.policyNo}</Text>
            </View>

            <View style={styles.limitRow}>
              <View>
                <Text style={styles.limitLabel}>年度保障上限 / Annual Limit</Text>
                <Text style={styles.limitValue}>
                  HKD {MOCK_POLICY.annualLimit.toLocaleString()}
                </Text>
              </View>
              <View style={{ alignItems: 'flex-end' }}>
                <Text style={styles.limitLabel}>已使用 / Used</Text>
                <Text style={styles.limitUsed}>
                  HKD {MOCK_POLICY.used.toLocaleString()}
                </Text>
              </View>
            </View>

            <View style={styles.limitBarBg}>
              <View style={[styles.limitBarFill, { width: `${usedPercent}%` }]} />
            </View>
            <Text style={styles.limitCaption}>{usedPercent}% 已使用 / Used</Text>

            <View style={styles.renewalRow}>
              <Text style={styles.renewalText}>
                🗓 續保日期 Renewal: {MOCK_POLICY.renewalDate}
              </Text>
            </View>
          </View>
        </View>

        {/* Quick Actions */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>快速操作 Quick Actions</Text>
          <View style={styles.quickGrid}>
            {QUICK_ACTIONS.map(action => (
              <TouchableOpacity
                key={action.id}
                style={styles.quickItem}
                onPress={() => navigation?.navigate(action.screen)}
              >
                <View style={styles.quickIcon}>
                  <Text style={styles.quickIconText}>{action.icon}</Text>
                </View>
                <Text style={styles.quickLabelZh}>{action.labelZh}</Text>
                <Text style={styles.quickLabelEn}>{action.labelEn}</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Recent Claims */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>最近理賠 Recent Claims</Text>
            <TouchableOpacity onPress={() => navigation?.navigate('ClaimTracking')}>
              <Text style={styles.seeAll}>查看全部 See All</Text>
            </TouchableOpacity>
          </View>

          {RECENT_CLAIMS.map(claim => (
            <ClaimCard
              key={claim.id}
              claim={claim}
              onPress={() => navigation?.navigate('ClaimDetail', { claim })}
            />
          ))}
        </View>

        {/* Emergency Banner */}
        <View style={styles.emergencyBanner}>
          <Text style={styles.emergencyIcon}>🚨</Text>
          <View style={{ flex: 1 }}>
            <Text style={styles.emergencyTitle}>緊急求助 Emergency Assistance</Text>
            <Text style={styles.emergencySubtitle}>24/7 Global Hotline: +852 3111 8888</Text>
          </View>
          <TouchableOpacity style={styles.emergencyCallBtn}>
            <Text style={styles.emergencyCallText}>致電 Call</Text>
          </TouchableOpacity>
        </View>

        <View style={{ height: Spacing.xxl }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: Colors.primary,
  },
  header: {
    backgroundColor: Colors.primary,
    paddingHorizontal: Spacing.md,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.xl,
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: Spacing.lg,
  },
  greeting: {
    ...Typography.bodySmall,
    color: Colors.accentLight,
    opacity: 0.9,
  },
  userName: {
    ...Typography.h2,
    color: Colors.textInverse,
  },
  notifBtn: {
    position: 'relative',
    padding: Spacing.sm,
  },
  notifIcon: { fontSize: 22 },
  notifBadge: {
    position: 'absolute',
    top: 8,
    right: 8,
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.danger,
    borderWidth: 1.5,
    borderColor: Colors.primary,
  },
  policyCard: {
    backgroundColor: 'rgba(255,255,255,0.12)',
    borderRadius: BorderRadius.xl,
    padding: Spacing.md,
    borderWidth: 1,
    borderColor: 'rgba(255,255,255,0.2)',
  },
  policyCardHeader: {
    marginBottom: Spacing.md,
  },
  policyPlan: {
    ...Typography.h3,
    color: Colors.textInverse,
  },
  policyNo: {
    ...Typography.caption,
    color: Colors.accentLight,
    marginTop: 2,
  },
  limitRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: Spacing.sm,
  },
  limitLabel: {
    ...Typography.caption,
    color: 'rgba(255,255,255,0.7)',
    marginBottom: 2,
  },
  limitValue: {
    ...Typography.h4,
    color: Colors.textInverse,
  },
  limitUsed: {
    ...Typography.h4,
    color: Colors.accentLight,
  },
  limitBarBg: {
    height: 6,
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: 3,
    overflow: 'hidden',
  },
  limitBarFill: {
    height: '100%',
    backgroundColor: Colors.accent,
    borderRadius: 3,
  },
  limitCaption: {
    ...Typography.caption,
    color: 'rgba(255,255,255,0.6)',
    marginTop: 4,
    textAlign: 'right',
  },
  renewalRow: {
    marginTop: Spacing.sm,
    paddingTop: Spacing.sm,
    borderTopWidth: 1,
    borderTopColor: 'rgba(255,255,255,0.15)',
  },
  renewalText: {
    ...Typography.bodySmall,
    color: 'rgba(255,255,255,0.8)',
  },

  section: {
    backgroundColor: Colors.background,
    paddingHorizontal: Spacing.md,
    paddingTop: Spacing.lg,
  },
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: Spacing.md,
  },
  sectionTitle: {
    ...Typography.h3,
    color: Colors.textPrimary,
    marginBottom: Spacing.md,
  },
  seeAll: {
    ...Typography.bodySmall,
    color: Colors.accent,
    fontWeight: '600',
  },

  quickGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginHorizontal: -Spacing.xs,
  },
  quickItem: {
    width: '25%',
    alignItems: 'center',
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.xs,
  },
  quickIcon: {
    width: 52,
    height: 52,
    borderRadius: BorderRadius.md,
    backgroundColor: Colors.surface,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: Spacing.xs,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 2,
  },
  quickIconText: { fontSize: 24 },
  quickLabelZh: {
    ...Typography.caption,
    color: Colors.textPrimary,
    fontWeight: '600',
    textAlign: 'center',
  },
  quickLabelEn: {
    ...Typography.caption,
    color: Colors.textMuted,
    textAlign: 'center',
    marginTop: 1,
  },

  emergencyBanner: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FEF0ED',
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    margin: Spacing.md,
    borderLeftWidth: 4,
    borderLeftColor: Colors.danger,
  },
  emergencyIcon: { fontSize: 24, marginRight: Spacing.sm },
  emergencyTitle: {
    ...Typography.h4,
    color: Colors.danger,
  },
  emergencySubtitle: {
    ...Typography.bodySmall,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  emergencyCallBtn: {
    backgroundColor: Colors.danger,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderRadius: BorderRadius.full,
  },
  emergencyCallText: {
    ...Typography.label,
    color: Colors.textInverse,
  },
});
