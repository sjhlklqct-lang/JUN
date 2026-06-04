import React, { useState } from 'react';
import {
  View, Text, ScrollView, TouchableOpacity,
  TextInput, StyleSheet, SafeAreaView, Alert,
} from 'react-native';
import { Colors, Spacing, BorderRadius, Typography } from '../theme/colors';

const STEPS = [
  { id: 1, labelZh: '理賠類型', labelEn: 'Claim Type' },
  { id: 2, labelZh: '就診資料', labelEn: 'Visit Info' },
  { id: 3, labelZh: '上傳單據', labelEn: 'Documents' },
  { id: 4, labelZh: '確認提交', labelEn: 'Review' },
];

const CLAIM_TYPES = [
  { id: 'outpatient', icon: '🏥', zh: '門診', en: 'Outpatient', desc: 'GP, Specialist visits' },
  { id: 'inpatient',  icon: '🛏',  zh: '住院', en: 'Inpatient',  desc: 'Hospital admission' },
  { id: 'dental',     icon: '🦷', zh: '牙科', en: 'Dental',     desc: 'Dental treatments' },
  { id: 'vision',     icon: '👁',  zh: '視力', en: 'Vision',     desc: 'Glasses, contact lens' },
  { id: 'maternity',  icon: '🤱', zh: '產科', en: 'Maternity',  desc: 'Pregnancy & childbirth' },
  { id: 'wellness',   icon: '💊', zh: '健康檢查', en: 'Wellness', desc: 'Preventive care' },
];

const MOCK_DOCS = [
  { id: 1, name: 'Receipt_DrLee_12Dec.pdf', size: '248 KB', status: 'uploaded' },
  { id: 2, name: 'Medical_Report.pdf',      size: '1.2 MB', status: 'uploaded' },
];

