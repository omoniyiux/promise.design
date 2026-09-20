import React, { useState, useRef, useEffect } from 'react';
import {
  View, Text, Image, ScrollView, TouchableOpacity, TextInput,
  Animated, StyleSheet, ViewStyle, TextStyle,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import NavBar from '@/components/shared/NavBar';
import { useConsumerStore } from '@/store/useConsumerStore';
import { useConsumerRequestsStore } from '@/store/useConsumerRequestsStore';
import GuidedTour, { TourStep } from '@/components/shared/GuidedTour';
import AnimatedPressable from '@/components/shared/AnimatedPressable';
import ProjectCard from '@/components/shared/ProjectCard';
import { colors, typography, spacing, dimensions, shadows, radii } from '@/tokens/tokens';

import NotificationsIcon from '@/assets/icons/notifications.svg';
import SearchIcon from '@/assets/icons/search.svg';
import TargetIcon from '@/assets/icons/target_fill.svg';
import ClassifyIcon from '@/assets/icons/classify_2_filled.svg';
import ChatIcon from '@/assets/icons/chat_3_ai_filled.svg';
import StarIcon from '@/assets/icons/star_fill.svg';
import ConfettiIcon from '@/assets/icons/confetti_fill.svg';
import AlertIcon from '@/assets/icons/alert_fill.svg';

import AgricultureIcon  from '@/assets/icons/dutch_windmill_colored.svg';
import ArtIcon          from '@/assets/icons/magic_1_colored.svg';
import BusinessIcon     from '@/assets/icons/briefcase_colored.svg';
import ConstructionIcon from '@/assets/icons/tower_crane_colored.svg';
import EducationIcon    from '@/assets/icons/book_4_colored.svg';
import ElectronicsIcon  from '@/assets/icons/laptop_colored.svg';
import EntertainmentIcon from '@/assets/icons/live_colored.svg';
import FashionIcon      from '@/assets/icons/coathanger_colored.svg';
import FinancialIcon    from '@/assets/icons/currency_nigeria_colored.svg';
import FoodIcon         from '@/assets/icons/bread_colored.svg';
import FurnitureIcon    from '@/assets/icons/sofa_colored.svg';
import HealthcareIcon   from '@/assets/icons/heartbeat_colored.svg';

const avatar = require('@/assets/images/avatar.png');

type SvgComponent = React.FC<{ width?: number; height?: number }>;

const catIcons: { label: string; Icon: SvgComponent }[] = [
  { label: 'Agriculture',            Icon: AgricultureIcon  as SvgComponent },
  { label: 'Art',                    Icon: ArtIcon          as SvgComponent },
  { label: 'Business & Professional',Icon: BusinessIcon     as SvgComponent },
  { label: 'Constructions',          Icon: ConstructionIcon as SvgComponent },
  { label: 'Education',              Icon: EducationIcon    as SvgComponent },
  { label: 'Electronics',            Icon: ElectronicsIcon  as SvgComponent },
  { label: 'Entertainment',          Icon: EntertainmentIcon as SvgComponent },
  { label: 'Fashion',                Icon: FashionIcon      as SvgComponent },
  { label: 'Financial Services',     Icon: FinancialIcon    as SvgComponent },
  { label: 'Food',                   Icon: FoodIcon         as SvgComponent },
  { label: 'Furniture',              Icon: FurnitureIcon    as SvgComponent },
  { label: 'Healthcare',             Icon: HealthcareIcon   as SvgComponent },
];

const popularProjects = [
  { label: 'Caterer',                              image: require('@/assets/images/proj_caterer.png') },
  { label: 'Computer Repairer',                    image: require('@/assets/images/proj_computer_repairer.png') },
  { label: 'Courier Services',                     image: require('@/assets/images/proj_courier.png') },
  { label: 'Event Planner',                        image: require('@/assets/images/proj_event_planner.png') },
  { label: 'Fashion & Beauty',                     image: require('@/assets/images/proj_fashion.png') },
  { label: 'Plumbing',                             image: require('@/assets/images/proj_plumbing.png') },
  { label: 'Cooking Gas(LPG)',                     image: require('@/assets/images/proj_cooking_gas.png') },
  { label: 'Engine Oil and Lubricants',            image: require('@/assets/images/proj_engine_oil.png') },
  { label: 'Power Generator Vendors and Repairs',  image: require('@/assets/images/proj_generator.png') },
  { label: 'Solar Energy',                         image: require('@/assets/images/proj_solar.png') },
  { label: 'Waste Management',                     image: require('@/assets/images/proj_waste.png') },
];

// All searchable items — categories + projects
const ALL_SEARCHABLE = [
  ...catIcons.map((c) => ({ label: c.label, type: 'category' as const })),
  ...popularProjects.map((p) => ({ label: p.label, type: 'project' as const })),
];

interface HomeScreenProps {
  userName?: string;
  onCategoryPress?: (label: string) => void;
  onProjectPress?: (label: string) => void;
  onTabPress?: (tab: any) => void;
  onNotificationsPress?: () => void;
  onRequestPress?: (requestId: string) => void;
  onPostRequest?: () => void;
  onOpenChat?: () => void;
}

const CONSUMER_TOUR_STEPS: TourStep[] = [
  {
    Icon: ConfettiIcon,
    title: 'Welcome to Quote Request!',
    body: 'Get up to 5 quotes from verified Nigerian businesses — free and fast. Let us show you around.',
    tooltipPosition: 'center',
  },
  {
    Icon: ClassifyIcon,
    title: 'Track your requests here',
    body: 'Once you post a request, your active quotes appear in this section. Tap any card to see vendor responses.',
    spotlight: { top: 95, height: 130 },
    tooltipPosition: 'bottom',
  },
  {
    Icon: SearchIcon,
    title: 'Find any service you need',
    body: 'Search or browse 50+ categories to find exactly what you need — from catering to solar energy.',
    spotlight: { top: 240, height: 145 },
    tooltipPosition: 'bottom',
  },
  {
    Icon: ChatIcon,
    title: 'Responses & your profile',
    body: 'Tap "Responses" to compare vendor quotes. Your profile and settings are under the Dashboard tab.',
    tooltipPosition: 'top',
  },
];

export default function HomeScreen({ userName, onCategoryPress, onProjectPress, onTabPress, onNotificationsPress, onRequestPress, onPostRequest, onOpenChat }: HomeScreenProps) {
  const storedName = useConsumerStore(s => s.profile.displayName);
  const hasSeenTour = useConsumerStore(s => s.hasSeenTour);
  const markTourSeen = useConsumerStore(s => s.markTourSeen);
  const displayName = storedName || userName || 'there';
  const [searchQuery, setSearchQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);
  const [showTour, setShowTour] = useState(false);

  const allRequests = useConsumerRequestsStore(s => s.requests);
  const ACTIVE_REQUESTS = allRequests
    .filter(r => r.status === 'active')
    .map(r => ({
      id: r.id,
      service: r.serviceName,
      responseCount: r.responses.length,
      budget: r.budget,
      submittedAt: r.submittedAt,
      status: r.jobStatus,
      vendorMarkedDone: r.jobStatus === 'vendor_marked_done',
    }));
  const hasActiveRequests = ACTIVE_REQUESTS.length > 0;

  // Staggered entrance animation for request cards
  const cardAnims = useRef(ACTIVE_REQUESTS.map(() => new Animated.Value(0))).current;
  const cardSlides = useRef(ACTIVE_REQUESTS.map(() => new Animated.Value(16))).current;

  useEffect(() => {
    // Show tour on first visit
    if (!hasSeenTour) {
      const t = setTimeout(() => setShowTour(true), 600);
      return () => clearTimeout(t);
    }
  }, []);

  useEffect(() => {
    // Stagger in request cards
    const anims = ACTIVE_REQUESTS.map((_, i) =>
      Animated.parallel([
        Animated.timing(cardAnims[i], { toValue: 1, duration: 320, delay: i * 100, useNativeDriver: true }),
        Animated.spring(cardSlides[i], { toValue: 0, speed: 20, bounciness: 6, delay: i * 100, useNativeDriver: true } as any),
      ])
    );
    Animated.stagger(80, anims).start();
  }, []);

  const searchResults = searchQuery.trim().length >= 1
    ? ALL_SEARCHABLE.filter((item) =>
        item.label.toLowerCase().includes(searchQuery.toLowerCase())
      ).slice(0, 8)
    : [];

  const showSuggestions = searchFocused && searchResults.length > 0;

  const handleSuggestionPress = (item: typeof ALL_SEARCHABLE[0]) => {
    setSearchQuery('');
    setSearchFocused(false);
    if (item.type === 'category') onCategoryPress?.(item.label);
    else onProjectPress?.(item.label);
  };

  const rows: typeof popularProjects[] = [];
  for (let i = 0; i < popularProjects.length; i += 3) rows.push(popularProjects.slice(i, i + 3));

  return (
    <View style={styles.screen}>
      <GuidedTour
        visible={showTour}
        steps={CONSUMER_TOUR_STEPS}
        onDone={() => { setShowTour(false); markTourSeen(); }}
      />
      <SafeAreaView edges={['top']} style={styles.safeTop} />
      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
        keyboardShouldPersistTaps="handled"
      >
        {/* Header bar */}
        <View style={styles.headerBar}>
          <View style={styles.greetingBlock}>
            <Text style={styles.greetingSub}>Welcome back</Text>
            <Text style={styles.greetingName}>{displayName}</Text>
          </View>
          <View style={styles.headerRight}>
            <TouchableOpacity style={styles.bellContainer} onPress={onOpenChat} activeOpacity={0.7}>
              <ChatIcon width={16} height={16} color={colors.black} />
            </TouchableOpacity>
            <TouchableOpacity style={styles.bellContainer} onPress={onNotificationsPress} activeOpacity={0.7}>
              <NotificationsIcon width={16} height={16} color={colors.black} />
            </TouchableOpacity>
            <Image source={avatar} style={styles.avatar} resizeMode="cover" />
          </View>
        </View>

        {/* ── Active Requests Widget (returning user) OR Welcome empty state (new user) ── */}
        {hasActiveRequests ? (
          <>
            {/* Active Requests Widget */}
            <View style={[styles.widgetSection, { marginTop: spacing[16] }]}>
              <View style={styles.widgetHeader}>
                <Text style={styles.widgetTitle}>Your Active Requests</Text>
                <TouchableOpacity onPress={() => onTabPress?.('Quotes')} activeOpacity={0.7}>
                  <Text style={styles.widgetSeeAll}>See all →</Text>
                </TouchableOpacity>
              </View>
              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={styles.widgetScroll}
              >
                {ACTIVE_REQUESTS.map((req, i) => (
                  <Animated.View
                    key={req.id}
                    style={{ opacity: cardAnims[i] ?? 1, transform: [{ translateY: cardSlides[i] ?? 0 }] }}
                  >
                    <AnimatedPressable
                      style={styles.requestCard}
                      onPress={() => onRequestPress?.(req.id)}
                      scale={0.97}
                    >
                      <View style={styles.requestCardTop}>
                        <Text style={styles.requestService}>{req.service}</Text>
                        {'vendorMarkedDone' in req && req.vendorMarkedDone && (
                          <View style={styles.alertDot} />
                        )}
                      </View>

                      {'status' in req && req.status === 'vendor_marked_done' ? (
                        <View style={[styles.responsePill, styles.responsePillUrgent]}>
                          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 4 }}>
                            <AlertIcon width={12} height={12} color="#92400e" />
                            <Text style={[styles.responsePillText, styles.responsePillTextUrgent]}>Confirm completion</Text>
                          </View>
                        </View>
                      ) : 'status' in req && req.status === 'in_progress' ? (
                        <View style={[styles.responsePill, styles.responsePillInProgress]}>
                          <Text style={[styles.responsePillText, styles.responsePillTextInProgress]}>In Progress</Text>
                        </View>
                      ) : (
                        <View style={[styles.responsePill, req.responseCount === 0 && styles.responsePillEmpty]}>
                          <Text style={[styles.responsePillText, req.responseCount === 0 && styles.responsePillTextEmpty]}>
                            {req.responseCount === 0 ? 'Waiting for vendors' : `${req.responseCount} vendor${req.responseCount > 1 ? 's' : ''} responded`}
                          </Text>
                        </View>
                      )}

                      <View style={styles.requestCardFooter}>
                        <Text style={styles.requestBudget}>{req.budget}</Text>
                        <Text style={styles.requestTime}>{req.submittedAt}</Text>
                      </View>
                    </AnimatedPressable>
                  </Animated.View>
                ))}
              </ScrollView>
            </View>
          </>
        ) : (
          /* ── New user / empty state ── */
          <View style={styles.welcomeCard}>
            <View style={styles.welcomeIconCircle}>
              <TargetIcon width={32} height={32} color={colors.white} />
            </View>
            <Text style={styles.welcomeTitle}>Welcome, {displayName}!</Text>
            <Text style={styles.welcomeSub}>
              Get up to 5 free quotes from verified Nigerian vendors — in minutes.
            </Text>

            <View style={styles.welcomeSteps}>
              {[
                { n: '1', label: 'Post a Request', desc: 'Describe the service you need' },
                { n: '2', label: 'Receive Quotes',  desc: 'Vendors respond with their prices' },
                { n: '3', label: 'Book & Pay',      desc: 'Choose the best offer and pay securely' },
              ].map((step) => (
                <View key={step.n} style={styles.welcomeStep}>
                  <View style={styles.welcomeStepNum}>
                    <Text style={styles.welcomeStepNumText}>{step.n}</Text>
                  </View>
                  <View style={styles.welcomeStepText}>
                    <Text style={styles.welcomeStepLabel}>{step.label}</Text>
                    <Text style={styles.welcomeStepDesc}>{step.desc}</Text>
                  </View>
                </View>
              ))}
            </View>

            <TouchableOpacity
              style={styles.welcomeBtn}
              onPress={onPostRequest ?? (() => onCategoryPress?.('Catering'))}
              activeOpacity={0.85}
            >
              <Text style={styles.welcomeBtnText}>Post Your First Request →</Text>
            </TouchableOpacity>
          </View>
        )}

        {/* Functional search bar */}
        <View style={styles.searchWrapper}>
          <View style={styles.searchBar}>
            <SearchIcon width={16} height={16} color={colors.gray600} />
            <TextInput
              style={styles.searchInput}
              placeholder="What service do you need today?"
              placeholderTextColor={colors.gray600}
              value={searchQuery}
              onChangeText={setSearchQuery}
              onFocus={() => setSearchFocused(true)}
              onBlur={() => setTimeout(() => setSearchFocused(false), 150)}
              returnKeyType="search"
            />
          </View>

          {/* Search suggestions dropdown */}
          {showSuggestions && (
            <View style={styles.suggestions}>
              {searchResults.map((item) => (
                <TouchableOpacity
                  key={item.label}
                  style={styles.suggestionItem}
                  onPress={() => handleSuggestionPress(item)}
                  activeOpacity={0.7}
                >
                  <Text style={styles.suggestionLabel}>{item.label}</Text>
                  <Text style={styles.suggestionType}>
                    {item.type === 'category' ? 'Category' : 'Project'}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          )}
        </View>

        {/* Category horizontal scroll */}
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          style={styles.categoryScroll}
          contentContainerStyle={styles.categoryContent}
        >
          {catIcons.map(({ label, Icon }) => (
            <AnimatedPressable
              key={label}
              style={styles.categoryItem}
              onPress={() => onCategoryPress?.(label)}
              scale={0.92}
            >
              <View style={styles.categoryIconContainer}>
                <Icon width={16} height={16} />
              </View>
              <Text style={styles.categoryLabel} numberOfLines={1}>{label}</Text>
            </AnimatedPressable>
          ))}
        </ScrollView>

        {/* Popular Projects */}
        <View style={styles.projectsSection}>
          <Text style={styles.sectionTitle}>Popular Projects</Text>
          <View style={styles.projectsGrid}>
            {rows.map((row, rowIdx) => (
              <View key={rowIdx} style={styles.projectRow}>
                {row.map((proj) => (
                  <ProjectCard
                    key={proj.label}
                    label={proj.label}
                    imageSource={proj.image}
                    onPress={() => onProjectPress?.(proj.label)}
                  />
                ))}
              </View>
            ))}
          </View>
        </View>
      </ScrollView>

      <NavBar activeTab="Home" onTabPress={onTabPress} />
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.white } as ViewStyle,
  safeTop: { backgroundColor: colors.white } as ViewStyle,
  scroll: { flex: 1 },
  scrollContent: { paddingBottom: 20 } as ViewStyle,

  headerBar: {
    backgroundColor: colors.white,
    borderBottomWidth: 1,
    borderBottomColor: '#f9fafb',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
  } as ViewStyle,

  greetingBlock: {
    gap: 2,
  } as ViewStyle,

  greetingSub: {
    fontSize: typography.sizes.xs,
    fontWeight: typography.weights.medium as TextStyle['fontWeight'],
    color: colors.gray400,
  } as TextStyle,

  greetingName: {
    fontSize: typography.sizes.xl,
    fontWeight: typography.weights.bold as TextStyle['fontWeight'],
    color: colors.black,
  } as TextStyle,

  headerRight: { flexDirection: 'row', alignItems: 'center', gap: spacing[12] } as ViewStyle,

  bellContainer: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.gray50,
    borderRadius: radii.xl,
    padding: spacing[6],
  } as ViewStyle,

  avatar: {
    width: dimensions.avatarSize,
    height: dimensions.avatarSize,
    borderRadius: dimensions.avatarSize / 2,
  },

  // ── Welcome / empty state (new user) ─────────────────────────────────────────
  welcomeCard: {
    marginHorizontal: spacing[16],
    marginTop: spacing[16],
    backgroundColor: colors.white,
    borderRadius: radii.md,
    borderWidth: 1,
    borderColor: colors.gray100,
    padding: spacing[20],
    alignItems: 'center',
    gap: spacing[16],
  } as ViewStyle,

  welcomeIconCircle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: colors.green500,
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  welcomeTitle: {
    fontSize: typography.sizes.xl,
    fontWeight: typography.weights.bold as TextStyle['fontWeight'],
    color: colors.black,
    textAlign: 'center',
  } as TextStyle,

  welcomeSub: {
    fontSize: typography.sizes.sm,
    color: colors.gray500,
    textAlign: 'center',
    lineHeight: typography.sizes.sm * 1.55,
  } as TextStyle,

  welcomeSteps: {
    width: '100%',
    gap: spacing[12],
  } as ViewStyle,

  welcomeStep: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: spacing[12],
  } as ViewStyle,

  welcomeStepNum: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: colors.green500,
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
    marginTop: 1,
  } as ViewStyle,

  welcomeStepNumText: {
    fontSize: typography.sizes.xs,
    fontWeight: typography.weights.bold as TextStyle['fontWeight'],
    color: colors.white,
  } as TextStyle,

  welcomeStepText: {
    flex: 1,
    gap: spacing[2],
  } as ViewStyle,

  welcomeStepLabel: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.semiBold as TextStyle['fontWeight'],
    color: colors.black,
  } as TextStyle,

  welcomeStepDesc: {
    fontSize: typography.sizes.xs,
    color: colors.gray500,
    lineHeight: typography.sizes.xs * 1.5,
  } as TextStyle,

  welcomeBtn: {
    width: '100%',
    height: 46,
    borderRadius: radii.xl,
    backgroundColor: colors.green500,
    alignItems: 'center',
    justifyContent: 'center',
    borderBottomWidth: 2,
    borderBottomColor: colors.green600,
  } as ViewStyle,

  welcomeBtnText: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.semiBold as TextStyle['fontWeight'],
    color: colors.white,
  } as TextStyle,

  searchWrapper: {
    marginHorizontal: 16,
    marginTop: spacing[16],
    zIndex: 10,
  } as ViewStyle,

  searchBar: {
    backgroundColor: colors.gray25,
    borderWidth: 1,
    borderBottomWidth: 2,
    borderColor: '#f2f4f7',
    borderRadius: 24,
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[8],
    paddingHorizontal: spacing[16],
    paddingVertical: dimensions.inputPaddingH,
    ...shadows.searchBar,
  } as ViewStyle,

  searchInput: {
    flex: 1,
    fontSize: typography.sizes.sm,
    color: colors.black,
    padding: 0,
  } as TextStyle,

  suggestions: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderTopWidth: 0,
    borderColor: '#f2f4f7',
    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 16,
    overflow: 'hidden',
    ...shadows.searchBar,
  } as ViewStyle,

  suggestionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray50,
  } as ViewStyle,

  suggestionLabel: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.medium as TextStyle['fontWeight'],
    color: colors.black,
    flex: 1,
  } as TextStyle,

  suggestionType: {
    fontSize: typography.sizes.xs,
    color: colors.gray400,
    marginLeft: 8,
  } as TextStyle,

  categoryScroll: { marginTop: spacing[8] },
  categoryContent: { paddingHorizontal: 16, gap: spacing[8] } as ViewStyle,
  categoryItem: { alignItems: 'center', gap: spacing[6], width: 68 } as ViewStyle,

  categoryIconContainer: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.gray50,
    borderRadius: radii.xl,
    padding: spacing[10],
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  categoryLabel: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.medium as TextStyle['fontWeight'],
    color: colors.gray600,
    textAlign: 'center',
    width: 68,
  } as TextStyle,

  projectsSection: {
    marginTop: spacing[24],
    paddingHorizontal: 16,
    gap: spacing[20],
  } as ViewStyle,

  sectionTitle: {
    fontSize: typography.sizes.md,
    fontWeight: typography.weights.medium as TextStyle['fontWeight'],
    color: colors.green600,
  } as TextStyle,

  projectsGrid: { gap: spacing[20] } as ViewStyle,
  projectRow: { flexDirection: 'row', justifyContent: 'space-between' } as ViewStyle,

  // ── Active Requests Widget ──────────────────────────────────────────────────
  widgetSection: {
    marginTop: spacing[16],
    gap: spacing[12],
  } as ViewStyle,

  widgetHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
  } as ViewStyle,

  widgetTitle: {
    fontSize: typography.sizes.md,
    fontWeight: typography.weights.semiBold as TextStyle['fontWeight'],
    color: colors.black,
  } as TextStyle,

  widgetSeeAll: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.medium as TextStyle['fontWeight'],
    color: colors.green600,
  } as TextStyle,

  widgetScroll: {
    paddingHorizontal: 16,
    gap: spacing[12],
  } as ViewStyle,

  requestCard: {
    width: 210,
    backgroundColor: colors.white,
    borderRadius: radii.md,
    padding: spacing[16],
    gap: spacing[12],
    borderWidth: 1,
    borderColor: colors.gray100,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 1,
  } as ViewStyle,

  requestCardTop: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  } as ViewStyle,

  requestService: {
    fontSize: typography.sizes.md,
    fontWeight: typography.weights.semiBold as TextStyle['fontWeight'],
    color: colors.black,
  } as TextStyle,

  alertDot: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: colors.orange500,
  } as ViewStyle,

  responsePill: {
    alignSelf: 'flex-start',
    backgroundColor: colors.green50,
    borderRadius: radii.xl,
    paddingHorizontal: spacing[10],
    paddingVertical: spacing[4],
    borderWidth: 1,
    borderColor: colors.green400,
  } as ViewStyle,

  responsePillEmpty: {
    backgroundColor: colors.gray50,
    borderColor: colors.gray200,
  } as ViewStyle,

  responsePillUrgent: {
    backgroundColor: '#fff7ed',
    borderColor: '#fdba74',
  } as ViewStyle,

  responsePillTextUrgent: {
    color: '#c2410c',
  } as TextStyle,

  responsePillInProgress: {
    backgroundColor: '#eff6ff',
    borderColor: '#93c5fd',
  } as ViewStyle,

  responsePillTextInProgress: {
    color: '#1e40af',
  } as TextStyle,

  responsePillText: {
    fontSize: typography.sizes.xs,
    fontWeight: typography.weights.semiBold as TextStyle['fontWeight'],
    color: colors.green600,
  } as TextStyle,

  responsePillTextEmpty: {
    color: colors.gray400,
  } as TextStyle,

  actionNeeded: {
    fontSize: typography.sizes.xs,
    fontWeight: typography.weights.medium as TextStyle['fontWeight'],
    color: colors.orange500,
  } as TextStyle,

  requestCardFooter: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: spacing[2],
  } as ViewStyle,

  requestBudget: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.semiBold as TextStyle['fontWeight'],
    color: colors.black,
  } as TextStyle,

  requestTime: {
    fontSize: typography.sizes.xs,
    color: colors.gray400,
  } as TextStyle,

});

