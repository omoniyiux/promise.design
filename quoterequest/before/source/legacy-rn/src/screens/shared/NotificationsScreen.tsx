// FILE: src/screens/shared/NotificationsScreen.tsx
import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  ViewStyle,
  TextStyle,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ArrowLeftLine from '@/assets/icons/arrow_left_line.svg';
import ClassifyIcon from '@/assets/icons/classify_2_filled.svg';
import BellIcon from '@/assets/icons/notifications.svg';
import CheckCircleIcon from '@/assets/icons/check_circle_fill.svg';
import CelebrationIcon from '@/assets/icons/celebration.svg';
import { colors, typography, spacing, radii } from '@/tokens/tokens';
import { useActiveBusiness } from '@/store/useVendorStore';

interface Props {
  onBack: () => void;
}

type NotifType = 'accepted' | 'rfq' | 'verify' | 'job_done' | 'system';

interface Notification {
  id: string;
  type: NotifType;
  emoji: string;
  title: string;
  body: string;
  time: string;
  read: boolean;
}

const BASE_NOTIFICATIONS: Notification[] = [
  {
    id: 'sys-welcome',
    type: 'system',
    emoji: '👋',
    title: 'Welcome to Quote Request!',
    body: 'Your vendor account is ready. Set up your listing and start receiving matched customer requests.',
    time: 'Just now',
    read: false,
  },
];

