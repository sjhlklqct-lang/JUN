import React, { useState } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity,
  StyleSheet, SafeAreaView, TextInput,
} from 'react-native';
import { Colors, Spacing, BorderRadius, Typography } from '../theme/colors';

const CATEGORIES = [
  { id: 'all',           icon: '🏥', zh: '全部',     en: 'All' },
  { id: 'hospital',      icon: '🏨', zh: '醫院',     en: 'Hospital' },
  { id: 'gp',            icon: '👨‍⚕️', zh: '普通科',   en: 'GP Clinic' },
  { id: 'specialist',    icon: '🔬', zh: '專科',     en: 'Specialist' },
  { id: 'dental',        icon: '🦷', zh: '牙科',     en: 'Dental' },
  { id: 'physio',        icon: '🤸', zh: '物理治療', en: 'Physio' },
];

const DISTRICTS = ['All Districts', 'Central & Western', 'Wan Chai', 'Eastern', 'Southern',
  'Yau Tsim Mong', 'Sham Shui Po', 'Kowloon City', 'Wong Tai Sin', 'Kwun Tong',
  'Kwai Tsing', 'Tsuen Wan', 'Tuen Mun', 'Sha Tin', 'Tai Po'];

const PROVIDERS = [
  {
    id: 1,
    name: 'Hong Kong Adventist Hospital',
    nameZh: '港安醫院',
    type: 'hospital',
    district: 'Wan Chai',
    address: '40 Stubbs Road, Wan Chai, Hong Kong',
    phone: '+852 3651 8888',
    rating: 4.8,
    reviews: 1203,
    cashless: true,
    open: true,
    hours: 'Mon–Sun 24hrs',
    specialties: ['Emergency', 'Cardiology', 'Oncology', 'Surgery'],
    distance: '1.2 km',
  },
  {
    id: 2,
    name: 'CUHK Medical Centre',
    nameZh: '香港中文大學醫療中心',
    type: 'hospital',
    district: 'Sha Tin',
    address: 'Ngan Shing Street, Sha Tin, NT',
    phone: '+852 3505 3000',
    rating: 4.7,
    reviews: 876,
    cashless: true,
    open: true,
    hours: 'Mon–Sun 24hrs',
    specialties: ['Internal Medicine', 'Paediatrics', 'Orthopaedics'],
    distance: '8.4 km',
  },
  {
    id: 3,
    name: 'Dr. Lee Family Clinic',
    nameZh: '李醫生家庭診所',
    type: 'gp',
    district: 'Central & Western',
    address: '15F, Worldwide House, Central',
    phone: '+852 2525 6688',
    rating: 4.6,
    reviews: 342,
    cashless: false,
    open: true,
    hours: 'Mon–Fri 9am–6pm, Sat 9am–1pm',
    specialties: ['General Practice', 'Vaccination'],
    distance: '0.8 km',
  },
  {
    id: 4,
    name: 'HK Heart Centre',
    nameZh: '香港心臟中心',
    type: 'specialist',
    district: 'Kowloon City',
    address: '8/F, 1 Lee Shan Street, Kowloon',
    phone: '+852 2380 0100',
    rating: 4.9,
    reviews: 521,
    cashless: true,
    open: false,
    hours: 'Mon–Fri 9am–5pm',
    specialties: ['Cardiology', 'Electrophysiology', 'Echocardiography'],
    distance: '3.5 km',
  },
  {
    id: 5,
    name: 'Smile Dental Group',
    nameZh: '笑容牙科集團',
    type: 'dental',
    district: 'Yau Tsim Mong',
    address: '3/F, 88 Nathan Road, Tsim Sha Tsui',
    phone: '+852 2723 1234',
    rating: 4.5,
    reviews: 667,
    cashless: true,
    open: true,
    hours: 'Mon–Sun 10am–9pm',
    specialties: ['Orthodontics', 'Implants', 'Whitening'],
    distance: '2.1 km',
  },
  {
    id: 6,
    name: 'PhysioHK Rehabilitation',
    nameZh: '香港物理治療康復中心',
    type: 'physio',
    district: 'Eastern',
    address: '2/F, TaiKoo Place, Quarry Bay',
    phone: '+852 2567 8899',
    rating: 4.7,
    reviews: 289,
    cashless: false,
    open: true,
    hours: 'Mon–Sat 8am–7pm',
    specialties: ['Sports Injury', 'Post-op Rehab', 'Manual Therapy'],
    distance: '4.7 km',
  },
];