export default function ClaimSubmitScreen({ navigation }) {
  const [step, setStep] = useState(1);
  const [selectedType, setSelectedType] = useState(null);
  const [form, setForm] = useState({
    hospital: '',
    doctor: '',
    visitDate: '',
    diagnosis: '',
    amount: '',
    remarks: '',
  });

  const goNext = () => {
    if (step < 4) setStep(s => s + 1);
    else {
      Alert.alert(
        '提交成功 Submitted!',
        '您的理賠申請已成功提交。\nYour claim has been submitted successfully.\n\nRef: CLM-2024-' + Math.floor(1000 + Math.random() * 9000),
        [{ text: '確定 OK', onPress: () => navigation?.goBack() }]
      );
    }
  };

  const goBack = () => {
    if (step > 1) setStep(s => s - 1);
    else navigation?.goBack();
  };

  return (
    <SafeAreaView style={styles.safe}>
      {/* Nav bar */}
      <View style={styles.navBar}>
        <TouchableOpacity onPress={goBack} style={styles.backBtn}>
          <Text style={styles.backIcon}>←</Text>
        </TouchableOpacity>
        <View style={{ flex: 1 }}>
          <Text style={styles.navTitle}>提交理賠 Submit Claim</Text>
        </View>
      </View>

      {/* Step indicator */}
      <View style={styles.stepBar}>
        {STEPS.map((s, i) => (
          <React.Fragment key={s.id}>
            <View style={styles.stepItem}>
              <View style={[
                styles.stepCircle,
                step >= s.id && styles.stepCircleActive,
                step > s.id && styles.stepCircleDone,
              ]}>
                <Text style={[styles.stepNum, step >= s.id && styles.stepNumActive]}>
                  {step > s.id ? '✓' : s.id}
                </Text>
              </View>
              <Text style={[styles.stepLabel, step >= s.id && styles.stepLabelActive]}>
                {s.labelZh}
              </Text>
            </View>
            {i < STEPS.length - 1 && (
              <View style={[styles.stepLine, step > s.id && styles.stepLineDone]} />
            )}
          </React.Fragment>
        ))}
      </View>

      <ScrollView style={styles.body} showsVerticalScrollIndicator={false}>

        {/* Step 1: Claim Type */}
        {step === 1 && (
          <View style={styles.stepContent}>
            <Text style={styles.stepTitle}>選擇理賠類型 Select Claim Type</Text>
            <View style={styles.typeGrid}>
              {CLAIM_TYPES.map(type => (
                <TouchableOpacity
                  key={type.id}
                  style={[styles.typeCard, selectedType === type.id && styles.typeCardSelected]}
                  onPress={() => setSelectedType(type.id)}
                >
                  <Text style={styles.typeIcon}>{type.icon}</Text>
                  <Text style={[styles.typeZh, selectedType === type.id && styles.typeTextSelected]}>
                    {type.zh}
                  </Text>
                  <Text style={[styles.typeEn, selectedType === type.id && styles.typeEnSelected]}>
                    {type.en}
                  </Text>
                  <Text style={styles.typeDesc}>{type.desc}</Text>
                  {selectedType === type.id && (
                    <View style={styles.typeCheck}>
                      <Text style={styles.typeCheckText}>✓</Text>
                    </View>
                  )}
                </TouchableOpacity>
              ))}
            </View>
          </View>
        )}

        {/* Step 2: Visit Info */}
        {step === 2 && (
          <View style={styles.stepContent}>
            <Text style={styles.stepTitle}>填寫就診資料 Visit Details</Text>

            {[
              { key: 'hospital',  labelZh: '醫院/診所名稱',  labelEn: 'Hospital / Clinic Name',   placeholder: 'e.g. HK Adventist Hospital' },
              { key: 'doctor',    labelZh: '主診醫生',        labelEn: 'Attending Doctor',          placeholder: 'e.g. Dr. Wong Kai Ming' },
              { key: 'visitDate', labelZh: '就診日期',        labelEn: 'Date of Visit',             placeholder: 'DD/MM/YYYY' },
              { key: 'diagnosis', labelZh: '診斷病症',        labelEn: 'Diagnosis / Condition',     placeholder: 'e.g. Acute Gastritis' },
              { key: 'amount',    labelZh: '總費用 (HKD)',    labelEn: 'Total Amount (HKD)',        placeholder: '0.00', keyboardType: 'numeric' },
            ].map(field => (
              <View key={field.key} style={styles.fieldGroup}>
                <Text style={styles.fieldLabel}>{field.labelZh} / {field.labelEn}</Text>
                <TextInput
                  style={styles.input}
                  placeholder={field.placeholder}
                  placeholderTextColor={Colors.textMuted}
                  value={form[field.key]}
                  onChangeText={v => setForm(f => ({ ...f, [field.key]: v }))}
                  keyboardType={field.keyboardType || 'default'}
                />
              </View>
            ))}

            <View style={styles.fieldGroup}>
              <Text style={styles.fieldLabel}>備註 / Remarks (Optional)</Text>
              <TextInput
                style={[styles.input, styles.textArea]}
                placeholder="Add any additional information..."
                placeholderTextColor={Colors.textMuted}
                multiline
                numberOfLines={3}
                value={form.remarks}
                onChangeText={v => setForm(f => ({ ...f, remarks: v }))}
              />
            </View>
          </View>
        )}

        {/* Step 3: Documents */}
        {step === 3 && (
          <View style={styles.stepContent}>
            <Text style={styles.stepTitle}>上傳單據 Upload Documents</Text>

            <View style={styles.docInfo}>
              <Text style={styles.docInfoText}>
                📋 請上傳以下單據 Please upload the following:
              </Text>
              {['收費收據 Receipt', '醫生診斷書 Medical Report', '藥物收據 Prescription Receipt (if any)'].map((item, i) => (
                <Text key={i} style={styles.docListItem}>• {item}</Text>
              ))}
            </View>

            <TouchableOpacity style={styles.uploadBtn}>
              <Text style={styles.uploadIcon}>📎</Text>
              <Text style={styles.uploadBtnZh}>點擊上傳文件</Text>
              <Text style={styles.uploadBtnEn}>Tap to upload documents</Text>
              <Text style={styles.uploadFormats}>PDF, JPG, PNG — Max 10MB each</Text>
            </TouchableOpacity>

            {MOCK_DOCS.map(doc => (
              <View key={doc.id} style={styles.docItem}>
                <Text style={styles.docIcon}>📄</Text>
                <View style={{ flex: 1 }}>
                  <Text style={styles.docName}>{doc.name}</Text>
                  <Text style={styles.docSize}>{doc.size}</Text>
                </View>
                <View style={styles.docStatusBadge}>
                  <Text style={styles.docStatusText}>✓ Uploaded</Text>
                </View>
                <TouchableOpacity style={styles.docDeleteBtn}>
                  <Text style={styles.docDeleteText}>✕</Text>
                </TouchableOpacity>
              </View>
            ))}
          </View>
        )}

        {/* Step 4: Review */}
        {step === 4 && (
          <View style={styles.stepContent}>
            <Text style={styles.stepTitle}>確認提交 Review & Submit</Text>

            <View style={styles.reviewCard}>
              <Text style={styles.reviewSection}>理賠類型 Claim Type</Text>
              <Text style={styles.reviewValue}>
                {CLAIM_TYPES.find(t => t.id === selectedType)?.zh || '–'} / {CLAIM_TYPES.find(t => t.id === selectedType)?.en || '–'}
              </Text>

              <View style={styles.reviewDivider} />

              <Text style={styles.reviewSection}>就診資料 Visit Details</Text>
              {[
                ['醫院/診所 Hospital',   form.hospital  || '–'],
                ['主診醫生 Doctor',      form.doctor    || '–'],
                ['就診日期 Visit Date',  form.visitDate || '–'],
                ['診斷 Diagnosis',       form.diagnosis || '–'],
                ['金額 Amount',          form.amount ? `HKD ${parseFloat(form.amount).toLocaleString()}` : '–'],
              ].map(([label, val]) => (
                <View key={label} style={styles.reviewRow}>
                  <Text style={styles.reviewLabel}>{label}</Text>
                  <Text style={styles.reviewVal}>{val}</Text>
                </View>
              ))}

              <View style={styles.reviewDivider} />

              <Text style={styles.reviewSection}>上傳文件 Documents</Text>
              {MOCK_DOCS.map(doc => (
                <Text key={doc.id} style={styles.reviewDoc}>✓ {doc.name}</Text>
              ))}
            </View>

            <View style={styles.declarationBox}>
              <Text style={styles.declarationText}>
                ⚖️ 聲明 Declaration{'\n'}
                本人聲明以上資料真實無誤。{'\n'}
                I declare that the information provided is true and accurate.
              </Text>
            </View>
          </View>
        )}

        <View style={{ height: 100 }} />
      </ScrollView>

      {/* Bottom CTA */}
      <View style={styles.bottomBar}>
        <TouchableOpacity
          style={[styles.nextBtn, step === 1 && !selectedType && styles.nextBtnDisabled]}
          onPress={goNext}
          disabled={step === 1 && !selectedType}
        >
          <Text style={styles.nextBtnText}>
            {step < 4 ? '下一步 Next →' : '✓ 提交理賠 Submit Claim'}
          </Text>
        </TouchableOpacity>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: Colors.background },
  navBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  backBtn: { padding: Spacing.sm },
  backIcon: { fontSize: 20, color: Colors.primary },
  navTitle: { ...Typography.h4, color: Colors.textPrimary, textAlign: 'center' },

  stepBar: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  stepItem: { alignItems: 'center' },
  stepCircle: {
    width: 28, height: 28, borderRadius: 14,
    borderWidth: 2, borderColor: Colors.border,
    alignItems: 'center', justifyContent: 'center',
    backgroundColor: Colors.surface,
  },
  stepCircleActive: { borderColor: Colors.accent, backgroundColor: Colors.accent },
  stepCircleDone:   { borderColor: Colors.success, backgroundColor: Colors.success },
  stepNum: { ...Typography.label, color: Colors.textMuted },
  stepNumActive: { color: Colors.textInverse },
  stepLabel: { ...Typography.caption, color: Colors.textMuted, marginTop: 3 },
  stepLabelActive: { color: Colors.accent },
  stepLine: { flex: 1, height: 2, backgroundColor: Colors.border, marginBottom: 16 },
  stepLineDone: { backgroundColor: Colors.success },

  body: { flex: 1 },
  stepContent: { padding: Spacing.md },
  stepTitle: { ...Typography.h3, color: Colors.textPrimary, marginBottom: Spacing.md },

  typeGrid: { flexDirection: 'row', flexWrap: 'wrap', marginHorizontal: -Spacing.xs },
  typeCard: {
    width: '47%',
    margin: '1.5%',
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.lg,
    padding: Spacing.md,
    borderWidth: 2,
    borderColor: Colors.border,
    alignItems: 'center',
    position: 'relative',
  },
  typeCardSelected: { borderColor: Colors.accent, backgroundColor: '#EEF9FD' },
  typeIcon: { fontSize: 32, marginBottom: Spacing.xs },
  typeZh: { ...Typography.h4, color: Colors.textPrimary },
  typeEn: { ...Typography.caption, color: Colors.textSecondary, marginBottom: 4 },
  typeEnSelected: { color: Colors.accent },
  typeTextSelected: { color: Colors.primary },
  typeDesc: { ...Typography.caption, color: Colors.textMuted, textAlign: 'center' },
  typeCheck: {
    position: 'absolute', top: 8, right: 8,
    width: 18, height: 18, borderRadius: 9,
    backgroundColor: Colors.accent,
    alignItems: 'center', justifyContent: 'center',
  },
  typeCheckText: { color: Colors.textInverse, fontSize: 10, fontWeight: '700' },

  fieldGroup: { marginBottom: Spacing.md },
  fieldLabel: { ...Typography.label, color: Colors.textSecondary, marginBottom: 6 },
  input: {
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.md,
    borderWidth: 1,
    borderColor: Colors.border,
    paddingHorizontal: Spacing.md,
    paddingVertical: 12,
    ...Typography.body,
    color: Colors.textPrimary,
  },
  textArea: { minHeight: 80, textAlignVertical: 'top' },

  docInfo: {
    backgroundColor: '#EBF5FB',
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    marginBottom: Spacing.md,
  },
  docInfoText: { ...Typography.body, color: Colors.primary, fontWeight: '600', marginBottom: 8 },
  docListItem: { ...Typography.bodySmall, color: Colors.textSecondary, marginBottom: 4 },

  uploadBtn: {
    borderWidth: 2,
    borderColor: Colors.accent,
    borderStyle: 'dashed',
    borderRadius: BorderRadius.lg,
    padding: Spacing.xl,
    alignItems: 'center',
    backgroundColor: '#F0FBFE',
    marginBottom: Spacing.md,
  },
  uploadIcon: { fontSize: 36, marginBottom: Spacing.sm },
  uploadBtnZh: { ...Typography.h4, color: Colors.accent },
  uploadBtnEn: { ...Typography.bodySmall, color: Colors.textSecondary },
  uploadFormats: { ...Typography.caption, color: Colors.textMuted, marginTop: 4 },

  docItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    marginBottom: Spacing.sm,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  docIcon: { fontSize: 20, marginRight: Spacing.sm },
  docName: { ...Typography.bodySmall, color: Colors.textPrimary, fontWeight: '500' },
  docSize: { ...Typography.caption, color: Colors.textMuted },
  docStatusBadge: {
    backgroundColor: '#EAFAF1',
    borderRadius: BorderRadius.full,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 3,
    marginRight: Spacing.sm,
  },
  docStatusText: { ...Typography.caption, color: Colors.success, fontWeight: '600' },
  docDeleteBtn: { padding: 6 },
  docDeleteText: { color: Colors.textMuted, fontSize: 14 },

  reviewCard: {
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
  reviewSection: { ...Typography.label, color: Colors.textMuted, marginBottom: 8 },
  reviewValue:   { ...Typography.h4,  color: Colors.primary, marginBottom: 12 },
  reviewDivider: { height: 1, backgroundColor: Colors.divider, marginVertical: 12 },
  reviewRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  reviewLabel: { ...Typography.bodySmall, color: Colors.textSecondary },
  reviewVal:   { ...Typography.bodySmall, color: Colors.textPrimary, fontWeight: '600' },
  reviewDoc:   { ...Typography.bodySmall, color: Colors.success, marginBottom: 4 },

  declarationBox: {
    backgroundColor: '#FEF9EC',
    borderRadius: BorderRadius.md,
    padding: Spacing.md,
    borderLeftWidth: 3,
    borderLeftColor: Colors.warning,
  },
  declarationText: { ...Typography.bodySmall, color: Colors.textSecondary, lineHeight: 20 },

  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: Colors.surface,
    padding: Spacing.md,
    borderTopWidth: 1,
    borderTopColor: Colors.border,
  },
  nextBtn: {
    backgroundColor: Colors.primary,
    borderRadius: BorderRadius.full,
    paddingVertical: 16,
    alignItems: 'center',
  },
  nextBtnDisabled: { backgroundColor: Colors.border },
  nextBtnText: { ...Typography.h4, color: Colors.textInverse },
});