export default function NotificationsScreen({ onBack }: Props) {
  const {
    verificationStatus,
    verificationDeadline,
    submittedQuotes,
    markedDoneJobs,
  } = useActiveBusiness();

  const daysRemaining = verificationDeadline
    ? Math.max(0, Math.ceil((new Date(verificationDeadline).getTime() - Date.now()) / 86400000))
    : 14;

  // Build dynamic notifications from store state
  const dynamicNotifs = useMemo((): Notification[] => {
    const notifs: Notification[] = [];

    // Accepted quotes
    const acceptedQuotes = submittedQuotes.filter(q => q.status === 'accepted');
    acceptedQuotes.forEach((q, i) => {
      notifs.push({
        id: `accepted-${q.rfqId}`,
        type: 'accepted',
        emoji: '🎉',
        title: 'Quote accepted!',
        body: `${q.customer} accepted your ₦${q.myQuote} quote for ${q.rfqService}. Reach out to confirm job details.`,
        time: '1h ago',
        read: false,
      });
    });

    // Jobs marked done
    const doneJobIds = Object.keys(markedDoneJobs);
    const doneQuotes = submittedQuotes.filter(q => doneJobIds.includes(q.rfqId));
    doneQuotes.forEach(q => {
      notifs.push({
        id: `done-${q.rfqId}`,
        type: 'job_done',
        emoji: '✅',
        title: 'Job marked complete',
        body: `You marked your ${q.rfqService} job for ${q.customer} as done. Waiting for customer confirmation.`,
        time: '30m ago',
        read: true,
      });
    });

    // Pending quotes (new RFQ response from customer)
    const pendingQuotes = submittedQuotes.filter(q => q.status === 'pending');
    if (pendingQuotes.length > 0) {
      notifs.push({
        id: 'pending-summary',
        type: 'rfq',
        emoji: '⏳',
        title: `${pendingQuotes.length} quote${pendingQuotes.length > 1 ? 's' : ''} awaiting response`,
        body: 'Customers are reviewing your quotes. You\'ll be notified when they respond.',
        time: '2h ago',
        read: true,
      });
    }

    // Verification reminder
    if (verificationStatus === 'unverified' && daysRemaining <= 14) {
      notifs.push({
        id: 'verify-reminder',
        type: 'verify',
        emoji: '📋',
        title: daysRemaining <= 3 ? 'Urgent: Verify now!' : 'Verify your business',
        body: daysRemaining <= 0
          ? 'Your verification deadline has passed. Upload your CAC or enter your RC number to restore access.'
          : `${daysRemaining} day${daysRemaining === 1 ? '' : 's'} left to upload your CAC certificate or enter your RC number.`,
        time: `${daysRemaining}d remaining`,
        read: daysRemaining > 7,
      });
    }

    if (verificationStatus === 'pending') {
      notifs.push({
        id: 'verify-pending',
        type: 'verify',
        emoji: '🔍',
        title: 'Verification under review',
        body: 'Your documents have been submitted. We\'ll notify you within 24–48 hours once reviewed.',
        time: 'Today',
        read: false,
      });
    }

    if (verificationStatus === 'verified') {
      notifs.push({
        id: 'verify-done',
        type: 'verify',
        emoji: '✅',
        title: 'Business verified!',
        body: 'Your business has been verified. You now have a trust badge visible to all customers.',
        time: 'Today',
        read: true,
      });
    }

    // New RFQ seed notification
    notifs.push({
      id: 'rfq-new-1',
      type: 'rfq',
      emoji: '📩',
      title: 'New matched request',
      body: 'A customer in Lagos is looking for Catering services — ₦150,000 budget. Check your RFQs tab.',
      time: '3h ago',
      read: false,
    });

    return notifs;
  }, [verificationStatus, verificationDeadline, submittedQuotes, markedDoneJobs]);

  const allNotifications = useMemo(
    () => [...dynamicNotifs, ...BASE_NOTIFICATIONS],
    [dynamicNotifs]
  );

  const [readIds, setReadIds] = useState<Set<string>>(
    new Set(allNotifications.filter(n => n.read).map(n => n.id))
  );

  const notifications = allNotifications.map(n => ({ ...n, read: readIds.has(n.id) }));
  const unreadCount = notifications.filter(n => !n.read).length;

  const markRead = (id: string) => setReadIds(prev => new Set([...prev, id]));
  const markAllRead = () => setReadIds(new Set(notifications.map(n => n.id)));

  type IconComp = React.ComponentType<{ width: number; height: number; color?: string }>;

  const TYPE_ICON: Record<NotifType, { Icon: IconComp; bg: string; color: string }> = {
    accepted:  { Icon: CelebrationIcon as IconComp, bg: '#d1fae5', color: colors.green600 },
    rfq:       { Icon: ClassifyIcon as IconComp,    bg: '#dbeafe', color: '#1d4ed8' },
    verify:    { Icon: CheckCircleIcon as IconComp, bg: '#fef3c7', color: '#92400e' },
    job_done:  { Icon: CheckCircleIcon as IconComp, bg: colors.green50, color: colors.green500 },
    system:    { Icon: BellIcon as IconComp,        bg: colors.gray100, color: colors.gray500 },
  };

  const renderItem = ({ item }: { item: Notification & { read: boolean } }) => {
    const { Icon, bg, color } = TYPE_ICON[item.type];
    const isUnread = !item.read;
    return (
      <TouchableOpacity
        style={[styles.notifRow, isUnread && styles.notifRowUnread]}
        onPress={() => markRead(item.id)}
        activeOpacity={0.75}
      >
        <View style={[styles.iconCircle, { backgroundColor: bg }]}>
          <Icon width={20} height={20} color={color} />
        </View>
        <View style={styles.notifContent}>
          <View style={styles.notifHeader}>
            <Text style={[styles.notifTitle, isUnread && styles.notifTitleUnread]} numberOfLines={1}>
              {item.title}
            </Text>
            <Text style={styles.notifTime}>{item.time}</Text>
          </View>
          <Text style={styles.notifBody} numberOfLines={2}>{item.body}</Text>
        </View>
        {isUnread && <View style={styles.unreadDot} />}
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.screen}>
      <SafeAreaView edges={['top']} style={styles.safeTop} />

      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={onBack} activeOpacity={0.7}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
          <ArrowLeftLine width={20} height={20} color={colors.black} />
        </TouchableOpacity>
        <View style={styles.headerCenter}>
          <Text style={styles.headerTitle}>Notifications</Text>
          {unreadCount > 0 && (
            <View style={styles.countBadge}>
              <Text style={styles.countBadgeText}>{unreadCount}</Text>
            </View>
          )}
        </View>
        <TouchableOpacity onPress={markAllRead} activeOpacity={0.7}>
          <Text style={styles.markAllText}>Mark all read</Text>
        </TouchableOpacity>
      </View>

      <FlatList
        data={notifications}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        ListEmptyComponent={
          <View style={styles.emptyState}>
            <BellIcon width={48} height={48} color={colors.gray200} />
            <Text style={styles.emptyTitle}>No notifications yet</Text>
            <Text style={styles.emptySubtitle}>Activity updates will appear here as you use the platform.</Text>
          </View>
        }
        contentContainerStyle={notifications.length === 0 ? styles.emptyContainer : styles.listContent}
        showsVerticalScrollIndicator={false}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.white } as ViewStyle,
  safeTop: { backgroundColor: colors.white } as ViewStyle,

  header: {
    height: 52,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: spacing[16],
    borderBottomWidth: 1,
    borderBottomColor: colors.gray100,
    backgroundColor: colors.white,
  } as ViewStyle,

  backBtn: {
    width: 40,
    height: 40,
    alignItems: 'flex-start',
    justifyContent: 'center',
  } as ViewStyle,

  headerCenter: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[8],
  } as ViewStyle,

  headerTitle: {
    fontSize: typography.sizes.lg,
    fontWeight: typography.weights.semiBold as TextStyle['fontWeight'],
    color: colors.black,
  } as TextStyle,

  countBadge: {
    backgroundColor: colors.green500,
    borderRadius: 10,
    minWidth: 20,
    height: 20,
    paddingHorizontal: spacing[5] ?? 4,
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  countBadgeText: {
    fontSize: 11,
    fontWeight: typography.weights.bold as TextStyle['fontWeight'],
    color: colors.white,
  } as TextStyle,

  markAllText: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.medium as TextStyle['fontWeight'],
    color: colors.green600,
  } as TextStyle,

  listContent: { paddingVertical: spacing[8] } as ViewStyle,

  notifRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing[12],
    paddingHorizontal: spacing[16],
    paddingVertical: spacing[14],
    backgroundColor: colors.white,
  } as ViewStyle,

  notifRowUnread: { backgroundColor: '#f0fdf4' } as ViewStyle,

  iconCircle: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  } as ViewStyle,

  notifContent: { flex: 1, gap: spacing[4] } as ViewStyle,

  notifHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: spacing[8],
  } as ViewStyle,

  notifTitle: {
    flex: 1,
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.medium as TextStyle['fontWeight'],
    color: colors.black,
  } as TextStyle,

  notifTitleUnread: {
    fontWeight: typography.weights.bold as TextStyle['fontWeight'],
  } as TextStyle,

  notifTime: {
    fontSize: typography.sizes.xs,
    color: colors.gray400,
    flexShrink: 0,
  } as TextStyle,

  notifBody: {
    fontSize: typography.sizes.sm,
    color: colors.gray500,
    lineHeight: typography.sizes.sm * 1.5,
  } as TextStyle,

  unreadDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.green500,
    marginTop: 6,
    flexShrink: 0,
  } as ViewStyle,

  separator: {
    height: 1,
    backgroundColor: colors.gray50,
    marginHorizontal: spacing[16],
  } as ViewStyle,

  emptyContainer: {
    flexGrow: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing[32],
  } as ViewStyle,

  emptyState: {
    alignItems: 'center',
    gap: spacing[12],
  } as ViewStyle,

  emptyTitle: {
    fontSize: typography.sizes.xl,
    fontWeight: typography.weights.semiBold as TextStyle['fontWeight'],
    color: colors.black,
    textAlign: 'center' as TextStyle['textAlign'],
  } as TextStyle,

  emptySubtitle: {
    fontSize: typography.sizes.sm,
    color: colors.gray500,
    textAlign: 'center' as TextStyle['textAlign'],
    lineHeight: typography.sizes.sm * 1.5,
  } as TextStyle,
});