function ProviderCard({ provider, onPress }) {
  return (
    <TouchableOpacity style={styles.providerCard} onPress={onPress} activeOpacity={0.85}>
      <View style={styles.providerHeader}>
        <View style={styles.providerAvatarBox}>
          <Text style={styles.providerAvatarIcon}>
            {CATEGORIES.find(c => c.id === provider.type)?.icon || '🏥'}
          </Text>
        </View>
        <View style={{ flex: 1 }}>
          <Text style={styles.providerName}>{provider.name}</Text>
          <Text style={styles.providerNameZh}>{provider.nameZh}</Text>
          <View style={styles.providerMeta}>
            <Text style={styles.providerDistrict}>📍 {provider.district}</Text>
            <Text style={styles.providerDist}>{provider.distance}</Text>
          </View>
        </View>
        {provider.cashless && (
          <View style={styles.cashlessBadge}>
            <Text style={styles.cashlessText}>免現金\nCashless</Text>
          </View>
        )}
      </View>

      <View style={styles.ratingRow}>
        <Text style={styles.stars}>{'★'.repeat(Math.floor(provider.rating))}{'☆'.repeat(5 - Math.floor(provider.rating))}</Text>
        <Text style={styles.ratingNum}>{provider.rating}</Text>
        <Text style={styles.reviewCount}>({provider.reviews} reviews)</Text>
        <View style={[styles.openBadge, !provider.open && styles.closedBadge]}>
          <Text style={[styles.openText, !provider.open && styles.closedText]}>
            {provider.open ? '● 營業中 Open' : '● 休息 Closed'}
          </Text>
        </View>
      </View>

      <Text style={styles.providerHours}>🕒 {provider.hours}</Text>

      <View style={styles.tagRow}>
        {provider.specialties.slice(0, 3).map(s => (
          <View key={s} style={styles.tag}>
            <Text style={styles.tagText}>{s}</Text>
          </View>
        ))}
      </View>

      <View style={styles.providerActions}>
        <TouchableOpacity style={styles.actionBtn}>
          <Text style={styles.actionBtnText}>📞 致電 Call</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.actionBtn, styles.actionBtnPrimary]}>
          <Text style={[styles.actionBtnText, { color: Colors.textInverse }]}>📅 預約 Book</Text>
        </TouchableOpacity>
      </View>
    </TouchableOpacity>
  );
}

