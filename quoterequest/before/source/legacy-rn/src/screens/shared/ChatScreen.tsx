// FILE: src/screens/shared/ChatScreen.tsx
import React, { useState, useRef, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  TextInput,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ViewStyle,
  TextStyle,
} from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, typography, spacing, radii } from '@/tokens/tokens';
import { useVendorStore } from '@/store/useVendorStore';

interface RFQContext {
  service: string;
  amount: string;
  customer: string;
}

interface Props {
  conversationId: string;
  otherPersonName: string;
  serviceName: string;
  onBack: () => void;
  rfqContext?: RFQContext;
}

interface Message {
  id: string;
  text: string;
  fromMe: boolean;
  time: string;
  status: 'sent' | 'delivered' | 'read';
}

const MOCK_MESSAGES: Record<string, Message[]> = {
  c1: [
    {
      id: 'm1',
      text: 'Hi! I saw your quote for our wedding catering. Can you handle 200 guests?',
      fromMe: false,
      time: '10:30 AM',
      status: 'read',
    },
    {
      id: 'm2',
      text: 'Yes, absolutely! We regularly cater for 200+ guests. Our team of 8 will handle everything including setup and service.',
      fromMe: true,
      time: '10:32 AM',
      status: 'read',
    },
    {
      id: 'm3',
      text: 'Great! What time would your team arrive for a 1PM service?',
      fromMe: false,
      time: '10:35 AM',
      status: 'read',
    },
    {
      id: 'm4',
      text: 'We typically arrive 2 hours before to set up. So 11AM for your 1PM event.',
      fromMe: true,
      time: '10:37 AM',
      status: 'read',
    },
    {
      id: 'm5',
      text: 'Thank you! We will arrive by 11AM.',
      fromMe: true,
      time: '10:38 AM',
      status: 'delivered',
    },
  ],
  default: [
    {
      id: 'm1',
      text: 'Hello! I am interested in your service.',
      fromMe: false,
      time: '9:00 AM',
      status: 'read',
    },
    {
      id: 'm2',
      text: 'Hi! Thank you for reaching out. How can I help you?',
      fromMe: true,
      time: '9:02 AM',
      status: 'read',
    },
  ],
};

function getInitials(name: string): string {
  return name
    .split(' ')
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? '')
    .join('');
}

function getStatusIcon(status: Message['status']): string {
  if (status === 'sent') return '✓';
  if (status === 'delivered') return '✓✓';
  return '✓✓';
}

function buildRFQSeedMessages(ctx: RFQContext): Message[] {
  return [
    {
      id: 'rfq_seed_1',
      text: `Hi! I received your quote of ₦${Number(ctx.amount).toLocaleString()} for ${ctx.service}. Looks promising — when would you be available to start?`,
      fromMe: false,
      time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
      status: 'read',
    },
    {
      id: 'rfq_seed_2',
      text: `Hello ${ctx.customer}! Thank you for getting back to me. I'm available from early next week. Shall we discuss the specifics?`,
      fromMe: true,
      time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
      status: 'delivered',
    },
  ];
}

