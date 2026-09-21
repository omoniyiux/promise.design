// FILE: src/screens/shared/ChatListScreen.tsx
import React, { useState, useMemo } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  TextInput,
  Alert,
  ViewStyle,
  TextStyle,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { colors, typography, spacing, radii } from '@/tokens/tokens';
import ChatIcon from '@/assets/icons/chat_3_ai_filled.svg';
import PencilIcon from '@/assets/icons/pencil_edit.svg';
import SearchIcon from '@/assets/icons/search.svg';

interface Props {
  onBack: () => void;
  onOpenChat: (conversationId: string, otherPersonName: string, serviceName: string) => void;
}

interface Conversation {
  id: string;
  otherName: string;
  service: string;
  lastMessage: string;
  lastMessageTime: string;
  unread: number;
  otherInitials: string;
  isVendor: boolean;
}

const MOCK_CONVERSATIONS: Conversation[] = [
  {
    id: 'c1',
    otherName: "Chukwuemeka's Catering",
    service: 'Catering',
    lastMessage: 'Thank you! We will arrive by 11AM.',
    lastMessageTime: '2m ago',
    unread: 2,
    otherInitials: 'CC',
    isVendor: true,
  },
  {
    id: 'c2',
    otherName: 'Adaeze O.',
    service: 'Catering Request',
    lastMessage: 'What time does your team arrive?',
    lastMessageTime: '1h ago',
    unread: 0,
    otherInitials: 'AO',
    isVendor: false,
  },
  {
    id: 'c3',
    otherName: 'LagosPlumb Pro',
    service: 'Plumbing',
    lastMessage: 'I can come tomorrow at 9AM.',
    lastMessageTime: 'Yesterday',
    unread: 1,
    otherInitials: 'LP',
    isVendor: true,
  },
  {
    id: 'c4',
    otherName: 'Fatima A.',
    service: 'Solar Energy Request',
    lastMessage: 'Is the system hybrid or off-grid?',
    lastMessageTime: '2d ago',
    unread: 0,
    otherInitials: 'FA',
    isVendor: false,
  },
];

