// FILE: src/screens/shared/OnboardingWalkthroughScreen.tsx
import React, { useRef, useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Dimensions,
  NativeScrollEvent,
  NativeSyntheticEvent,
  ViewStyle,
  TextStyle,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, typography, spacing, radii } from '@/tokens/tokens';
import SearchIcon from '@/assets/icons/search.svg';
import ClassifyIcon from '@/assets/icons/classify_2_filled.svg';
import ChatIcon from '@/assets/icons/chat_3_ai_filled.svg';
import StarIcon from '@/assets/icons/star_fill.svg';
import BriefcaseIcon from '@/assets/icons/briefcase_fill.svg';
import NairaIcon from '@/assets/icons/currency_nigeria_2_filled.svg';
import TrendingUpIcon from '@/assets/icons/trending_up.svg';

interface Props {
  onComplete: () => void;
  role: 'consumer' | 'vendor';
}

interface Slide {
  Icon: React.ComponentType<{ width: number; height: number; color: string }>;
  title: string;
  body: string;
}

const CONSUMER_SLIDES: Slide[] = [
  {
    Icon: SearchIcon,
    title: 'Find any service',
    body: 'Browse 50+ categories or search for exactly what you need. From catering to solar energy.',
  },
  {
    Icon: ClassifyIcon,
    title: 'Request quotes in 4 steps',
    body: 'Describe your job, pick a date, set your budget, share your location. Done in under 2 minutes.',
  },
  {
    Icon: ChatIcon,
    title: 'Compare and choose',
    body: 'Verified vendors in your area send you quotes. Compare prices, ratings and reviews before deciding.',
  },
  {
    Icon: StarIcon,
    title: 'Rate and build trust',
    body: 'After the job, rate your vendor. Your reviews help others make better choices.',
  },
];

const VENDOR_SLIDES: Slide[] = [
  {
    Icon: BriefcaseIcon,
    title: 'List your business',
    body: 'Complete your business profile with photos, services, location and pricing in minutes.',
  },
  {
    Icon: ClassifyIcon,
    title: 'Get matched automatically',
    body: 'Customers in your category and area send quote requests. You get notified instantly.',
  },
  {
    Icon: NairaIcon,
    title: 'Send quotes, win jobs',
    body: 'Respond to matched RFQs with your price and timeline. Win jobs with competitive quotes.',
  },
  {
    Icon: TrendingUpIcon,
    title: 'Grow with insights',
    body: 'Track your response rate, earnings, and customer ratings. Improve and earn more.',
  },
];

const { width: SCREEN_WIDTH } = Dimensions.get('window');

