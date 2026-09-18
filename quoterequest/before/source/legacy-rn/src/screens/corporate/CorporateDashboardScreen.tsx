// FILE: src/screens/corporate/CorporateDashboardScreen.tsx
import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert,
  ViewStyle,
  TextStyle,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { LinearGradient } from 'expo-linear-gradient';
import { colors, typography, spacing, radii } from '@/tokens/tokens';
import ArrowLeftLine from '@/assets/icons/arrow_left_line.svg';
import WrenchIcon from '@/assets/icons/wrench_fill.svg';

// ─── Props ────────────────────────────────────────────────────────────────────

interface CorporateDashboardProps {
  onBack: () => void;
  onManageTeam: () => void;
  onViewBilling: () => void;
  onNewRequest: () => void;
}

// ─── Data ─────────────────────────────────────────────────────────────────────

const CORP = {
  companyName: 'Zenith Constructions Ltd',
  plan: 'Corporate Pro',
  seats: 5,
  usedSeats: 3,
  requestsThisMonth: 12,
  requestLimit: 50,
  totalSpend: '₦2,340,000',
  savedVsAdhoc: '₦180,000',
  teamMembers: [
    { name: 'Akin Okafor', email: 'akin@zenith.com', role: 'Admin', requests: 5 },
    { name: 'Ngozi Eze', email: 'ngozi@zenith.com', role: 'Member', requests: 4 },
    { name: 'Bola Adeyemi', email: 'bola@zenith.com', role: 'Member', requests: 3 },
  ],
};

