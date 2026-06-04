import React, { useState } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity,
  StyleSheet, SafeAreaView,
} from 'react-native';
import { Colors, Spacing, BorderRadius, Typography } from '../theme/colors';

const POLICY = {
  policyNo: 'HK-IPMI-2024-88321',
  plan: 'Premier Global Plan',
  insurer: 'Global Health Insurance Co.',
  policyHolder: 'Chan Tai Man 陳大文',
  dob: '15 March 1985',
  idNo: 'A123456(7)',
  effectiveDate: '1 January 2024',
  expiryDate:    '31 December 2024',
  premium: 'HKD 38,400 / year',
  paymentMode: 'Annual',
};

const COVERAGE_ITEMS = [
  {
    category: '住院保障 Inpatient Benefits',
    icon: '🛏',
    items: [
      { name: '病房及膳食 Room & Board',        limit: 'HKD 6,000/night', used: 'HKD 0' },
      { name: '手術費用 Surgical Fees',          limit: 'HKD 300,000/yr',  used: 'HKD 42,000' },
      { name: '加護病房 ICU',                    limit: 'HKD 10,000/night',used: 'HKD 0' },
      { name: '年度住院限額 Annual Inpatient',   limit: 'HKD 2,000,000',   used: 'HKD 42,000' },
    ],
  },
  {
    category: '門診保障 Outpatient Benefits',
    icon: '🏥',
    items: [
      { name: '普通科診症 GP Consultation',      limit: 'HKD 300/visit',   used: 'HKD 1,200' },
      { name: '專科診症 Specialist',             limit: 'HKD 800/visit',   used: 'HKD 3,800' },
      { name: '物理治療 Physiotherapy',          limit: 'HKD 400/session', used: 'HKD 0' },
      { name: '年度門診限額 Annual Outpatient',  limit: 'HKD 80,000',      used: 'HKD 5,000' },
    ],
  },
  {
    category: '牙科保障 Dental Benefits',
    icon: '🦷',
    items: [
      { name: '基本牙科 Basic Dental',           limit: 'HKD 5,000/yr',   used: 'HKD 5,000' },
      { name: '主要牙科 Major Dental',           limit: 'HKD 15,000/yr',  used: 'HKD 7,500' },
      { name: '矯形牙科 Orthodontic',            limit: 'HKD 20,000 lifetime', used: 'HKD 0' },
    ],
  },
  {
    category: '視力保障 Vision Benefits',
    icon: '👁',
    items: [
      { name: '眼科檢查 Eye Examination',        limit: 'HKD 600/yr',     used: 'HKD 0' },
      { name: '眼鏡/隱形眼鏡 Eyewear',          limit: 'HKD 1,200/yr',   used: 'HKD 0' },
      { name: '雷射矯視 LASIK',                  limit: 'HKD 15,000',     used: 'HKD 0' },
    ],
  },
];

const DEPENDENTS = [
  { name: 'Chan Siu Ming 陳小明', relation: 'Child', dob: '12 Jun 2012', id: 'B9876543' },
  { name: 'Lee Mei Yee 李美儀', relation: 'Spouse', dob: '22 Aug 1987', id: 'C5432198' },
];