export default function OnboardingWalkthroughScreen({ onComplete, role }: Props) {
  const insets = useSafeAreaInsets();
  const scrollRef = useRef<ScrollView>(null);
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = role === 'consumer' ? CONSUMER_SLIDES : VENDOR_SLIDES;
  const isLast = currentSlide === slides.length - 1;

  const handleNext = () => {
    if (isLast) {
      onComplete();
      return;
    }
    const next = currentSlide + 1;
    scrollRef.current?.scrollTo({ x: next * SCREEN_WIDTH, animated: true });
    setCurrentSlide(next);
  };

  const handleMomentumScrollEnd = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    const offsetX = e.nativeEvent.contentOffset.x;
    const index = Math.round(offsetX / SCREEN_WIDTH);
    setCurrentSlide(index);
  };

  return (
    <View
      style={[
        styles.screen,
        {
          paddingTop: insets.top,
          paddingBottom: insets.bottom,
        } as ViewStyle,
      ]}
    >
      {/* Skip button — positioned below safe area */}
      {!isLast && (
        <TouchableOpacity
          style={[styles.skipBtn, { top: insets.top + 10 }]}
          onPress={onComplete}
          activeOpacity={0.7}
          hitSlop={{ top: 8, bottom: 8, left: 12, right: 12 }}
        >
          <Text style={styles.skipText}>Skip</Text>
        </TouchableOpacity>
      )}

      {/* Progress dots */}
      <View style={styles.dotsRow}>
        {slides.map((_, i) => (
          <View
            key={i}
            style={[
              styles.dot,
              i === currentSlide ? styles.dotActive : styles.dotInactive,
            ]}
          />
        ))}
      </View>

      {/* Slides */}
      <ScrollView
        ref={scrollRef}
        horizontal
        pagingEnabled
        showsHorizontalScrollIndicator={false}
        scrollEventThrottle={16}
        onMomentumScrollEnd={handleMomentumScrollEnd}
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
      >
        {slides.map((slide, i) => (
          <View key={i} style={styles.slide}>
            {/* Icon */}
            <View style={styles.iconWrapper}>
              <slide.Icon width={64} height={64} color={colors.green500} />
            </View>

            {/* Title */}
            <Text style={styles.slideTitle}>{slide.title}</Text>

            {/* Body */}
            <Text style={styles.slideBody}>{slide.body}</Text>
          </View>
        ))}
      </ScrollView>

      {/* Bottom CTA */}
      <View style={styles.bottomSection}>
        <TouchableOpacity
          style={styles.nextBtn}
          onPress={handleNext}
          activeOpacity={0.85}
        >
          <Text style={styles.nextBtnText}>
            {isLast ? 'Get Started!' : 'Next →'}
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: colors.white,
  } as ViewStyle,

  skipBtn: {
    position: 'absolute' as ViewStyle['position'],
    right: spacing[20],
    zIndex: 10,
    paddingVertical: spacing[6],
    paddingHorizontal: spacing[12],
    backgroundColor: colors.gray50,
    borderRadius: radii.xl,
    borderWidth: 1,
    borderColor: colors.gray100,
  } as ViewStyle,

  skipText: {
    fontSize: typography.sizes.sm,
    color: colors.gray500,
    fontWeight: typography.weights.semiBold as TextStyle['fontWeight'],
  } as TextStyle,

  dotsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: spacing[8],
    marginTop: spacing[20],
    marginBottom: spacing[8],
  } as ViewStyle,

  dot: {
    width: 8,
    height: 8,
    borderRadius: 4,
  } as ViewStyle,

  dotActive: {
    backgroundColor: colors.green500,
    width: 24,
    borderRadius: 4,
  } as ViewStyle,

  dotInactive: {
    backgroundColor: colors.gray200,
  } as ViewStyle,

  scrollView: {
    flex: 1,
  } as ViewStyle,

  scrollContent: {
    alignItems: 'center' as ViewStyle['alignItems'],
  } as ViewStyle,

  slide: {
    width: SCREEN_WIDTH,
    flex: 1,
    alignItems: 'center' as ViewStyle['alignItems'],
    justifyContent: 'center' as ViewStyle['justifyContent'],
    paddingHorizontal: spacing[32],
    gap: spacing[24],
  } as ViewStyle,

  iconWrapper: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: colors.green50,
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  slideIcon: {
    fontSize: 56,
    textAlign: 'center' as TextStyle['textAlign'],
  } as TextStyle,

  slideTitle: {
    fontSize: typography.sizes['3xl'] ?? 30,
    fontWeight: typography.weights.bold as TextStyle['fontWeight'],
    color: colors.black,
    textAlign: 'center' as TextStyle['textAlign'],
    lineHeight: (typography.sizes['3xl'] ?? 30) * 1.2,
  } as TextStyle,

  slideBody: {
    fontSize: typography.sizes.lg,
    color: colors.gray500,
    textAlign: 'center' as TextStyle['textAlign'],
    lineHeight: typography.sizes.lg * 1.5,
    maxWidth: 300,
  } as TextStyle,

  bottomSection: {
    paddingHorizontal: spacing[24],
    paddingTop: spacing[16],
    paddingBottom: spacing[24],
  } as ViewStyle,

  nextBtn: {
    height: 52,
    backgroundColor: colors.green500,
    borderRadius: radii.xl,
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,

  nextBtnText: {
    fontSize: typography.sizes.lg,
    fontWeight: typography.weights.semiBold as TextStyle['fontWeight'],
    color: colors.white,
  } as TextStyle,
});