const RECENT_REQUESTS = [
  { id: 'r1', service: 'Plumbing', requester: 'Akin Okafor', date: 'Feb 18, 2025', status: 'active' },
  { id: 'r2', service: 'Electrical', requester: 'Ngozi Eze', date: 'Feb 14, 2025', status: 'completed' },
  { id: 'r3', service: 'Catering', requester: 'Bola Adeyemi', date: 'Feb 10, 2025', status: 'completed' },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────

function getInitials(name: string) {
  return name
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();
}

// ─── Component ────────────────────────────────────────────────────────────────

export default function CorporateDashboardScreen({
  onBack,
  onManageTeam,
  onViewBilling,
  onNewRequest,
}: CorporateDashboardProps) {
  const insets = useSafeAreaInsets();
  const seatProgress = CORP.usedSeats / CORP.seats;
  const requestProgress = CORP.requestsThisMonth / CORP.requestLimit;

  return (
    <View style={styles.root}>
      {/* Header */}
      <SafeAreaView edges={['top']} style={styles.headerSafe}>
        <View style={styles.header}>
          <TouchableOpacity style={styles.backBtn} onPress={onBack}>
            <ArrowLeftLine width={20} height={20} color={colors.black} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Corporate Account</Text>
          <TouchableOpacity
            style={styles.settingsBtn}
            onPress={() => Alert.alert('Settings', 'Corporate account settings coming soon.')}
          >
            <WrenchIcon width={20} height={20} color={colors.gray600} />
          </TouchableOpacity>
        </View>
      </SafeAreaView>

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={[styles.scrollContent, { paddingBottom: insets.bottom + 88 }]}
        showsVerticalScrollIndicator={false}
      >
        {/* Company Header Card */}
        <LinearGradient
          colors={[colors.green500, colors.green600]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={styles.companyCard}
        >
          <View style={styles.companyTop}>
            <Text style={styles.companyName}>{CORP.companyName}</Text>
            <View style={styles.planBadge}>
              <Text style={styles.planBadgeText}>{CORP.plan}</Text>
            </View>
          </View>
          <Text style={styles.companyMeta}>
            {CORP.seats} seats · {CORP.usedSeats} active members
          </Text>
        </LinearGradient>

        {/* Stats Row */}
        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Text style={styles.statValue}>{CORP.requestsThisMonth}</Text>
            <Text style={styles.statLabel}>Requests{'\n'}this month</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statCard}>
            <Text style={styles.statValue}>{CORP.totalSpend}</Text>
            <Text style={styles.statLabel}>Total{'\n'}spend</Text>
          </View>
          <View style={styles.statDivider} />
          <View style={styles.statCard}>
            <Text style={[styles.statValue, styles.statValueGreen]}>{CORP.savedVsAdhoc}</Text>
            <Text style={styles.statLabel}>Saved vs{'\n'}ad-hoc</Text>
          </View>
        </View>

        {/* Team Seats Card */}
        <View style={styles.sectionCard}>
          <Text style={styles.sectionCardTitle}>Team Seats</Text>
          <View style={styles.progressTrack}>
            <View style={[styles.progressFill, { width: `${seatProgress * 100}%` } as ViewStyle]} />
          </View>
          <Text style={styles.progressLabel}>
            {CORP.usedSeats} of {CORP.seats} seats occupied
          </Text>
          <TouchableOpacity onPress={onManageTeam}>
            <Text style={styles.linkText}>Manage team →</Text>
          </TouchableOpacity>
        </View>

        {/* Recent Requests */}
        <View style={styles.sectionBlock}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>Recent Requests</Text>
            <TouchableOpacity onPress={() => Alert.alert('Request history', 'Request history coming soon.')}>
              <Text style={styles.linkText}>View all</Text>
            </TouchableOpacity>
          </View>
          <View style={styles.requestList}>
            {RECENT_REQUESTS.map((req) => (
              <View key={req.id} style={styles.requestRow}>
                <View style={styles.serviceChip}>
                  <Text style={styles.serviceChipText}>{req.service}</Text>
                </View>
                <View style={styles.requestMeta}>
                  <Text style={styles.requestRequester}>{req.requester}</Text>
                  <Text style={styles.requestDate}>{req.date}</Text>
                </View>
                <View
                  style={[
                    styles.statusBadge,
                    req.status === 'active' ? styles.statusActive : styles.statusCompleted,
                  ]}
                >
                  <Text
                    style={[
                      styles.statusText,
                      req.status === 'active' ? styles.statusTextActive : styles.statusTextCompleted,
                    ]}
                  >
                    {req.status === 'active' ? 'Active' : 'Done'}
                  </Text>
                </View>
              </View>
            ))}
          </View>
        </View>

        {/* Monthly Billing Summary */}
        <View style={styles.sectionCard}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionCardTitle}>Monthly Billing Summary</Text>
          </View>
          <View style={styles.billingRow}>
            <Text style={styles.billingLabel}>Current month spend</Text>
            <Text style={styles.billingValue}>{CORP.totalSpend}</Text>
          </View>
          <View style={styles.billingDivider} />
          <View style={styles.billingRow}>
            <Text style={styles.billingLabel}>Next invoice</Text>
            <Text style={styles.billingNote}>Mar 1, 2025 — ₦50,000 (plan fee)</Text>
          </View>
          <TouchableOpacity onPress={onViewBilling}>
            <Text style={styles.linkText}>View billing →</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* Fixed Bottom CTA */}
      <View style={[styles.bottomBar, { paddingBottom: insets.bottom + spacing[16] }]}>
        <TouchableOpacity style={styles.newRequestBtn} onPress={onNewRequest}>
          <Text style={styles.newRequestBtnText}>+ New Service Request</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

// ─── Styles ───────────────────────────────────────────────────────────────────

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.gray50,
  } as ViewStyle,

  headerSafe: {
    backgroundColor: colors.white,
  } as ViewStyle,

  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing[16],
    paddingVertical: spacing[12],
    backgroundColor: colors.white,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray100,
  } as ViewStyle,

  backBtn: {
    width: 40,
    height: 40,
    borderRadius: radii.full,
    backgroundColor: colors.gray50,
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  headerTitle: {
    flex: 1,
    textAlign: 'center',
    fontSize: typography.sizes.lg,
    fontWeight: typography.weights.semiBold as TextStyle['fontWeight'],
    color: colors.black,
  } as TextStyle,

  settingsBtn: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  settingsIcon: {
    fontSize: 20,
  } as TextStyle,

  scroll: {
    flex: 1,
  } as ViewStyle,

  scrollContent: {
    padding: spacing[16],
    gap: spacing[16],
  } as ViewStyle,

  companyCard: {
    borderRadius: radii.lg,
    padding: spacing[20],
    gap: spacing[8],
  } as ViewStyle,

  companyTop: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing[10],
  } as ViewStyle,

  companyName: {
    flex: 1,
    fontSize: typography.sizes.xl,
    fontWeight: typography.weights.bold as TextStyle['fontWeight'],
    color: colors.white,
    lineHeight: typography.sizes.xl * typography.lineHeights.loose,
  } as TextStyle,

  planBadge: {
    backgroundColor: colors.white,
    borderRadius: radii.sm,
    paddingVertical: 4,
    paddingHorizontal: spacing[10],
  } as ViewStyle,

  planBadgeText: {
    fontSize: typography.sizes.xs,
    fontWeight: typography.weights.semiBold as TextStyle['fontWeight'],
    color: colors.green600,
  } as TextStyle,

  companyMeta: {
    fontSize: typography.sizes.sm,
    color: 'rgba(255,255,255,0.8)',
  } as TextStyle,

  statsRow: {
    flexDirection: 'row',
    backgroundColor: colors.white,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.gray100,
    overflow: 'hidden',
  } as ViewStyle,

  statCard: {
    flex: 1,
    padding: spacing[14],
    gap: spacing[4],
    alignItems: 'center',
  } as ViewStyle,

  statDivider: {
    width: 1,
    backgroundColor: colors.gray100,
  } as ViewStyle,

  statValue: {
    fontSize: typography.sizes.md,
    fontWeight: typography.weights.bold as TextStyle['fontWeight'],
    color: colors.black,
    textAlign: 'center',
  } as TextStyle,

  statValueGreen: {
    color: colors.green600,
  } as TextStyle,

  statLabel: {
    fontSize: typography.sizes.xs,
    color: colors.gray500,
    textAlign: 'center',
    lineHeight: typography.sizes.xs * typography.lineHeights.loose,
  } as TextStyle,

  sectionCard: {
    backgroundColor: colors.white,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.gray100,
    padding: spacing[16],
    gap: spacing[12],
  } as ViewStyle,

  sectionCardTitle: {
    fontSize: typography.sizes.md,
    fontWeight: typography.weights.semiBold as TextStyle['fontWeight'],
    color: colors.black,
  } as TextStyle,

  progressTrack: {
    height: 8,
    backgroundColor: colors.gray100,
    borderRadius: radii.full,
    overflow: 'hidden',
  } as ViewStyle,

  progressFill: {
    height: '100%',
    backgroundColor: colors.green500,
    borderRadius: radii.full,
  } as ViewStyle,

  progressLabel: {
    fontSize: typography.sizes.xs,
    color: colors.gray500,
  } as TextStyle,

  linkText: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.medium as TextStyle['fontWeight'],
    color: colors.green600,
  } as TextStyle,

  sectionBlock: {
    gap: spacing[12],
  } as ViewStyle,

  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  } as ViewStyle,

  sectionTitle: {
    fontSize: typography.sizes.md,
    fontWeight: typography.weights.semiBold as TextStyle['fontWeight'],
    color: colors.black,
  } as TextStyle,

  requestList: {
    backgroundColor: colors.white,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.gray100,
    overflow: 'hidden',
  } as ViewStyle,

  requestRow: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: spacing[14],
    borderBottomWidth: 1,
    borderBottomColor: colors.gray100,
    gap: spacing[10],
  } as ViewStyle,

  serviceChip: {
    backgroundColor: colors.green50,
    borderRadius: radii.sm,
    paddingVertical: 3,
    paddingHorizontal: spacing[8],
  } as ViewStyle,

  serviceChipText: {
    fontSize: typography.sizes.xs,
    fontWeight: typography.weights.medium as TextStyle['fontWeight'],
    color: colors.green600,
  } as TextStyle,

  requestMeta: {
    flex: 1,
    gap: 2,
  } as ViewStyle,

  requestRequester: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.medium as TextStyle['fontWeight'],
    color: colors.black,
  } as TextStyle,

  requestDate: {
    fontSize: typography.sizes.xs,
    color: colors.gray400,
  } as TextStyle,

  statusBadge: {
    borderRadius: radii.sm,
    paddingVertical: 3,
    paddingHorizontal: spacing[8],
  } as ViewStyle,

  statusActive: {
    backgroundColor: '#dcfce7',
  } as ViewStyle,

  statusCompleted: {
    backgroundColor: colors.gray50,
  } as ViewStyle,

  statusText: {
    fontSize: typography.sizes.xs,
    fontWeight: typography.weights.medium as TextStyle['fontWeight'],
  } as TextStyle,

  statusTextActive: {
    color: '#166534',
  } as TextStyle,

  statusTextCompleted: {
    color: colors.gray500,
  } as TextStyle,

  billingRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  } as ViewStyle,

  billingLabel: {
    fontSize: typography.sizes.sm,
    color: colors.gray500,
  } as TextStyle,

  billingValue: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.semiBold as TextStyle['fontWeight'],
    color: colors.black,
  } as TextStyle,

  billingNote: {
    fontSize: typography.sizes.xs,
    color: colors.gray500,
    textAlign: 'right',
    flex: 1,
    marginLeft: spacing[8],
  } as TextStyle,

  billingDivider: {
    height: 1,
    backgroundColor: colors.gray100,
  } as ViewStyle,

  bottomBar: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: colors.white,
    borderTopWidth: 1,
    borderTopColor: colors.gray100,
    paddingTop: spacing[16],
    paddingHorizontal: spacing[16],
  } as ViewStyle,

  newRequestBtn: {
    height: 52,
    backgroundColor: colors.green500,
    borderRadius: radii.xl,
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  newRequestBtnText: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.semiBold as TextStyle['fontWeight'],
    color: colors.white,
  } as TextStyle,
});