export default function ChatListScreen({ onBack, onOpenChat }: Props) {
  const [searchText, setSearchText] = useState('');

  const filtered = useMemo(() => {
    const q = searchText.toLowerCase().trim();
    if (!q) return MOCK_CONVERSATIONS;
    return MOCK_CONVERSATIONS.filter(
      (c) =>
        c.otherName.toLowerCase().includes(q) ||
        c.service.toLowerCase().includes(q),
    );
  }, [searchText]);

  const renderItem = ({ item, index }: { item: Conversation; index: number }) => (
    <>
      <TouchableOpacity
        style={styles.row}
        onPress={() => onOpenChat(item.id, item.otherName, item.service)}
        activeOpacity={0.75}
      >
        {/* Avatar */}
        <View
          style={[
            styles.avatar,
            { backgroundColor: item.isVendor ? colors.green500 : colors.orange500 } as ViewStyle,
          ]}
        >
          <Text style={styles.avatarText}>{item.otherInitials}</Text>
        </View>

        {/* Center content */}
        <View style={styles.rowCenter}>
          <View style={styles.rowTopLine}>
            <Text style={styles.otherName} numberOfLines={1}>
              {item.otherName}
            </Text>
            <View style={styles.serviceChip}>
              <Text style={styles.serviceChipText}>{item.service}</Text>
            </View>
          </View>
          <Text style={styles.lastMessage} numberOfLines={1}>
            {item.lastMessage}
          </Text>
        </View>

        {/* Right: time + badge */}
        <View style={styles.rowRight}>
          <Text style={styles.timeText}>{item.lastMessageTime}</Text>
          {item.unread > 0 && (
            <View style={styles.unreadBadge}>
              <Text style={styles.unreadCount}>{item.unread}</Text>
            </View>
          )}
        </View>
      </TouchableOpacity>
      {index < filtered.length - 1 && <View style={styles.divider} />}
    </>
  );

  const ListEmpty = () => (
    <View style={styles.emptyState}>
      <ChatIcon width={48} height={48} color={colors.gray300} />
      <Text style={styles.emptyText}>
        {'No messages yet.\nMessages appear here when you chat with vendors or customers.'}
      </Text>
    </View>
  );

  return (
    <View style={styles.screen}>
      <SafeAreaView edges={['top']} style={styles.safeTop} />

      {/* Header */}
      <View style={styles.header}>
        <TouchableOpacity
          style={styles.backBtn}
          onPress={onBack}
          activeOpacity={0.7}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
        >
          <Text style={styles.backArrow}>{'←'}</Text>
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Messages</Text>
        <TouchableOpacity
          style={styles.composeBtn}
          onPress={() =>
            Alert.alert(
              'New Message',
              'Start a conversation by responding to an RFQ or accepting a quote',
            )
          }
          activeOpacity={0.7}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
        >
          <PencilIcon width={20} height={20} color={colors.gray600} />
        </TouchableOpacity>
      </View>

      {/* Search bar */}
      <View style={styles.searchWrapper}>
        <View style={styles.searchBar}>
          <SearchIcon width={16} height={16} color={colors.gray400} />
          <TextInput
            style={styles.searchInput}
            placeholder="Search messages..."
            placeholderTextColor={colors.gray400}
            value={searchText}
            onChangeText={setSearchText}
            returnKeyType="search"
          />
          {searchText.length > 0 && (
            <TouchableOpacity onPress={() => setSearchText('')} activeOpacity={0.7}>
              <Text style={styles.clearIcon}>✕</Text>
            </TouchableOpacity>
          )}
        </View>
      </View>

      {/* Conversation list */}
      <FlatList
        data={filtered}
        keyExtractor={(item) => item.id}
        renderItem={renderItem}
        ListEmptyComponent={ListEmpty}
        contentContainerStyle={filtered.length === 0 ? styles.emptyContainer : undefined}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.white,
  } as ViewStyle,

  safeTop: {
    backgroundColor: colors.white,
  } as ViewStyle,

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

  backArrow: {
    fontSize: typography.sizes.xl,
    color: colors.black,
  } as TextStyle,

  headerTitle: {
    fontSize: typography.sizes.lg,
    fontWeight: typography.weights.semiBold as TextStyle['fontWeight'],
    color: colors.black,
  } as TextStyle,

  composeBtn: {
    width: 40,
    height: 40,
    alignItems: 'flex-end',
    justifyContent: 'center',
  } as ViewStyle,

  composeIcon: {
    fontSize: 18,
  } as TextStyle,

  searchWrapper: {
    paddingHorizontal: spacing[16],
    paddingVertical: spacing[10],
    backgroundColor: colors.white,
  } as ViewStyle,

  searchBar: {
    height: 40,
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: colors.gray50,
    borderRadius: radii.xl,
    paddingHorizontal: spacing[12],
    gap: spacing[8],
  } as ViewStyle,

  searchIcon: {
    fontSize: 14,
  } as TextStyle,

  searchInput: {
    flex: 1,
    fontSize: typography.sizes.sm,
    color: colors.black,
    paddingVertical: 0,
  } as TextStyle,

  clearIcon: {
    fontSize: typography.sizes.sm,
    color: colors.gray400,
    paddingHorizontal: spacing[4],
  } as TextStyle,

  row: {
    height: 72,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing[16],
    backgroundColor: colors.white,
    gap: spacing[12],
  } as ViewStyle,

  avatar: {
    width: 48,
    height: 48,
    borderRadius: 24,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  } as ViewStyle,

  avatarText: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.bold as TextStyle['fontWeight'],
    color: colors.white,
  } as TextStyle,

  rowCenter: {
    flex: 1,
    justifyContent: 'center',
    gap: spacing[4],
  } as ViewStyle,

  rowTopLine: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[6],
    flexWrap: 'nowrap',
  } as ViewStyle,

  otherName: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.semiBold as TextStyle['fontWeight'],
    color: colors.black,
    flexShrink: 1,
  } as TextStyle,

  serviceChip: {
    backgroundColor: colors.gray50,
    borderRadius: radii.sm,
    paddingHorizontal: spacing[6],
    paddingVertical: 2,
    flexShrink: 0,
  } as ViewStyle,

  serviceChipText: {
    fontSize: typography.sizes.xs,
    color: colors.gray500,
    fontWeight: typography.weights.medium as TextStyle['fontWeight'],
  } as TextStyle,

  lastMessage: {
    fontSize: typography.sizes.sm,
    color: colors.gray500,
  } as TextStyle,

  rowRight: {
    alignItems: 'flex-end',
    justifyContent: 'center',
    gap: spacing[6],
    flexShrink: 0,
  } as ViewStyle,

  timeText: {
    fontSize: typography.sizes.xs,
    color: colors.gray400,
  } as TextStyle,

  unreadBadge: {
    minWidth: 20,
    height: 20,
    borderRadius: 10,
    backgroundColor: colors.green500,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: spacing[4],
  } as ViewStyle,

  unreadCount: {
    fontSize: typography.sizes.xs,
    fontWeight: typography.weights.bold as TextStyle['fontWeight'],
    color: colors.white,
  } as TextStyle,

  divider: {
    height: 1,
    backgroundColor: colors.gray100,
    marginLeft: 76,
    marginRight: spacing[16],
  } as ViewStyle,

  emptyContainer: {
    flexGrow: 1,
    alignItems: 'center' as ViewStyle['alignItems'],
    justifyContent: 'center' as ViewStyle['justifyContent'],
    paddingHorizontal: spacing[32],
  } as ViewStyle,

  emptyState: {
    alignItems: 'center' as ViewStyle['alignItems'],
    gap: spacing[12],
  } as ViewStyle,

  emptyEmoji: {
    fontSize: 48,
    textAlign: 'center' as TextStyle['textAlign'],
  } as TextStyle,

  emptyText: {
    fontSize: typography.sizes.sm,
    color: colors.gray500,
    textAlign: 'center' as TextStyle['textAlign'],
    lineHeight: typography.sizes.sm * 1.6,
  } as TextStyle,
});