export default function PolicyScreen({ navigation }) {
  const [activeTab, setActiveTab] = useState('overview');

  const tabs = [
    { id: 'overview',   labelZh: '概覽',    labelEn: 'Overview' },
    { id: 'coverage',   labelZh: '保障範圍', labelEn: 'Coverage' },
    { id: 'dependents', labelZh: '受保人',   labelEn: 'Dependents' },
    { id: 'documents',  labelZh: '文件',    labelEn: 'Documents' },
  ];

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.navBar}>
        <TouchableOpacity onPress={() => navigation?.goBack()} style={styles.backBtn}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.navTitle}>我的保單 My Policy</Text>
        <View style={{ width: 44 }} />
      </View>

      {/* Policy Hero */}
      <View style={styles.hero}>
        <View style={styles.heroTop}>
          <Text style={styles.heroPlan}>{POLICY.plan}</Text>
          <View style={styles.activeBadge}>
            <Text style={styles.activeBadgeText}>✓ 有效 Active</Text>
          </View>
        </View>
        <Text style={styles.heroPolicyNo}>{POLICY.policyNo}</Text>
        <Text style={styles.heroHolder}>{POLICY.policyHolder}</Text>
        <View style={styles.heroDates}>
          <View>
            <Text style={styles.heroDateLabel}>生效日期 Effective</Text>
            <Text style={styles.heroDateValue}>{POLICY.effectiveDate}</Text>
          </View>
          <View style={styles.heroDivider} />
          <View>
            <Text style={styles.heroDateLabel}>到期日期 Expiry</Text>
            <Text style={styles.heroDateValue}>{POLICY.expiryDate}</Text>
          </View>
          <View style={styles.heroDivider} />
          <View>
            <Text style={styles.heroDateLabel}>保費 Premium</Text>
            <Text style={styles.heroDateValue}>{POLICY.premium}</Text>
          </View>
        </View>
      </View>

      {/* Tabs */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.tabBar}>
        {tabs.map(tab => (
          <TouchableOpacity
            key={tab.id}
            style={[styles.tab, activeTab === tab.id && styles.tabActive]}
            onPress={() => setActiveTab(tab.id)}
          >
            <Text style={[styles.tabText, activeTab === tab.id && styles.tabTextActive]}>
              {tab.labelZh} {tab.labelEn}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <ScrollView showsVerticalScrollIndicator={false}>
        {/* Overview */}
        {activeTab === 'overview' && (
          <View style={styles.section}>
            <View style={styles.card}>
              <Text style={styles.cardTitle}>保單資料 Policy Details</Text>
              {[
                ['保單號碼 Policy No.',     POLICY.policyNo],
                ['保險公司 Insurer',        POLICY.insurer],
                ['出生日期 Date of Birth',  POLICY.dob],
                ['身份證 ID No.',           POLICY.idNo],
                ['付款方式 Payment',        POLICY.paymentMode],
              ].map(([label, value]) => (
                <View key={label} style={styles.infoRow}>
                  <Text style={styles.infoLabel}>{label}</Text>
                  <Text style={styles.infoValue}>{value}</Text>
                </View>
              ))}
            </View>

            {/* Usage summary */}
            <View style={styles.card}>
              <Text style={styles.cardTitle}>使用摘要 Usage Summary</Text>
              {[
                { label: '住院 Inpatient',    total: 2000000, used: 42000 },
                { label: '門診 Outpatient',   total: 80000,   used: 5000 },
                { label: '牙科 Dental',       total: 20000,   used: 12500 },
              ].map(item => {
                const pct = Math.round((item.used / item.total) * 100);
                return (
                  <View key={item.label} style={styles.usageItem}>
                    <View style={styles.usageHeader}>
                      <Text style={styles.usageLabel}>{item.label}</Text>
                      <Text style={styles.usagePct}>{pct}%</Text>
                    </View>
                    <View style={styles.usageBarBg}>
                      <View style={[styles.usageBarFill, { width: `${pct}%` }]} />
                    </View>
                    <Text style={styles.usageDetail}>
                      HKD {item.used.toLocaleString()} / {item.total.toLocaleString()}
                    </Text>
                  </View>
                );
              })}
            </View>
          </View>
        )}

        {/* Coverage */}
        {activeTab === 'coverage' && (
          <View style={styles.section}>
            {COVERAGE_ITEMS.map(group => (
              <View key={group.category} style={styles.card}>
                <View style={styles.coverageGroupHeader}>
                  <Text style={styles.coverageIcon}>{group.icon}</Text>
                  <Text style={styles.cardTitle}>{group.category}</Text>
                </View>
                {group.items.map(item => (
                  <View key={item.name} style={styles.coverageRow}>
                    <Text style={styles.coverageName}>{item.name}</Text>
                    <View style={{ alignItems: 'flex-end' }}>
                      <Text style={styles.coverageLimit}>{item.limit}</Text>
                      <Text style={styles.coverageUsed}>已用 {item.used}</Text>
                    </View>
                  </View>
                ))}
              </View>
            ))}
          </View>
        )}

        {/* Dependents */}
        {activeTab === 'dependents' && (
          <View style={styles.section}>
            <View style={styles.card}>
              <Text style={styles.cardTitle}>主被保人 Primary Insured</Text>
              <View style={styles.memberCard}>
                <View style={styles.memberAvatar}>
                  <Text style={styles.memberAvatarText}>陳</Text>
                </View>
                <View style={{ flex: 1 }}>
                  <Text style={styles.memberName}>{POLICY.policyHolder}</Text>
                  <Text style={styles.memberDetail}>主被保人 Primary • DOB: {POLICY.dob}</Text>
                  <Text style={styles.memberDetail}>{POLICY.idNo}</Text>
                </View>
              </View>
            </View>

            <View style={styles.card}>
              <Text style={styles.cardTitle}>受養人 Dependents</Text>
              {DEPENDENTS.map(dep => (
                <View key={dep.id} style={styles.memberCard}>
                  <View style={[styles.memberAvatar, { backgroundColor: Colors.accentLight }]}>
                    <Text style={styles.memberAvatarText}>
                      {dep.name.charAt(0)}
                    </Text>
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.memberName}>{dep.name}</Text>
                    <Text style={styles.memberDetail}>{dep.relation} • DOB: {dep.dob}</Text>
                    <Text style={styles.memberDetail}>{dep.id}</Text>
                  </View>
                </View>
              ))}
              <TouchableOpacity style={styles.addDepBtn}>
                <Text style={styles.addDepText}>+ 新增受養人 Add Dependent</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}

        {/* Documents */}
        {activeTab === 'documents' && (
          <View style={styles.section}>
            <View style={styles.card}>
              <Text style={styles.cardTitle}>保單文件 Policy Documents</Text>
              {[
                { name: 'Policy Certificate.pdf',        date: '1 Jan 2024',  size: '2.1 MB' },
                { name: 'Benefit Schedule 2024.pdf',     date: '1 Jan 2024',  size: '3.4 MB' },
                { name: 'General Conditions.pdf',        date: '1 Jan 2024',  size: '1.8 MB' },
                { name: 'Member Handbook_EN.pdf',        date: '1 Jan 2024',  size: '4.2 MB' },
                { name: 'Member Handbook_繁體中文.pdf',  date: '1 Jan 2024',  size: '4.5 MB' },
              ].map(doc => (
                <TouchableOpacity key={doc.name} style={styles.docRow}>
                  <Text style={styles.docIcon}>📄</Text>
                  <View style={{ flex: 1 }}>
                    <Text style={styles.docName}>{doc.name}</Text>
                    <Text style={styles.docMeta}>{doc.date} · {doc.size}</Text>
                  </View>
                  <Text style={styles.docDownload}>⬇️</Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}

        <View style={{ height: Spacing.xxl }} />
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.background },
  navBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    backgroundColor: Colors.primary,
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.md,
  },
  backBtn: { padding: Spacing.sm, width: 44 },
  backIcon: { fontSize: 20, color: Colors.textInverse },
  navTitle: { ...Typography.h4, color: Colors.textInverse },

  hero: {
    backgroundColor: Colors.primary,
    paddingHorizontal: Spacing.md,
    paddingBottom: Spacing.lg,
  },
  heroTop: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 },
  heroPlan: { ...Typography.h3, color: Colors.textInverse },
  activeBadge: {
    backgroundColor: 'rgba(46,204,113,0.25)',
    borderRadius: BorderRadius.full,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 3,
    borderWidth: 1,
    borderColor: Colors.success,
  },
  activeBadgeText: { ...Typography.caption, color: Colors.success, fontWeight: '700' },
  heroPolicyNo: { ...Typography.caption, color: Colors.accentLight, marginBottom: 4 },
  heroHolder: { ...Typography.body, color: 'rgba(255,255,255,0.85)', marginBottom: Spacing.md },
  heroDates: {
    flexDirection: 'row',
    backgroundColor: 'rgba(255,255,255,0.1)',
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
  },
  heroDateLabel: { ...Typography.caption, color: 'rgba(255,255,255,0.6)' },
  heroDateValue: { ...Typography.bodySmall, color: Colors.textInverse, fontWeight: '600', marginTop: 2 },
  heroDivider: { width: 1, backgroundColor: 'rgba(255,255,255,0.2)', marginHorizontal: Spacing.md },

  tabBar: {
    backgroundColor: Colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  tab: {
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.md,
    borderBottomWidth: 2,
    borderBottomColor: 'transparent',
  },
  tabActive: { borderBottomColor: Colors.accent },
  tabText: { ...Typography.bodySmall, color: Colors.textSecondary },
  tabTextActive: { color: Colors.accent, fontWeight: '700' },

  section: { padding: Spacing.md },
  card: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    marginBottom: Spacing.md,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.06,
    shadowRadius: 6,
    elevation: 2,
  },
  cardTitle: { ...Typography.h4, color: Colors.textPrimary, marginBottom: Spacing.md },

  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: Colors.divider,
  },
  infoLabel: { ...Typography.bodySmall, color: Colors.textSecondary, flex: 1 },
  infoValue: { ...Typography.bodySmall, color: Colors.textPrimary, fontWeight: '600', flex: 1, textAlign: 'right' },

  usageItem: { marginBottom: Spacing.md },
  usageHeader: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 4 },
  usageLabel: { ...Typography.bodySmall, color: Colors.textSecondary },
  usagePct: { ...Typography.bodySmall, color: Colors.primary, fontWeight: '700' },
  usageBarBg: { height: 8, backgroundColor: Colors.surfaceAlt, borderRadius: 4, overflow: 'hidden', marginBottom: 4 },
  usageBarFill: { height: '100%', backgroundColor: Colors.accent, borderRadius: 4 },
  usageDetail: { ...Typography.caption, color: Colors.textMuted },

  coverageGroupHeader: { flexDirection: 'row', alignItems: 'center', marginBottom: Spacing.sm },
  coverageIcon: { fontSize: 20, marginRight: Spacing.sm },
  coverageRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: Colors.divider,
  },
  coverageName: { ...Typography.bodySmall, color: Colors.textSecondary, flex: 1, marginRight: Spacing.sm },
  coverageLimit: { ...Typography.bodySmall, color: Colors.primary, fontWeight: '600' },
  coverageUsed: { ...Typography.caption, color: Colors.textMuted },

  memberCard: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: Spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: Colors.divider,
    marginBottom: Spacing.sm,
  },
  memberAvatar: {
    width: 44, height: 44, borderRadius: 22,
    backgroundColor: Colors.primary,
    alignItems: 'center', justifyContent: 'center',
    marginRight: Spacing.md,
  },
  memberAvatarText: { ...Typography.h4, color: Colors.textInverse },
  memberName: { ...Typography.body, color: Colors.textPrimary, fontWeight: '600' },
  memberDetail: { ...Typography.caption, color: Colors.textSecondary, marginTop: 2 },

  addDepBtn: {
    borderWidth: 1.5,
    borderColor: Colors.accent,
    borderStyle: 'dashed',
    borderRadius: BorderRadius.md,
    paddingVertical: 12,
    alignItems: 'center',
    marginTop: Spacing.sm,
  },
  addDepText: { ...Typography.bodySmall, color: Colors.accent, fontWeight: '600' },

  docRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: Colors.divider,
  },
  docIcon: { fontSize: 20, marginRight: Spacing.md },
  docName: { ...Typography.bodySmall, color: Colors.textPrimary, fontWeight: '500' },
  docMeta: { ...Typography.caption, color: Colors.textMuted, marginTop: 2 },
  docDownload: { fontSize: 18 },
});
