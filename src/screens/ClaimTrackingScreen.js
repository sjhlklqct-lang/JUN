import React, { useState } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity,
  StyleSheet, SafeAreaView, TextInput,
} from 'react-native';
import { Colors, Spacing, BorderRadius, Typography } from '../theme/colors';
import ClaimCard from '../components/ClaimCard';
import StatusTimeline from '../components/StatusTimeline';

const ALL_CLAIMS = [
  {
    id: 'CLM-2024-0931',
    type: '門診 / Outpatient',
    description: 'General Consultation – Dr. Lee Clinic',
    visitDate: '12 Dec 2024',
    amount: 1200,
    status: 'approved',
    progress: 100,
    timeline: [
      { titleZh: '理賠提交',   titleEn: 'Claim Submitted',    done: true,  active: false, timestamp: '12 Dec 2024, 10:32 AM' },
      { titleZh: '文件審核',   titleEn: 'Documents Verified',  done: true,  active: false, timestamp: '13 Dec 2024, 02:15 PM' },
      { titleZh: '醫療審查',   titleEn: 'Medical Assessment',  done: true,  active: false, timestamp: '14 Dec 2024, 11:00 AM' },
      { titleZh: '理賠批准',   titleEn: 'Claim Approved',      done: true,  active: false, timestamp: '15 Dec 2024, 09:45 AM', note: 'HKD 1,200 approved in full' },
      { titleZh: '付款處理',   titleEn: 'Payment Processed',   done: true,  active: false, timestamp: '17 Dec 2024, 03:00 PM', note: 'Transferred to HSBC ****4821' },
    ],
  },
  {
    id: 'CLM-2024-0887',
    type: '住院 / Inpatient',
    description: 'Appendectomy – HK Adventist Hospital',
    visitDate: '28 Nov 2024',
    amount: 42000,
    status: 'review',
    progress: 60,
    timeline: [
      { titleZh: '理賠提交',   titleEn: 'Claim Submitted',    done: true,  active: false, timestamp: '29 Nov 2024, 09:00 AM' },
      { titleZh: '文件審核',   titleEn: 'Documents Verified',  done: true,  active: false, timestamp: '30 Nov 2024, 02:30 PM' },
      { titleZh: '醫療審查',   titleEn: 'Medical Assessment',  done: false, active: true,  timestamp: 'In progress...', note: 'Under review by medical team. Expected: 3–5 business days.' },
      { titleZh: '理賠批准',   titleEn: 'Claim Approved',      done: false, active: false },
      { titleZh: '付款處理',   titleEn: 'Payment Processed',   done: false, active: false },
    ],
  },
  {
    id: 'CLM-2024-0864',
    type: '專科 / Specialist',
    description: 'Cardiology Consultation – CUHK Medical Centre',
    visitDate: '15 Nov 2024',
    amount: 3800,
    status: 'pending',
    progress: 20,
    timeline: [
      { titleZh: '理賠提交',   titleEn: 'Claim Submitted',    done: true,  active: false, timestamp: '16 Nov 2024, 11:00 AM' },
      { titleZh: '文件審核',   titleEn: 'Documents Verified',  done: false, active: true,  timestamp: 'Awaiting verification', note: 'Please ensure all receipts are clear and legible.' },
      { titleZh: '醫療審查',   titleEn: 'Medical Assessment',  done: false, active: false },
      { titleZh: '理賠批准',   titleEn: 'Claim Approved',      done: false, active: false },
      { titleZh: '付款處理',   titleEn: 'Payment Processed',   done: false, active: false },
    ],
  },
  {
    id: 'CLM-2024-0801',
    type: '牙科 / Dental',
    description: 'Root Canal Treatment',
    visitDate: '3 Oct 2024',
    amount: 8500,
    status: 'paid',
    progress: 100,
    timeline: [
      { titleZh: '理賠提交',   titleEn: 'Claim Submitted',    done: true, active: false, timestamp: '3 Oct 2024, 03:00 PM' },
      { titleZh: '文件審核',   titleEn: 'Documents Verified',  done: true, active: false, timestamp: '5 Oct 2024' },
      { titleZh: '醫療審查',   titleEn: 'Medical Assessment',  done: true, active: false, timestamp: '7 Oct 2024' },
      { titleZh: '理賠批准',   titleEn: 'Claim Approved',      done: true, active: false, timestamp: '8 Oct 2024', note: 'HKD 7,500 approved (policy limit applied)' },
      { titleZh: '付款處理',   titleEn: 'Payment Processed',   done: true, active: false, timestamp: '10 Oct 2024' },
    ],
  },
];