export default function ChatScreen({
  conversationId,
  otherPersonName,
  serviceName,
  onBack,
  rfqContext,
}: Props) {
  const insets = useSafeAreaInsets();
  const [messages, setMessages] = useState<Message[]>(() => {
    if (rfqContext) return buildRFQSeedMessages(rfqContext);
    return MOCK_MESSAGES[conversationId] ?? MOCK_MESSAGES['default'];
  });
  const [inputText, setInputText] = useState('');
  const flatListRef = useRef<FlatList<Message>>(null);

  useEffect(() => {
    useVendorStore.getState().addConversation({
      id: conversationId,
      otherName: otherPersonName,
      service: serviceName,
      startedAt: new Date().toISOString(),
    });
  }, [conversationId]);

  const handleSend = () => {
    if (!inputText.trim()) return;
    const newMsg: Message = {
      id: Date.now().toString(),
      text: inputText.trim(),
      fromMe: true,
      time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
      status: 'sent',
    };
    setMessages((prev) => [...prev, newMsg]);
    setInputText('');
  };

  useEffect(() => {
    if (messages.length > 0) {
      setTimeout(() => {
        flatListRef.current?.scrollToEnd({ animated: true });
      }, 100);
    }
  }, [messages]);

  const initials = getInitials(otherPersonName);

  const renderDateSeparator = (label: string) => (
    <View style={styles.dateSeparatorRow}>
      <View style={styles.dateSeparatorLine} />
      <Text style={styles.dateSeparatorText}>{label}</Text>
      <View style={styles.dateSeparatorLine} />
    </View>
  );

  const renderMessage = ({ item, index }: { item: Message; index: number }) => {
    const showDate = index === 0;
    return (
      <View>
        {showDate && renderDateSeparator('Today')}
        {index === 0 && (
          <View style={styles.safetyNote}>
            <Text style={styles.safetyNoteText}>
              Sending a message keeps the conversation on Quote Request and protects both parties.
            </Text>
          </View>
        )}
        {item.fromMe ? (
          <View style={styles.myBubbleWrapper}>
            <View style={styles.myBubble}>
              <Text style={styles.myBubbleText}>{item.text}</Text>
              <View style={styles.myBubbleMeta}>
                <Text style={styles.myBubbleTime}>{item.time}</Text>
                <Text
                  style={[
                    styles.myBubbleStatus,
                    item.status === 'read' && styles.myBubbleStatusRead,
                  ]}
                >
                  {getStatusIcon(item.status)}
                </Text>
              </View>
            </View>
          </View>
        ) : (
          <View style={styles.theirBubbleWrapper}>
            <View style={styles.otherAvatar}>
              <Text style={styles.otherAvatarText}>{initials}</Text>
            </View>
            <View>
              <View style={styles.theirBubble}>
                <Text style={styles.theirBubbleText}>{item.text}</Text>
              </View>
              <Text style={styles.theirBubbleTime}>{item.time}</Text>
            </View>
          </View>
        )}
      </View>
    );
  };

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

        <View style={styles.headerCenter}>
          <View style={styles.headerAvatar}>
            <Text style={styles.headerAvatarText}>{initials}</Text>
          </View>
          <View style={styles.headerNameCol}>
            <Text style={styles.headerName} numberOfLines={1}>
              {otherPersonName}
            </Text>
            <Text style={styles.headerService} numberOfLines={1}>
              {serviceName}
            </Text>
          </View>
        </View>

        <TouchableOpacity
          style={styles.moreBtn}
          onPress={() => Alert.alert('Options', 'Block/Report')}
          activeOpacity={0.7}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
        >
          <Text style={styles.moreBtnText}>{'•••'}</Text>
        </TouchableOpacity>
      </View>

      {/* RFQ context banner */}
      {rfqContext && (
        <View style={styles.rfqContextBanner}>
          <Text style={styles.rfqContextText}>
            Quote submitted · {rfqContext.service} · ₦{Number(rfqContext.amount).toLocaleString()}
          </Text>
        </View>
      )}

      {/* Message list */}
      <KeyboardAvoidingView
        style={styles.keyboardAvoid}
        behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
        keyboardVerticalOffset={0}
      >
        <FlatList
          ref={flatListRef}
          data={messages}
          keyExtractor={(item) => item.id}
          renderItem={renderMessage}
          contentContainerStyle={styles.messageList}
          showsVerticalScrollIndicator={false}
          onContentSizeChange={() => flatListRef.current?.scrollToEnd({ animated: false })}
        />

        {/* Input bar */}
        <View style={[styles.inputBar, { paddingBottom: insets.bottom + spacing[8] }]}>
          <TouchableOpacity
            style={styles.attachBtn}
            onPress={() => Alert.alert('Attachments', 'File sharing coming soon')}
            activeOpacity={0.7}
          >
            <Text style={styles.attachIcon}>{'+'}</Text>
          </TouchableOpacity>

          <TextInput
            style={styles.textInput}
            placeholder="Type a message..."
            placeholderTextColor={colors.gray400}
            value={inputText}
            onChangeText={setInputText}
            multiline
            maxLength={1000}
            returnKeyType="default"
          />

          <TouchableOpacity
            style={[
              styles.sendBtn,
              { backgroundColor: inputText.trim() ? colors.green500 : colors.gray200 } as ViewStyle,
            ]}
            onPress={handleSend}
            activeOpacity={0.8}
          >
            <Text style={styles.sendIcon}>{'→'}</Text>
          </TouchableOpacity>
        </View>
      </KeyboardAvoidingView>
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
    height: 60,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: spacing[16],
    borderBottomWidth: 1,
    borderBottomColor: colors.gray100,
    backgroundColor: colors.white,
    gap: spacing[10],
  } as ViewStyle,

  backBtn: {
    width: 36,
    height: 36,
    alignItems: 'flex-start',
    justifyContent: 'center',
    flexShrink: 0,
  } as ViewStyle,

  backArrow: {
    fontSize: typography.sizes.xl,
    color: colors.black,
  } as TextStyle,

  headerCenter: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[10],
    overflow: 'hidden' as ViewStyle['overflow'],
  } as ViewStyle,

  headerAvatar: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.green500,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  } as ViewStyle,

  headerAvatarText: {
    fontSize: typography.sizes.xs,
    fontWeight: typography.weights.bold as TextStyle['fontWeight'],
    color: colors.white,
  } as TextStyle,

  headerNameCol: {
    flex: 1,
    justifyContent: 'center',
  } as ViewStyle,

  headerName: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.semiBold as TextStyle['fontWeight'],
    color: colors.black,
  } as TextStyle,

  headerService: {
    fontSize: typography.sizes.xs,
    color: colors.gray500,
    marginTop: 1,
  } as TextStyle,

  moreBtn: {
    width: 36,
    height: 36,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  } as ViewStyle,

  moreBtnText: {
    fontSize: typography.sizes.md,
    color: colors.gray500,
    letterSpacing: 1,
  } as TextStyle,

  keyboardAvoid: {
    flex: 1,
  } as ViewStyle,

  messageList: {
    paddingHorizontal: spacing[16],
    paddingTop: spacing[12],
    paddingBottom: spacing[8],
  } as ViewStyle,

  dateSeparatorRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: spacing[12],
    gap: spacing[8],
  } as ViewStyle,

  dateSeparatorLine: {
    flex: 1,
    height: 1,
    backgroundColor: colors.gray100,
  } as ViewStyle,

  dateSeparatorText: {
    fontSize: typography.sizes.xs,
    color: colors.gray400,
    flexShrink: 0,
  } as TextStyle,

  safetyNote: {
    backgroundColor: colors.gray50,
    borderRadius: radii.sm,
    paddingHorizontal: spacing[12],
    paddingVertical: spacing[8],
    marginBottom: spacing[12],
  } as ViewStyle,

  safetyNoteText: {
    fontSize: typography.sizes.xs,
    color: colors.gray400,
    textAlign: 'center' as TextStyle['textAlign'],
    lineHeight: typography.sizes.xs * 1.5,
  } as TextStyle,

  myBubbleWrapper: {
    alignItems: 'flex-end' as ViewStyle['alignItems'],
    marginBottom: spacing[8],
  } as ViewStyle,

  myBubble: {
    maxWidth: '75%',
    backgroundColor: colors.green500,
    borderRadius: 18,
    borderBottomRightRadius: 4,
    paddingHorizontal: spacing[12],
    paddingVertical: spacing[8],
  } as ViewStyle,

  myBubbleText: {
    fontSize: typography.sizes.sm,
    color: colors.white,
    lineHeight: typography.sizes.sm * 1.4,
  } as TextStyle,

  myBubbleMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'flex-end',
    gap: spacing[4],
    marginTop: spacing[4],
  } as ViewStyle,

  myBubbleTime: {
    fontSize: typography.sizes.xs,
    color: 'rgba(255,255,255,0.7)',
  } as TextStyle,

  myBubbleStatus: {
    fontSize: typography.sizes.xs,
    color: 'rgba(255,255,255,0.7)',
  } as TextStyle,

  myBubbleStatusRead: {
    color: colors.green50,
  } as TextStyle,

  theirBubbleWrapper: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    marginBottom: spacing[8],
    gap: spacing[8],
  } as ViewStyle,

  otherAvatar: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: colors.orange500,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
  } as ViewStyle,

  otherAvatarText: {
    fontSize: 9,
    fontWeight: typography.weights.bold as TextStyle['fontWeight'],
    color: colors.white,
  } as TextStyle,

  theirBubble: {
    maxWidth: '75%',
    backgroundColor: colors.gray50,
    borderRadius: 18,
    borderBottomLeftRadius: 4,
    paddingHorizontal: spacing[12],
    paddingVertical: spacing[8],
  } as ViewStyle,

  theirBubbleText: {
    fontSize: typography.sizes.sm,
    color: colors.black,
    lineHeight: typography.sizes.sm * 1.4,
  } as TextStyle,

  theirBubbleTime: {
    fontSize: typography.sizes.xs,
    color: colors.gray400,
    marginTop: spacing[4],
    marginLeft: spacing[4],
  } as TextStyle,

  inputBar: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    paddingHorizontal: spacing[12],
    paddingTop: spacing[8],
    borderTopWidth: 1,
    borderTopColor: colors.gray100,
    backgroundColor: colors.white,
    gap: spacing[8],
  } as ViewStyle,

  attachBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: colors.gray100,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
    marginBottom: spacing[2],
  } as ViewStyle,

  attachIcon: {
    fontSize: typography.sizes.xl,
    color: colors.gray500,
    lineHeight: typography.sizes.xl,
    marginTop: -2,
  } as TextStyle,

  textInput: {
    flex: 1,
    minHeight: 36,
    maxHeight: 100,
    backgroundColor: colors.gray50,
    borderRadius: radii.xl,
    paddingHorizontal: spacing[14],
    paddingVertical: spacing[8],
    fontSize: typography.sizes.sm,
    color: colors.black,
  } as TextStyle,

  sendBtn: {
    width: 36,
    height: 36,
    borderRadius: 18,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
    marginBottom: spacing[2],
  } as ViewStyle,

  sendIcon: {
    fontSize: typography.sizes.md,
    color: colors.white,
    fontWeight: typography.weights.bold as TextStyle['fontWeight'],
  } as TextStyle,

  rfqContextBanner: {
    backgroundColor: colors.green50,
    borderBottomWidth: 1,
    borderBottomColor: colors.green500,
    paddingHorizontal: spacing[16],
    paddingVertical: spacing[8],
  } as ViewStyle,

  rfqContextText: {
    fontSize: typography.sizes.xs,
    color: colors.green600,
    fontWeight: typography.weights.semiBold as TextStyle['fontWeight'],
    textAlign: 'center',
  } as TextStyle,
});