export default function MedicalNetworkScreen({ navigation }) {
  const [category, setCategory] = useState('all');
  const [district, setDistrict] = useState('All Districts');
  const [search, setSearch] = useState('');
  const [showDistricts, setShowDistricts] = useState(false);

  const filtered = PROVIDERS.filter(p => {
    const matchCat = category === 'all' || p.type === category;
    const matchDist = district === 'All Districts' || p.district === district;
    const matchSearch = !search || p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.nameZh.includes(search) || p.district.toLowerCase().includes(search.toLowerCase());
    return matchCat && matchDist && matchSearch;
  });

  return (
    <SafeAreaView style={styles.safe}>
      <View style={styles.navBar}>
        <TouchableOpacity onPress={() => navigation?.goBack()} style={styles.backBtn}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <Text style={styles.navTitle}>醫療網絡 Medical Network</Text>
        <View style={{ width: 44 }} />
      </View>

      {/* Search */}
      <View style={styles.searchSection}>
        <View style={styles.searchBar}>
          <Text style={styles.searchIcon}>🔍</Text>
          <TextInput
            style={styles.searchInput}
            placeholder="搜尋醫院、診所... Search providers..."
            placeholderTextColor={Colors.textMuted}
            value={search}
            onChangeText={setSearch}
          />
        </View>
        <TouchableOpacity
          style={styles.districtBtn}
          onPress={() => setShowDistricts(!showDistricts)}
        >
          <Text style={styles.districtBtnText} numberOfLines={1}>
            📍 {district === 'All Districts' ? '地區 District' : district}
          </Text>
          <Text style={styles.districtChevron}>{showDistricts ? '▲' : '▼'}</Text>
        </TouchableOpacity>
      </View>

      {showDistricts && (
        <ScrollView style={styles.districtDropdown} showsVerticalScrollIndicator={false}>
          {DISTRICTS.map(d => (
            <TouchableOpacity
              key={d}
              style={[styles.districtItem, district === d && styles.districtItemActive]}
              onPress={() => { setDistrict(d); setShowDistricts(false); }}
            >
              <Text style={[styles.districtItemText, district === d && styles.districtItemTextActive]}>
                {d}
              </Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      )}

      {/* Category Tabs */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.categoryBar}>
        {CATEGORIES.map(cat => (
          <TouchableOpacity
            key={cat.id}
            style={[styles.catChip, category === cat.id && styles.catChipActive]}
            onPress={() => setCategory(cat.id)}
          >
            <Text style={styles.catIcon}>{cat.icon}</Text>
            <Text style={[styles.catText, category === cat.id && styles.catTextActive]}>
              {cat.zh}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      <ScrollView showsVerticalScrollIndicator={false}>
        <View style={styles.section}>
          <Text style={styles.resultCount}>{filtered.length} 間服務提供者 providers found</Text>
          {filtered.map(provider => (
            <ProviderCard key={provider.id} provider={provider} onPress={() => {}} />
          ))}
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

  searchSection: {
    flexDirection: 'row',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    backgroundColor: Colors.surface,
    gap: Spacing.sm,
  },
  searchBar: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.background,
    borderRadius: BorderRadius.full,
    borderWidth: 1,
    borderColor: Colors.border,
    paddingHorizontal: Spacing.md,
  },
  searchIcon: { fontSize: 14, marginRight: 6 },
  searchInput: { flex: 1, ...Typography.bodySmall, color: Colors.textPrimary, paddingVertical: 8 },
  districtBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.background,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    borderColor: Colors.border,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 8,
    maxWidth: 120,
  },
  districtBtnText: { ...Typography.caption, color: Colors.textPrimary, flex: 1 },
  districtChevron: { fontSize: 10, color: Colors.textSecondary, marginLeft: 4 },

  districtDropdown: {
    maxHeight: 200,
    backgroundColor: Colors.surface,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  districtItem: { paddingHorizontal: Spacing.lg, paddingVertical: Spacing.sm },
  districtItemActive: { backgroundColor: Colors.surfaceAlt },
  districtItemText: { ...Typography.body, color: Colors.textSecondary },
  districtItemTextActive: { color: Colors.primary, fontWeight: '600' },

  categoryBar: {
    backgroundColor: Colors.surface,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  catChip: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.background,
    borderRadius: BorderRadius.full,
    paddingHorizontal: Spacing.md,
    paddingVertical: 6,
    marginRight: Spacing.sm,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  catChipActive: { backgroundColor: Colors.primary, borderColor: Colors.primary },
  catIcon: { fontSize: 14, marginRight: 5 },
  catText: { ...Typography.bodySmall, color: Colors.textSecondary },
  catTextActive: { color: Colors.textInverse, fontWeight: '600' },

  section: { padding: Spacing.md },
  resultCount: { ...Typography.caption, color: Colors.textMuted, marginBottom: Spacing.sm },

  providerCard: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    marginBottom: Spacing.md,
    shadowColor: Colors.primary,
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.07,
    shadowRadius: 8,
    elevation: 3,
  },
  providerHeader: { flexDirection: 'row', marginBottom: Spacing.sm },
  providerAvatarBox: {
    width: 48, height: 48, borderRadius: 12,
    backgroundColor: Colors.surfaceAlt,
    alignItems: 'center', justifyContent: 'center',
    marginRight: Spacing.md,
  },
  providerAvatarIcon: { fontSize: 26 },
  providerName: { ...Typography.h4, color: Colors.textPrimary },
  providerNameZh: { ...Typography.caption, color: Colors.textSecondary },
  providerMeta: { flexDirection: 'row', alignItems: 'center', marginTop: 2 },
  providerDistrict: { ...Typography.caption, color: Colors.textMuted },
  providerDist: { ...Typography.caption, color: Colors.accent, marginLeft: Spacing.sm, fontWeight: '600' },
  cashlessBadge: {
    backgroundColor: '#EAFAF1',
    borderRadius: BorderRadius.sm,
    padding: Spacing.xs,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: Colors.success,
  },
  cashlessText: { ...Typography.caption, color: Colors.success, fontWeight: '700', textAlign: 'center' },

  ratingRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 4 },
  stars: { color: '#F39C12', fontSize: 12 },
  ratingNum: { ...Typography.bodySmall, color: Colors.textPrimary, fontWeight: '700', marginLeft: 4 },
  reviewCount: { ...Typography.caption, color: Colors.textMuted, marginLeft: 4, flex: 1 },
  openBadge: {
    backgroundColor: '#EAFAF1',
    borderRadius: BorderRadius.full,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 2,
  },
  closedBadge: { backgroundColor: '#FDEDEC' },
  openText: { ...Typography.caption, color: Colors.success, fontWeight: '600' },
  closedText: { color: Colors.danger },

  providerHours: { ...Typography.caption, color: Colors.textSecondary, marginBottom: Spacing.sm },

  tagRow: { flexDirection: 'row', flexWrap: 'wrap', marginBottom: Spacing.sm },
  tag: {
    backgroundColor: Colors.surfaceAlt,
    borderRadius: BorderRadius.sm,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 3,
    marginRight: 6,
    marginBottom: 4,
  },
  tagText: { ...Typography.caption, color: Colors.textSecondary },

  providerActions: {
    flexDirection: 'row',
    gap: Spacing.sm,
    marginTop: Spacing.xs,
  },
  actionBtn: {
    flex: 1,
    borderRadius: BorderRadius.md,
    paddingVertical: 10,
    alignItems: 'center',
    borderWidth: 1.5,
    borderColor: Colors.border,
    backgroundColor: Colors.surface,
  },
  actionBtnPrimary: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  actionBtnText: { ...Typography.bodySmall, color: Colors.textPrimary, fontWeight: '600' },
});
