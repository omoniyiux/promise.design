import React, { useState } from 'react';
import {
  View, Text, TouchableOpacity, ScrollView, Switch, TextInput, Alert, Image,
  StyleSheet, ViewStyle, TextStyle,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import ArrowLeftLine from '@/assets/icons/arrow_left_line.svg';
import CameraIcon from '@/assets/icons/camera.svg';
import MailIcon from '@/assets/icons/mail_fill.svg';
import PhoneIcon from '@/assets/icons/phone_fill.svg';
import ClockIcon from '@/assets/icons/clock_vector.svg';
import CheckCircleIcon from '@/assets/icons/check_circle_fill.svg';
import BriefcaseIcon from '@/assets/icons/briefcase_fill.svg';
import { colors, typography, spacing, radii } from '@/tokens/tokens';
import { useConsumerStore } from '@/store/useConsumerStore';
import { useVendorStore } from '@/store/useVendorStore';
import { useConsumerRequestsStore } from '@/store/useConsumerRequestsStore';
import BottomSheet from '@/components/shared/BottomSheet';
import { useShallow } from 'zustand/react/shallow';

interface Props {
  onBack: () => void;
  onLogout: () => void;
  onSwitchToVendor?: () => void;
  onReferral?: () => void;
}

type Panel =
  | 'edit_profile'
  | 'change_password'
  | 'notifications'
  | 'privacy'
  | 'faq'
  | 'contact'
  | 'terms'
  | 'privacy_policy'
  | null;

const FAQ_ITEMS = [
  {
    q: 'How do I post a quote request?',
    a: 'Tap a service category or project on the Home screen, select the specific service you need, then fill in the 4-step request form (description, date/time, budget, location).',
  },
  {
    q: 'How long does it take to receive vendor responses?',
    a: 'Most vendors respond within 2–24 hours. You will receive a notification as soon as a vendor submits a quote.',
  },
  {
    q: 'Is there a fee to post a request?',
    a: 'The first 3 requests per month are free. After that, a small convenience fee of ₦300 per request applies.',
  },
  {
    q: 'How do I pay a vendor?',
    a: 'After accepting a quote, you can choose Escrow (pay securely through the app — funds released when you confirm the job is done) or Cash on Completion (pay directly to the vendor after the job).',
  },
  {
    q: 'What if I have a problem with a vendor?',
    a: 'Go to your active job and tap "Raise an issue" to open a dispute. Our support team will review the case and help resolve it.',
  },
  {
    q: 'How are vendors verified?',
    a: 'All vendors must submit a CAC registration certificate or provide their RC number for automatic verification. Verified vendors receive a badge on their profile.',
  },
];

const TERMS_TEXT = `Quote Request — Terms of Service

Last updated: June 2025

1. ACCEPTANCE
By using Quote Request, you agree to these Terms. If you do not agree, do not use the platform.

2. SERVICES
Quote Request is a marketplace connecting consumers who need services with verified Nigerian businesses. We facilitate introductions; we are not a party to any contract between a consumer and a vendor.

3. USER ACCOUNTS
You must provide accurate information when creating an account. You are responsible for all activity under your account. You must be at least 18 years old.

4. VENDOR VERIFICATION
Vendors must complete business verification within 14 days of sign-up. Unverified vendors are restricted from certain high-trust actions. Quote Request reserves the right to suspend accounts that fail verification.

5. PAYMENTS & ESCROW
Escrow payments are held by Quote Request until the consumer confirms job completion. Cash payments are made directly between parties and are not covered by our dispute resolution for payment disputes.

6. PROHIBITED CONDUCT
You may not: impersonate others, post false business information, use the platform to facilitate illegal services, harass other users, or attempt to circumvent our verification systems.

7. LIMITATION OF LIABILITY
Quote Request is not liable for the quality of services provided by vendors, disputes between parties, or losses arising from cash transactions outside the platform.

8. CHANGES
We may update these Terms at any time. Continued use of the platform constitutes acceptance of the updated Terms.

Contact: legal@quoterequest.ng`;

const PRIVACY_TEXT = `Quote Request — Privacy Policy

Last updated: June 2025

1. DATA WE COLLECT
• Account information: name, email, phone number
• Business information: business name, CAC certificate, RC number, location
• Usage data: search queries, categories viewed, requests submitted
• Device information: device type, OS version, push notification token

2. HOW WE USE YOUR DATA
• To match consumers with relevant vendors in their area
• To verify business registrations via CAC registry checks
• To send service-related notifications (quote responses, deadline reminders)
• To improve the platform through anonymised usage analysis

3. DOCUMENT STORAGE
Verification documents (CAC certificates, ID documents) are encrypted at rest and in transit. They are used only for business verification and are not shared with consumers. You may request deletion at any time.

4. DATA SHARING
We do not sell your personal data. We share data with:
• Verification partners (Dojah) for CAC/KYB checks — governed by their privacy policy
• Payment processors for transaction handling
• Analytics providers (anonymised, aggregated data only)

5. YOUR RIGHTS
You have the right to: access your data, correct inaccuracies, request deletion, and opt out of non-essential communications. Contact privacy@quoterequest.ng to exercise these rights.

6. RETENTION
Account data is retained while your account is active plus 30 days after deletion. Verification documents are deleted within 90 days of account closure.

7. CONTACT
privacy@quoterequest.ng`;

function parseAmount(value: string): number {
  return Number(value.replace(/[^0-9]/g, '')) || 0;
}

function formatNaira(total: number): string {
  if (total >= 1000) return `₦${Math.round(total / 1000)}K`;
  return `₦${total}`;
}

export default function ProfileSettingsScreen({ onBack, onLogout, onSwitchToVendor, onReferral }: Props) {
  const { profile, setProfile } = useConsumerStore();
  const businesses = useVendorStore(useShallow((s) => s.businesses));
  const requests = useConsumerRequestsStore((s) => s.requests);

  const activityStats = {
    activeRequests: requests.filter((r) => r.status === 'active').length,
    quotesReceived: requests.reduce((sum, r) => sum + r.responses.length, 0),
    jobsDone: requests.filter((r) => r.jobStatus === 'completed').length,
    totalSpent: formatNaira(
      requests
        .filter((r) => r.jobStatus === 'completed')
        .reduce((sum, r) => sum + (r.responses.find((resp) => resp.status === 'accepted')?.quote ? parseAmount(r.responses.find((resp) => resp.status === 'accepted')!.quote) : 0), 0)
    ),
  };
  const switchToVendorLabel = businesses.length === 1
    ? `Switch to ${businesses[0].businessName || 'Vendor'}`
    : 'Switch to Vendor';
  const [openPanel, setOpenPanel] = useState<Panel>(null);
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);

  // Edit profile state
  const [editName, setEditName] = useState(profile.displayName || 'Tobenna Ilori');
  const [editEmail, setEditEmail] = useState(profile.email || 'tobenna@example.com');
  const [editPhone, setEditPhone] = useState(profile.phone || '+234 801 234 5678');
  const [photoUri, setPhotoUri] = useState<string | null>(profile.profilePhotoUri || null);

  // Change password state
  const [currentPwd, setCurrentPwd] = useState('');
  const [newPwd, setNewPwd] = useState('');
  const [confirmPwd, setConfirmPwd] = useState('');
  const [pwdError, setPwdError] = useState('');

  // Notification preferences
  const [notifQuoteResponse, setNotifQuoteResponse] = useState(true);
  const [notifJobUpdate, setNotifJobUpdate] = useState(true);
  const [notifPromo, setNotifPromo] = useState(false);
  const [notifReminder, setNotifReminder] = useState(true);

  // Privacy settings
  const [privacyShowPhone, setPrivacyShowPhone] = useState(false);
  const [privacyDataAnalytics, setPrivacyDataAnalytics] = useState(true);
  const [privacyMarketing, setPrivacyMarketing] = useState(false);

  // Contact support
  const [supportMessage, setSupportMessage] = useState('');
  const [supportSent, setSupportSent] = useState(false);

  const displayName = editName || profile.displayName || 'User';
  const initials = displayName.split(' ').map(w => w[0]).filter(Boolean).join('').slice(0, 2).toUpperCase();

  function handlePickPhoto() {
    Alert.alert(
      'Change profile photo',
      'Choose how to add your photo',
      [
        { text: 'Take a photo', onPress: () => Alert.alert('Camera', 'Camera requires a native build (expo run:ios). Your photo will appear here once uploaded.') },
        { text: 'Choose from library', onPress: () => Alert.alert('Gallery', 'Gallery access requires a native build (expo run:ios).') },
        { text: 'Cancel', style: 'cancel' },
      ]
    );
  }

  function handleSaveProfile() {
    if (!editName.trim()) { Alert.alert('Name required'); return; }
    setProfile({ displayName: editName.trim(), email: editEmail.trim(), phone: editPhone.trim(), profilePhotoUri: photoUri });
    setOpenPanel(null);
    Alert.alert('Saved', 'Your profile has been updated.');
  }

  function handleChangePassword() {
    if (!currentPwd) { setPwdError('Enter your current password.'); return; }
    if (newPwd.length < 8) { setPwdError('New password must be at least 8 characters.'); return; }
    if (newPwd !== confirmPwd) { setPwdError('Passwords do not match.'); return; }
    setPwdError('');
    setCurrentPwd(''); setNewPwd(''); setConfirmPwd('');
    setOpenPanel(null);
    Alert.alert('Password changed', 'Your password has been updated successfully.');
  }

  function handleSendSupport() {
    if (!supportMessage.trim()) { Alert.alert('Empty message', 'Please describe your issue.'); return; }
    setSupportSent(true);
    setTimeout(() => { setSupportSent(false); setSupportMessage(''); setOpenPanel(null); }, 1500);
  }

  function handleLogout() {
    Alert.alert('Log out', 'Are you sure you want to log out?', [
      { text: 'Cancel', style: 'cancel' },
      { text: 'Log out', style: 'destructive', onPress: onLogout },
    ]);
  }

  function handleDeleteAccount() {
    Alert.alert(
      'Delete account',
      'This will permanently delete your account and all your data. This cannot be undone.',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Delete', style: 'destructive', onPress: () => Alert.alert('Request submitted', 'We have received your deletion request. Your account will be deleted within 30 days.') },
      ]
    );
  }

  return (
    <View style={styles.screen}>
      <SafeAreaView edges={['top']} style={styles.safeTop} />

      <View style={styles.header}>
        <TouchableOpacity style={styles.backBtn} onPress={onBack} activeOpacity={0.7} hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}>
          <ArrowLeftLine width={20} height={20} color={colors.black} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Profile & Settings</Text>
        <View style={styles.headerSpacer} />
      </View>

      <ScrollView style={styles.scroll} contentContainerStyle={styles.scrollContent} showsVerticalScrollIndicator={false}>

        {/* Avatar + info */}
        <View style={styles.avatarSection}>
          <TouchableOpacity onPress={handlePickPhoto} activeOpacity={0.85} style={styles.avatarWrapper}>
            {photoUri ? (
              <Image source={{ uri: photoUri }} style={styles.avatarPhoto} />
            ) : (
              <View style={styles.avatarCircle}>
                <Text style={styles.avatarInitials}>{initials}</Text>
              </View>
            )}
            <View style={styles.cameraOverlay}>
              <CameraIcon width={18} height={18} color={colors.white} />
            </View>
          </TouchableOpacity>
          <Text style={styles.changePhotoHint}>Tap to change photo</Text>
          <Text style={styles.userName}>{displayName}</Text>
          <Text style={styles.userEmail}>{editEmail || 'tobenna@example.com'}</Text>
          <View style={styles.roleChip}>
            <Text style={styles.roleChipText}>Consumer</Text>
          </View>
          {onSwitchToVendor && (
            <TouchableOpacity style={styles.switchRoleBtn} onPress={onSwitchToVendor} activeOpacity={0.8}>
              <BriefcaseIcon width={14} height={14} color={colors.green600} />
              <Text style={styles.switchRoleText}>{switchToVendorLabel}</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Your Activity */}
        <View style={styles.activityCard}>
          <Text style={styles.activityCardTitle}>Your Activity</Text>
          <View style={styles.activityStatsRow}>
            {[
              { value: String(activityStats.activeRequests), label: 'Active\nRequests' },
              { value: String(activityStats.quotesReceived), label: 'Quotes\nReceived' },
              { value: String(activityStats.jobsDone), label: 'Jobs\nDone' },
            ].map((stat, i, arr) => (
              <React.Fragment key={stat.label}>
                <View style={styles.activityStat}>
                  <Text style={styles.activityStatValue}>{stat.value}</Text>
                  <Text style={styles.activityStatLabel}>{stat.label}</Text>
                </View>
                {i < arr.length - 1 && <View style={styles.activityStatDivider} />}
              </React.Fragment>
            ))}
          </View>
          <View style={styles.activitySpentRow}>
            <Text style={styles.activitySpentLabel}>Total spent</Text>
            <Text style={styles.activitySpentValue}>{activityStats.totalSpent}</Text>
          </View>
        </View>

        {/* Edit Profile */}
        <TouchableOpacity style={styles.editProfileRow} onPress={() => setOpenPanel('edit_profile')} activeOpacity={0.7}>
          <Text style={styles.editProfileText}>Edit Profile</Text>
          <Text style={styles.arrowRight}>›</Text>
        </TouchableOpacity>

        {/* Earn section */}
        {onReferral && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Earn</Text>
            <View style={styles.sectionBody}>
              <TouchableOpacity style={styles.settingsRow} onPress={onReferral} activeOpacity={0.7}>
                <Text style={styles.settingsRowLabel}>Referral Program</Text>
                <Text style={styles.arrowRight}>›</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}

        {/* Account section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Account</Text>
          <View style={styles.sectionBody}>
            {[
              { label: 'Change Password', panel: 'change_password' as Panel },
              { label: 'Notification Preferences', panel: 'notifications' as Panel },
              { label: 'Privacy Settings', panel: 'privacy' as Panel },
            ].map((row, i, arr) => (
              <TouchableOpacity key={row.label} style={[styles.settingsRow, i < arr.length - 1 && styles.settingsRowBorder]} onPress={() => setOpenPanel(row.panel)} activeOpacity={0.7}>
                <Text style={styles.settingsRowLabel}>{row.label}</Text>
                <Text style={styles.arrowRight}>›</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Support section */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Support</Text>
          <View style={styles.sectionBody}>
            {[
              { label: 'Help & FAQ', panel: 'faq' as Panel },
              { label: 'Contact Support', panel: 'contact' as Panel },
              { label: 'Terms of Service', panel: 'terms' as Panel },
              { label: 'Privacy Policy', panel: 'privacy_policy' as Panel },
            ].map((row, i, arr) => (
              <TouchableOpacity key={row.label} style={[styles.settingsRow, i < arr.length - 1 && styles.settingsRowBorder]} onPress={() => setOpenPanel(row.panel)} activeOpacity={0.7}>
                <Text style={styles.settingsRowLabel}>{row.label}</Text>
                <Text style={styles.arrowRight}>›</Text>
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Danger zone */}
        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Danger Zone</Text>
          <View style={styles.sectionBody}>
            <TouchableOpacity style={[styles.settingsRow, styles.settingsRowBorder]} onPress={handleLogout} activeOpacity={0.7}>
              <Text style={[styles.settingsRowLabel, styles.labelDanger]}>Log out</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.settingsRow} onPress={handleDeleteAccount} activeOpacity={0.7}>
              <Text style={[styles.settingsRowLabel, styles.labelMuted]}>Delete account</Text>
            </TouchableOpacity>
          </View>
        </View>

        <Text style={styles.versionText}>Quote Request v1.0.0</Text>
        <View style={{ height: spacing[32] }} />
      </ScrollView>

      {/* ── Edit Profile ── */}
      <BottomSheet visible={openPanel === 'edit_profile'} onClose={() => setOpenPanel(null)} title="Edit Profile" snapHeight={440}>
        <View style={styles.panelForm}>
          {/* Photo picker row */}
          <TouchableOpacity style={styles.photoPickerRow} onPress={handlePickPhoto} activeOpacity={0.8}>
            <View style={styles.photoPickerThumb}>
              {photoUri ? (
                <Image source={{ uri: photoUri }} style={styles.photoPickerImg} />
              ) : (
                <View style={styles.photoPickerPlaceholder}>
                  <Text style={styles.photoPickerInitials}>{initials}</Text>
                </View>
              )}
            </View>
            <View style={styles.photoPickerText}>
              <Text style={styles.photoPickerLabel}>Profile photo</Text>
              <Text style={styles.photoPickerHint}>Tap to change · JPG or PNG recommended</Text>
            </View>
            <Text style={styles.photoPickerArrow}>›</Text>
          </TouchableOpacity>
          <View style={styles.panelField}>
            <Text style={styles.panelLabel}>FULL NAME</Text>
            <TextInput style={styles.panelInput} value={editName} onChangeText={setEditName} placeholder="Your full name" placeholderTextColor={colors.gray400} />
          </View>
          <View style={styles.panelField}>
            <Text style={styles.panelLabel}>EMAIL</Text>
            <TextInput style={styles.panelInput} value={editEmail} onChangeText={setEditEmail} placeholder="you@email.com" placeholderTextColor={colors.gray400} keyboardType="email-address" autoCapitalize="none" />
          </View>
          <View style={styles.panelField}>
            <Text style={styles.panelLabel}>PHONE</Text>
            <TextInput style={styles.panelInput} value={editPhone} onChangeText={setEditPhone} placeholder="+234 800 000 0000" placeholderTextColor={colors.gray400} keyboardType="phone-pad" />
          </View>
          <TouchableOpacity style={styles.panelBtn} onPress={handleSaveProfile} activeOpacity={0.85}>
            <Text style={styles.panelBtnText}>Save changes</Text>
          </TouchableOpacity>
        </View>
      </BottomSheet>

      {/* ── Change Password ── */}
      <BottomSheet visible={openPanel === 'change_password'} onClose={() => { setOpenPanel(null); setPwdError(''); }} title="Change Password" snapHeight={360}>
        <View style={styles.panelForm}>
          {pwdError ? <Text style={styles.panelError}>{pwdError}</Text> : null}
          <View style={styles.panelField}>
            <Text style={styles.panelLabel}>CURRENT PASSWORD</Text>
            <TextInput style={styles.panelInput} value={currentPwd} onChangeText={setCurrentPwd} placeholder="••••••••" placeholderTextColor={colors.gray400} secureTextEntry />
          </View>
          <View style={styles.panelField}>
            <Text style={styles.panelLabel}>NEW PASSWORD</Text>
            <TextInput style={styles.panelInput} value={newPwd} onChangeText={setNewPwd} placeholder="Min. 8 characters" placeholderTextColor={colors.gray400} secureTextEntry />
          </View>
          <View style={styles.panelField}>
            <Text style={styles.panelLabel}>CONFIRM NEW PASSWORD</Text>
            <TextInput style={styles.panelInput} value={confirmPwd} onChangeText={setConfirmPwd} placeholder="Repeat new password" placeholderTextColor={colors.gray400} secureTextEntry />
          </View>
          <TouchableOpacity style={styles.panelBtn} onPress={handleChangePassword} activeOpacity={0.85}>
            <Text style={styles.panelBtnText}>Update password</Text>
          </TouchableOpacity>
        </View>
      </BottomSheet>

      {/* ── Notification Preferences ── */}
      <BottomSheet visible={openPanel === 'notifications'} onClose={() => setOpenPanel(null)} title="Notification Preferences" snapHeight={340}>
        <View style={styles.panelToggles}>
          {[
            { label: 'New vendor quote responses', sub: 'Get notified when a vendor responds to your request', value: notifQuoteResponse, setter: setNotifQuoteResponse },
            { label: 'Job & payment updates', sub: 'Updates on job completion and payment status', value: notifJobUpdate, setter: setNotifJobUpdate },
            { label: 'Deadline reminders', sub: 'Reminders before verification or request deadlines', value: notifReminder, setter: setNotifReminder },
            { label: 'Promotions & offers', sub: 'Occasional updates about new features and offers', value: notifPromo, setter: setNotifPromo },
          ].map(({ label, sub, value, setter }) => (
            <View key={label} style={styles.toggleRow}>
              <View style={styles.toggleText}>
                <Text style={styles.toggleLabel}>{label}</Text>
                <Text style={styles.toggleSub}>{sub}</Text>
              </View>
              <Switch
                value={value}
                onValueChange={setter}
                trackColor={{ false: colors.gray200, true: colors.green500 }}
                thumbColor={colors.white}
              />
            </View>
          ))}
        </View>
      </BottomSheet>

      {/* ── Privacy Settings ── */}
      <BottomSheet visible={openPanel === 'privacy'} onClose={() => setOpenPanel(null)} title="Privacy Settings" snapHeight={300}>
        <View style={styles.panelToggles}>
          {[
            { label: 'Show phone number to vendors', sub: 'Vendors can see your phone number when you accept their quote', value: privacyShowPhone, setter: setPrivacyShowPhone },
            { label: 'Usage analytics', sub: 'Help us improve the app with anonymised usage data', value: privacyDataAnalytics, setter: setPrivacyDataAnalytics },
            { label: 'Marketing emails', sub: 'Receive promotional emails about Quote Request', value: privacyMarketing, setter: setPrivacyMarketing },
          ].map(({ label, sub, value, setter }) => (
            <View key={label} style={styles.toggleRow}>
              <View style={styles.toggleText}>
                <Text style={styles.toggleLabel}>{label}</Text>
                <Text style={styles.toggleSub}>{sub}</Text>
              </View>
              <Switch
                value={value}
                onValueChange={setter}
                trackColor={{ false: colors.gray200, true: colors.green500 }}
                thumbColor={colors.white}
              />
            </View>
          ))}
        </View>
      </BottomSheet>

      {/* ── Help & FAQ ── */}
      <BottomSheet visible={openPanel === 'faq'} onClose={() => setOpenPanel(null)} title="Help & FAQ" snapHeight={500}>
        <ScrollView showsVerticalScrollIndicator={false} style={{ flex: 1 }}>
          {FAQ_ITEMS.map((item, i) => (
            <TouchableOpacity key={i} onPress={() => setExpandedFaq(expandedFaq === i ? null : i)} activeOpacity={0.7} style={styles.faqItem}>
              <View style={styles.faqRow}>
                <Text style={styles.faqQ}>{item.q}</Text>
                <Text style={styles.faqChevron}>{expandedFaq === i ? '▾' : '›'}</Text>
              </View>
              {expandedFaq === i && <Text style={styles.faqA}>{item.a}</Text>}
            </TouchableOpacity>
          ))}
          <View style={{ height: 40 }} />
        </ScrollView>
      </BottomSheet>

      {/* ── Contact Support ── */}
      <BottomSheet visible={openPanel === 'contact'} onClose={() => { setOpenPanel(null); setSupportSent(false); setSupportMessage(''); }} title="Contact Support" snapHeight={420}>
        <View style={styles.panelForm}>
          <View style={styles.contactInfo}>
            <View style={styles.contactRow}>
              <MailIcon width={16} height={16} color={colors.gray500} />
              <Text style={styles.contactDetail}>support@quoterequest.ng</Text>
            </View>
            <View style={styles.contactRow}>
              <PhoneIcon width={16} height={16} color={colors.gray500} />
              <Text style={styles.contactDetail}>+234 700 QUOTE REQUEST</Text>
            </View>
            <View style={styles.contactRow}>
              <ClockIcon width={16} height={16} color={colors.gray500} />
              <Text style={styles.contactDetail}>Monday – Friday, 8am – 6pm WAT</Text>
            </View>
          </View>
          <Text style={styles.panelLabel}>SEND A MESSAGE</Text>
          {supportSent ? (
            <View style={styles.supportSentBanner}>
              <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                <CheckCircleIcon width={16} height={16} color={colors.green600} />
                <Text style={styles.supportSentText}>Message sent! We'll respond within 24 hours.</Text>
              </View>
            </View>
          ) : (
            <>
              <TextInput
                style={[styles.panelInput, styles.panelTextArea]}
                value={supportMessage}
                onChangeText={setSupportMessage}
                placeholder="Describe your issue or question…"
                placeholderTextColor={colors.gray400}
                multiline
                numberOfLines={4}
                textAlignVertical="top"
              />
              <TouchableOpacity style={styles.panelBtn} onPress={handleSendSupport} activeOpacity={0.85}>
                <Text style={styles.panelBtnText}>Send message</Text>
              </TouchableOpacity>
            </>
          )}
        </View>
      </BottomSheet>

      {/* ── Terms of Service ── */}
      <BottomSheet visible={openPanel === 'terms'} onClose={() => setOpenPanel(null)} title="Terms of Service" snapHeight={500}>
        <ScrollView showsVerticalScrollIndicator={false} style={{ flex: 1 }}>
          <Text style={styles.legalText}>{TERMS_TEXT}</Text>
          <View style={{ height: 40 }} />
        </ScrollView>
      </BottomSheet>

      {/* ── Privacy Policy ── */}
      <BottomSheet visible={openPanel === 'privacy_policy'} onClose={() => setOpenPanel(null)} title="Privacy Policy" snapHeight={500}>
        <ScrollView showsVerticalScrollIndicator={false} style={{ flex: 1 }}>
          <Text style={styles.legalText}>{PRIVACY_TEXT}</Text>
          <View style={{ height: 40 }} />
        </ScrollView>
      </BottomSheet>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.gray50 } as ViewStyle,
  safeTop: { backgroundColor: colors.white } as ViewStyle,

  header: {
    height: 52, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: spacing[16], borderBottomWidth: 1, borderBottomColor: colors.gray50,
    backgroundColor: colors.white,
  } as ViewStyle,
  backBtn: { width: 40, height: 40, alignItems: 'flex-start', justifyContent: 'center' } as ViewStyle,
  headerTitle: {
    fontSize: typography.sizes.lg, fontWeight: typography.weights.semiBold as TextStyle['fontWeight'], color: colors.black,
  } as TextStyle,
  headerSpacer: { width: 40 } as ViewStyle,

  scroll: { flex: 1 } as ViewStyle,
  scrollContent: { paddingBottom: spacing[32] } as ViewStyle,

  avatarSection: {
    alignItems: 'center', paddingVertical: spacing[24],
    backgroundColor: colors.white, gap: spacing[6],
  } as ViewStyle,
  avatarWrapper: {
    position: 'relative',
    marginBottom: spacing[2],
  } as ViewStyle,
  avatarCircle: {
    width: 80, height: 80, borderRadius: 40, backgroundColor: colors.green500,
    alignItems: 'center', justifyContent: 'center',
  } as ViewStyle,
  avatarPhoto: {
    width: 80, height: 80, borderRadius: 40,
    borderWidth: 2, borderColor: colors.green400,
  } as ViewStyle,
  cameraOverlay: {
    position: 'absolute',
    bottom: -2,
    right: -2,
    width: 26,
    height: 26,
    borderRadius: 13,
    backgroundColor: colors.white,
    borderWidth: 1.5,
    borderColor: colors.gray100,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.12,
    shadowRadius: 2,
    elevation: 2,
  } as ViewStyle,
  cameraIcon: { fontSize: 12 } as TextStyle,
  changePhotoHint: {
    fontSize: typography.sizes.xs,
    color: colors.green600,
    fontWeight: typography.weights.medium as TextStyle['fontWeight'],
  } as TextStyle,
  avatarInitials: {
    fontSize: typography.sizes.xl, fontWeight: typography.weights.bold as TextStyle['fontWeight'], color: colors.white,
  } as TextStyle,
  userName: {
    fontSize: typography.sizes.lg, fontWeight: typography.weights.semiBold as TextStyle['fontWeight'], color: colors.black,
  } as TextStyle,
  userEmail: { fontSize: typography.sizes.sm, color: colors.gray500 } as TextStyle,
  roleChip: {
    backgroundColor: colors.green50, borderRadius: radii.xl,
    paddingHorizontal: spacing[12], paddingVertical: spacing[4], marginTop: spacing[4],
  } as ViewStyle,
  roleChipText: {
    fontSize: typography.sizes.xs, fontWeight: typography.weights.semiBold as TextStyle['fontWeight'], color: colors.green600,
  } as TextStyle,
  switchRoleBtn: {
    flexDirection: 'row', alignItems: 'center', gap: spacing[6],
    marginTop: spacing[10], borderWidth: 1, borderColor: colors.green400,
    borderRadius: radii.xl, paddingHorizontal: spacing[14], paddingVertical: spacing[8],
  } as ViewStyle,
  switchRoleText: {
    fontSize: typography.sizes.sm, fontWeight: typography.weights.semiBold as TextStyle['fontWeight'], color: colors.green600,
  } as TextStyle,

  activityCard: {
    marginHorizontal: spacing[16], marginTop: spacing[16],
    backgroundColor: colors.green50, borderRadius: radii.md,
    borderWidth: 1, borderColor: colors.green400,
    padding: spacing[16], gap: spacing[14],
  } as ViewStyle,
  activityCardTitle: {
    fontSize: typography.sizes.xs, fontWeight: typography.weights.semiBold as TextStyle['fontWeight'],
    color: colors.green600, textTransform: 'uppercase', letterSpacing: 0.6,
  } as TextStyle,
  activityStatsRow: { flexDirection: 'row', alignItems: 'center' } as ViewStyle,
  activityStat: { flex: 1, alignItems: 'center', gap: spacing[4] } as ViewStyle,
  activityStatValue: {
    fontSize: typography.sizes['2xl'], fontWeight: typography.weights.bold as TextStyle['fontWeight'],
    color: colors.black,
  } as TextStyle,
  activityStatLabel: {
    fontSize: 11, color: colors.gray500, fontWeight: typography.weights.medium as TextStyle['fontWeight'],
    textAlign: 'center',
  } as TextStyle,
  activityStatDivider: { width: 1, height: 36, backgroundColor: colors.green400, opacity: 0.4 } as ViewStyle,
  activitySpentRow: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    borderTopWidth: 1, borderTopColor: colors.green400, paddingTop: spacing[12], opacity: 0.9,
  } as ViewStyle,
  activitySpentLabel: {
    fontSize: typography.sizes.sm, color: colors.gray500, fontWeight: typography.weights.medium as TextStyle['fontWeight'],
  } as TextStyle,
  activitySpentValue: {
    fontSize: typography.sizes.md, fontWeight: typography.weights.bold as TextStyle['fontWeight'],
    color: colors.green600,
  } as TextStyle,

  editProfileRow: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    backgroundColor: colors.white, paddingHorizontal: spacing[16], height: 48,
    borderTopWidth: 1, borderTopColor: colors.gray50, borderBottomWidth: 1,
    borderBottomColor: colors.gray50, marginTop: spacing[8],
  } as ViewStyle,
  editProfileText: {
    fontSize: typography.sizes.sm, fontWeight: typography.weights.medium as TextStyle['fontWeight'], color: colors.green600,
  } as TextStyle,
  arrowRight: { fontSize: 20, color: colors.gray400, lineHeight: 24 } as TextStyle,

  section: { marginTop: spacing[16], gap: spacing[8] } as ViewStyle,
  sectionTitle: {
    fontSize: typography.sizes.xs, fontWeight: typography.weights.semiBold as TextStyle['fontWeight'],
    color: colors.gray400, textTransform: 'uppercase', letterSpacing: 0.8,
    paddingHorizontal: spacing[16],
  } as TextStyle,
  sectionBody: {
    backgroundColor: colors.white, borderTopWidth: 1, borderTopColor: colors.gray50,
    borderBottomWidth: 1, borderBottomColor: colors.gray50,
  } as ViewStyle,
  settingsRow: {
    height: 48, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingHorizontal: spacing[16],
  } as ViewStyle,
  settingsRowBorder: { borderBottomWidth: 1, borderBottomColor: colors.gray50 } as ViewStyle,
  settingsRowLabel: {
    fontSize: typography.sizes.sm, fontWeight: typography.weights.regular as TextStyle['fontWeight'], color: colors.black,
  } as TextStyle,
  labelDanger: { color: colors.error, fontWeight: typography.weights.medium as TextStyle['fontWeight'] } as TextStyle,
  labelMuted: { color: colors.gray400 } as TextStyle,

  versionText: {
    fontSize: typography.sizes.xs, color: colors.gray400, textAlign: 'center', marginTop: spacing[24],
  } as TextStyle,

  // Panel form
  panelForm: { gap: spacing[14] } as ViewStyle,

  photoPickerRow: {
    flexDirection: 'row', alignItems: 'center', gap: spacing[12],
    backgroundColor: colors.gray50, borderRadius: radii.md,
    padding: spacing[12], borderWidth: 1, borderColor: colors.gray100,
  } as ViewStyle,
  photoPickerThumb: { flexShrink: 0 } as ViewStyle,
  photoPickerImg: {
    width: 48, height: 48, borderRadius: 24,
    borderWidth: 1.5, borderColor: colors.green400,
  } as ViewStyle,
  photoPickerPlaceholder: {
    width: 48, height: 48, borderRadius: 24,
    backgroundColor: colors.green500, alignItems: 'center', justifyContent: 'center',
  } as ViewStyle,
  photoPickerInitials: {
    fontSize: typography.sizes.md, fontWeight: typography.weights.bold as TextStyle['fontWeight'], color: colors.white,
  } as TextStyle,
  photoPickerText: { flex: 1, gap: spacing[2] } as ViewStyle,
  photoPickerLabel: {
    fontSize: typography.sizes.sm, fontWeight: typography.weights.medium as TextStyle['fontWeight'], color: colors.black,
  } as TextStyle,
  photoPickerHint: { fontSize: typography.sizes.xs, color: colors.gray400 } as TextStyle,
  photoPickerArrow: { fontSize: 20, color: colors.gray400 } as TextStyle,
  panelError: {
    fontSize: typography.sizes.xs, color: colors.error,
    backgroundColor: '#fff1f1', borderRadius: radii.sm,
    padding: spacing[10], borderWidth: 1, borderColor: '#fca5a5',
  } as TextStyle,
  panelField: { gap: spacing[6] } as ViewStyle,
  panelLabel: {
    fontSize: typography.sizes.xs, fontWeight: typography.weights.semiBold as TextStyle['fontWeight'],
    color: colors.labelGreen, letterSpacing: 0.5,
  } as TextStyle,
  panelInput: {
    height: 44, borderRadius: radii.xl, borderWidth: 1, borderColor: colors.gray100,
    backgroundColor: colors.white, paddingHorizontal: spacing[14],
    fontSize: typography.sizes.sm, color: colors.black,
  } as TextStyle,
  panelTextArea: {
    height: 100, paddingTop: spacing[10], borderRadius: radii.md,
  } as TextStyle,
  panelBtn: {
    height: 44, borderRadius: radii.xl, backgroundColor: colors.green500,
    alignItems: 'center', justifyContent: 'center',
    borderBottomWidth: 1, borderBottomColor: colors.green600,
  } as ViewStyle,
  panelBtnText: {
    fontSize: typography.sizes.sm, fontWeight: typography.weights.semiBold as TextStyle['fontWeight'], color: colors.white,
  } as TextStyle,

  // Toggles
  panelToggles: { gap: spacing[4] } as ViewStyle,
  toggleRow: {
    flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between',
    paddingVertical: spacing[10], borderBottomWidth: 1, borderBottomColor: colors.gray50, gap: spacing[12],
  } as ViewStyle,
  toggleText: { flex: 1, gap: spacing[2] } as ViewStyle,
  toggleLabel: {
    fontSize: typography.sizes.sm, fontWeight: typography.weights.medium as TextStyle['fontWeight'], color: colors.black,
  } as TextStyle,
  toggleSub: { fontSize: typography.sizes.xs, color: colors.gray400 } as TextStyle,

  // FAQ
  faqItem: { borderBottomWidth: 1, borderBottomColor: colors.gray50, paddingVertical: spacing[12] } as ViewStyle,
  faqRow: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', gap: spacing[8] } as ViewStyle,
  faqQ: {
    flex: 1, fontSize: typography.sizes.sm, fontWeight: typography.weights.medium as TextStyle['fontWeight'],
    color: colors.black, lineHeight: typography.sizes.sm * typography.lineHeights.loose,
  } as TextStyle,
  faqChevron: { fontSize: 18, color: colors.gray400 } as TextStyle,
  faqA: {
    fontSize: typography.sizes.sm, color: colors.gray600, marginTop: spacing[8],
    lineHeight: typography.sizes.sm * typography.lineHeights.loose,
  } as TextStyle,

  // Contact
  contactInfo: {
    backgroundColor: colors.gray50, borderRadius: radii.md, padding: spacing[14], gap: spacing[10],
    marginBottom: spacing[4],
  } as ViewStyle,
  contactRow: { flexDirection: 'row', alignItems: 'center', gap: spacing[10] } as ViewStyle,
  contactIcon: { fontSize: 16, width: 24 } as TextStyle,
  contactDetail: { fontSize: typography.sizes.sm, color: colors.gray600 } as TextStyle,
  supportSentBanner: {
    backgroundColor: '#f0fdf4', borderRadius: radii.md, padding: spacing[14],
    borderWidth: 1, borderColor: colors.green400,
  } as ViewStyle,
  supportSentText: {
    fontSize: typography.sizes.sm, color: colors.green600, textAlign: 'center',
  } as TextStyle,

  // Legal
  legalText: {
    fontSize: typography.sizes.xs, color: colors.gray600, lineHeight: typography.sizes.xs * 1.8,
  } as TextStyle,
});