const FILTERS = [
  { id: 'all',      labelZh: '全部',   labelEn: 'All' },
  { id: 'pending',  labelZh: '待審核', labelEn: 'Pending' },
  { id: 'review',   labelZh: '審核中', labelEn: 'In Review' },
  { id: 'approved', labelZh: '已批准', labelEn: 'Approved' },
  { id: 'paid',     labelZh: '已付款', labelEn: 'Paid' },
];

export default function ClaimTrackingScreen({ navigation }) {
  const [filter, setFilter] = useState('all');
  const [search, setSearch] = useState('');
  const [selectedClaim, setSelectedClaim] = useState(null);

  const filtered = ALL_CLAIMS.filter(c => {
    const matchFilter = filter === 'all' || c.status === filter;
    const matchSearch = !search || c.id.includes(search.toUpperCase()) || c.description.toLowerCase().includes(search.toLowerCase());
    return matchFilter && matchSearch;
  });

  if (selectedClaim) {
    return (
      <SafeAreaView style={styles.safe}>
        <View style={styles.navBar}>
          <TouchableOpacity onPress={() => setSelectedClaim(null)} style={styles.backBtn}>
            <Text style={styles.backIcon}>←</Text>
          </TouchableOpacity>
          <Text style={styles.navTitle}>理賠詳情 Claim Details</Text>
          <View style={{ width: 44 }} />
        </View>

        <ScrollView style={styles.body}>
          <View style={styles.detailHeader}>
            <Text style={styles.detailId}>{selectedClaim.id}</Text>
            <Text style={styles.detailDesc}>{selectedClaim.description}</Text>
            <View style={styles.detailMeta}>
              <Text style={styles.detailMetaText}>📅 {selectedClaim.visitDate}</Text>
              <Text style={styles.detailAmount}>HKD {selectedClaim.amount.toLocaleString()}</Text>
            </View>
          </View>

          <View style={styles.card}>
            <Text style={styles.cardTitle}>理賠進度 Claim Progress</Text>
            <StatusTimeline steps={selectedClaim.timeline} />
          </View>

          <View style={styles.card}>
            <Text style={styles.cardTitle}>理賠資訊 Claim Information</Text>
            {[
              ['理賠編號 Claim ID',    selectedClaim.id],
              ['理賠類型 Type',        selectedClaim.type],
              ['就診日期 Visit Date',  selectedClaim.visitDate],
              ['申請金額 Amount',      `HKD ${selectedClaim.amount.toLocaleString()}`],
            ].map(([label, value]) => (
              <View key={label} style={styles.infoRow}>
                <Text style={styles.infoLabel}>{label}</Text>
                <Text style={styles.infoValue}>{value}</Text>
              </View>
            ))}
          </View>

          <TouchableOpacity style={styles.helpBtn}>
            <Text style={styles.helpBtnText}>💬 需要幫助? Contact Support</Text>
          </TouchableOpacity>

          <View style={{ height: Spacing.xxl }} />
        </ScrollView>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.navBar}>
        <TouchableOpacity onPress={() => navigation?.goBack()} style={styles.backBtn}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.navTitle}>理賠追蹤 Claim Tracking</Text>
        <View style={{ width: 44 }} />
      </View>

      {/* Search */}
      <View style={styles.searchBar}>
        <Text style={styles.searchIcon}>🔍</Text>
        <TextInput
          style={styles.searchInput}
          placeholder="搜尋理賠編號... Search claim ID..."
          placeholderTextColor={Colors.textMuted}
          value={search}
          onChangeText={setSearch}
        />
      </View>

      {/* Filters */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.filterBar}>
        {FILTERS.map(f => (
          <TouchableOpacity
            key={f.id}
            style={[styles.filterChip, filter === f.id && styles.filterChipActive]}
            onPress={() => setFilter(f.id)}
          >
            <Text style={[styles.filterText, filter === f.id && styles.filterTextActive]}>
              {f.labelZh} {f.labelEn}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <ScrollView style={styles.body} showsVerticalScrollIndicator={false}>
        <View style={styles.section}>
          <Text style={styles.resultCount}>{filtered.length} 條記錄 records</Text>
          {filtered.map(claim => (
            <ClaimCard
              key={claim.id}
              claim={claim}
              onPress={() => setSelectedClaim(claim)}
            />
          ))}
          {filtered.length === 0 && (
            <View style={styles.empty}>
              <Text style={styles.emptyIcon}>📭</Text>
              <Text style={styles.emptyText}>沒有相關記錄 No records found</Text>
            </View>
          )}
        </View>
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
    backgroundColor: Colors.surface,
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  backBtn: { padding: Spacing.sm, width: 44 },
  backIcon: { fontSize: 20, color: Colors.primary },
  navTitle: { ...Typography.h4, color: Colors.textPrimary },

  searchBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    marginHorizontal: Spacing.md,
    marginVertical: Spacing.sm,
    borderRadius: BorderRadius.full,
    borderWidth: 1,
    borderColor: Colors.border,
    paddingHorizontal: Spacing.md,
  },
  searchIcon: { fontSize: 16, marginRight: Spacing.sm },
  searchInput: { flex: 1, ...Typography.body, color: Colors.textPrimary, paddingVertical: 10 },

  filterBar: { paddingHorizontal: Spacing.md, paddingBottom: Spacing.sm },
  filterChip: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.full,
    paddingHorizontal: Spacing.md,
    paddingVertical: 6,
    marginRight: Spacing.sm,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  filterChipActive: { backgroundColor: Colors.primary, borderColor: Colors.primary },
  filterText: { ...Typography.bodySmall, color: Colors.textSecondary },
  filterTextActive: { color: Colors.textInverse, fontWeight: '600' },

  body: { flex: 1 },
  section: { padding: Spacing.md },
  resultCount: { ...Typography.caption, color: Colors.textMuted, marginBottom: Spacing.sm },

  empty: { alignItems: 'center', paddingVertical: Spacing.xxl },
  emptyIcon: { fontSize: 48, marginBottom: Spacing.md },
  emptyText: { ...Typography.body, color: Colors.textMuted },

  detailHeader: {
    backgroundColor: Colors.primary,
    padding: Spacing.lg,
  },
  detailId: { ...Typography.bodySmall, color: Colors.accentLight },
  detailDesc: { ...Typography.h3, color: Colors.textInverse, marginVertical: Spacing.xs },
  detailMeta: { flexDirection: 'row', justifyContent: 'space-between', marginTop: Spacing.sm },
  detailMetaText: { ...Typography.bodySmall, color: 'rgba(255,255,255,0.8)' },
  detailAmount: { ...Typography.h4, color: Colors.accent },

  card: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    margin: Spacing.md,
    marginBottom: 0,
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
  infoLabel: { ...Typography.bodySmall, color: Colors.textSecondary },
  infoValue: { ...Typography.bodySmall, color: Colors.textPrimary, fontWeight: '600' },

  helpBtn: {
    backgroundColor: Colors.accent,
    borderRadius: BorderRadius.full,
    marginHorizontal: Spacing.md,
    marginTop: Spacing.md,
    paddingVertical: 14,
    alignItems: 'center',
  },
  helpBtnText: { ...Typography.h4, color: Colors.textInverse },
});
