import React from 'react';
import { NavigationContainer, CommonActions } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import SplashScreen from '@/screens/SplashScreen';
import OnboardingScreen from '@/screens/OnboardingScreen';
import RoleSelectorScreen from '@/screens/RoleSelectorScreen';
import SignUpScreen from '@/screens/SignUpScreen';
import LoginScreen from '@/screens/LoginScreen';
import HomeScreen from '@/screens/HomeScreen';
import CategoryScreen from '@/screens/CategoryScreen';
import RequestStep1Screen from '@/screens/request/RequestStep1Screen';
import RequestStep2Screen from '@/screens/request/RequestStep2Screen';
import RequestStep3Screen from '@/screens/request/RequestStep3Screen';
import RequestStep4Screen from '@/screens/request/RequestStep4Screen';
import VendorSignUpStep1Screen, { VendorStep1Data } from '@/screens/vendor/VendorSignUpStep1Screen';
import VendorSignUpStep2Screen from '@/screens/vendor/VendorSignUpStep2Screen';
import VendorResponseDetailScreen from '@/screens/vendor/VendorResponseDetailScreen';
import JobDetailScreen from '@/screens/vendor/JobDetailScreen';
import VendorDashboardScreen from '@/screens/vendor/VendorDashboardScreen';
import BusinessListingStep1Screen from '@/screens/vendor/BusinessListingStep1Screen';
import BusinessListingStep2Screen from '@/screens/vendor/BusinessListingStep2Screen';
import BusinessListingStep3Screen from '@/screens/vendor/BusinessListingStep3Screen';
import BusinessListingStep4Screen from '@/screens/vendor/BusinessListingStep4Screen';
import BusinessListingStep5Screen from '@/screens/vendor/BusinessListingStep5Screen';
import SubscriptionPlansScreen from '@/screens/vendor/SubscriptionPlansScreen';
import PaymentScreen from '@/screens/vendor/PaymentScreen';
import PaymentSuccessScreen from '@/screens/vendor/PaymentSuccessScreen';
import RFQListScreen from '@/screens/vendor/RFQListScreen';
import RFQHubScreen from '@/screens/vendor/RFQHubScreen';
import RFQDetailScreen from '@/screens/vendor/RFQDetailScreen';
import RespondToRFQScreen from '@/screens/vendor/RespondToRFQScreen';
import VerificationScreen from '@/screens/vendor/VerificationScreen';
import RequestSubmittedScreen from '@/screens/shared/RequestSubmittedScreen';
import NotificationsScreen from '@/screens/shared/NotificationsScreen';
import ProfileSettingsScreen from '@/screens/shared/ProfileSettingsScreen';
import ReferralScreen from '@/screens/shared/ReferralScreen';
import PasswordResetScreen from '@/screens/shared/PasswordResetScreen';
import ConsumerQuotesScreen from '@/screens/consumer/ConsumerQuotesScreen';
import ConsumerResponsesScreen from '@/screens/consumer/ConsumerResponsesScreen';
import ConsumerRequestDetailScreen from '@/screens/consumer/ConsumerRequestDetailScreen';
import ConsumerProfileSetupScreen from '@/screens/consumer/ConsumerProfileSetupScreen';
import VendorPublicProfileScreen from '@/screens/consumer/VendorPublicProfileScreen';
import QuoteComparisonScreen from '@/screens/consumer/QuoteComparisonScreen';
import JobCompletionScreen from '@/screens/consumer/JobCompletionScreen';
import RateVendorScreen from '@/screens/consumer/RateVendorScreen';
import SavedVendorsScreen from '@/screens/consumer/SavedVendorsScreen';
import SearchVendorsScreen from '@/screens/consumer/SearchVendorsScreen';
import ReportDisputeScreen from '@/screens/consumer/ReportDisputeScreen';
import CompletedJobsScreen from '@/screens/consumer/CompletedJobsScreen';
import VendorResponsesScreen from '@/screens/vendor/VendorResponsesScreen';
import VendorProfilePreviewScreen from '@/screens/vendor/VendorProfilePreviewScreen';
import VendorProfileScreen from '@/screens/vendor/VendorProfileScreen';
import JobBoardScreen from '@/screens/vendor/JobBoardScreen';
import EarningsDashboardScreen from '@/screens/vendor/EarningsDashboardScreen';
import PortfolioScreen from '@/screens/vendor/PortfolioScreen';
import SubscriptionManagementScreen from '@/screens/vendor/SubscriptionManagementScreen';
import ReviewsScreen from '@/screens/vendor/ReviewsScreen';
import PricingScreen from '@/screens/vendor/PricingScreen';
import AvailabilityScreen from '@/screens/vendor/AvailabilityScreen';
import PerformanceAnalyticsScreen from '@/screens/vendor/PerformanceAnalyticsScreen';
import BusinessHoursScreen from '@/screens/vendor/BusinessHoursScreen';
import InvoiceScreen from '@/screens/vendor/InvoiceScreen';
import ChatListScreen from '@/screens/shared/ChatListScreen';
import VendorConversationsScreen from '@/screens/vendor/VendorConversationsScreen';
import ChatScreen from '@/screens/shared/ChatScreen';
import OnboardingWalkthroughScreen from '@/screens/shared/OnboardingWalkthroughScreen';
import CreditsScreen from '@/screens/vendor/CreditsScreen';
import BuyCreditsScreen from '@/screens/vendor/BuyCreditsScreen';
import FeaturedListingScreen from '@/screens/vendor/FeaturedListingScreen';
import ExpeditedVerificationScreen from '@/screens/vendor/ExpeditedVerificationScreen';
import AnnualPlanScreen from '@/screens/vendor/AnnualPlanScreen';
import TrainingCatalogScreen from '@/screens/vendor/TrainingCatalogScreen';
import CourseDetailScreen from '@/screens/vendor/CourseDetailScreen';
import CertificationBadgesScreen from '@/screens/vendor/CertificationBadgesScreen';
import CorporateSignUpScreen from '@/screens/corporate/CorporateSignUpScreen';
import CorporateDashboardScreen from '@/screens/corporate/CorporateDashboardScreen';
import VendorWelcomeScreen from '@/screens/vendor/VendorWelcomeScreen';
import SelectBusinessScreen from '@/screens/vendor/SelectBusinessScreen';
import EscrowPaymentScreen from '@/screens/consumer/EscrowPaymentScreen';
import GuaranteeScreen from '@/screens/consumer/GuaranteeScreen';
import ConvenienceFeeScreen from '@/screens/consumer/ConvenienceFeeScreen';
import PaymentMethodScreen from '@/screens/consumer/PaymentMethodScreen';
import SuccessScreen from '@/screens/shared/SuccessScreen';
import { useRequestStore } from '@/store/useRequestStore';
import { useConsumerRequestsStore } from '@/store/useConsumerRequestsStore';
import { useVendorStore, getActiveBusiness, getNextIncompleteStepFor } from '@/store/useVendorStore';
import { useConsumerStore } from '@/store/useConsumerStore';
import { useCreditsStore } from '@/store/useCreditsStore';

import BgCaterer from '@/assets/images/cat_bg_caterer.svg';
import HandshakeIcon from '@/assets/icons/handshake.svg';

export type RootStackParamList = {
  Splash: undefined;
  Onboarding: undefined;
  RoleSelector: undefined;
  SignUp: undefined;
  Login: undefined;
  Home: undefined;
  Category: { name: string };
  RequestStep1: { serviceName: string };
  RequestStep2: undefined;
  RequestStep3: undefined;
  RequestStep4: undefined;
  RequestSubmitted: { serviceName: string };
  VendorSignUpStep1: undefined;
  VendorSignUpStep2: { userData: VendorStep1Data };
  VendorDashboard: { firstName: string; skippedVerification: boolean };
  SelectBusiness: undefined;
  VendorWelcome: { firstName: string; verifyByDate?: string; alreadyVerified?: boolean; fromPlanPayment?: boolean };
  BusinessListingStep1: undefined;
  BusinessListingStep2: undefined;
  BusinessListingStep3: undefined;
  BusinessListingStep4: undefined;
  BusinessListingStep5: undefined;
  SubscriptionPlans: { fromOnboarding?: boolean } | undefined;
  Payment: { planId: string; planName: string; planPrice: string; fromOnboarding?: boolean };
  PaymentSuccess: { planName: string; fromOnboarding?: boolean };
  RFQList: undefined;
  RFQHub: { initialTab?: 'Opportunities' | 'My Quotes' | 'Jobs' } | undefined;
  RFQDetail: { rfqId: string };
  RespondToRFQ: { rfqId: string };
  VendorResponseDetail: { responseId: string };
  JobDetail: { jobId: string };
  VerificationStatus: undefined;
  VendorConversations: undefined;
  Notifications: undefined;
  ProfileSettings: undefined;
  ConsumerReferral: undefined;
  VendorReferral: undefined;
  PasswordReset: undefined;
  ConsumerQuotes: undefined;
  ConsumerResponses: undefined;
  ConsumerRequestDetail: { requestId: string };
  ConsumerProfileSetup: undefined;
  VendorResponses: undefined;
  VendorProfilePreview: undefined;
  VendorProfile: undefined;
  VendorPublicProfile: { vendorId: string };
  QuoteComparison: { requestId: string; serviceName: string };
  JobCompletion: { jobId: string; vendorName: string; serviceName: string };
  RateVendor: { jobId: string; vendorId: string; vendorName: string; serviceName: string };
  SavedVendors: undefined;
  SearchVendors: undefined;
  ReportDispute: { jobId: string; vendorName: string; serviceName: string };
  CompletedJobs: undefined;
  JobBoard: undefined;
  EarningsDashboard: undefined;
  Portfolio: undefined;
  SubscriptionManagement: undefined;
  VendorReviews: undefined;
  Pricing: undefined;
  Availability: undefined;
  PerformanceAnalytics: undefined;
  BusinessHours: undefined;
  Invoice: { jobId: string; consumerName: string; serviceName: string; amount: string };
  ChatList: undefined;
  ChatConversation: { conversationId: string; otherPersonName: string; serviceName: string; rfqContext?: { service: string; amount: string; customer: string } };
  OnboardingWalkthrough: { role: 'consumer' | 'vendor' };
  Credits: undefined;
  BuyCredits: undefined;
  FeaturedListing: undefined;
  ExpeditedVerification: undefined;
  AnnualPlan: { planId: string; planName: string; monthlyPrice: string; fromOnboarding?: boolean };
  TrainingCatalog: undefined;
  CourseDetail: { courseId: string };
  CertificationBadges: undefined;
  CorporateSignUp: undefined;
  CorporateDashboard: undefined;
  EscrowPayment: { jobId: string; vendorName: string; serviceName: string; amount: string };
  Guarantee: { jobId: string; vendorName: string; serviceName: string; jobAmount: string };
  ConvenienceFee: undefined;
  PaymentMethod: { responseId: string; vendorName: string; serviceName: string; amount: string };
  CashBookingConfirmed: { vendorName: string; serviceName: string };
  ReviewSuccess: { vendorName: string; serviceName: string };
};

const Stack = createNativeStackNavigator<RootStackParamList>();

const heroAgriculture = require('@/assets/images/cat_agriculture.png');
const heroCaterer = require('@/assets/images/cat_caterer.png');

type SvgType = React.ComponentType<{ width?: number; height?: number }>;

interface CategoryConfig {
  title: string;
  description: string;
  heroImage: any;
  BgDecoration?: SvgType;
  descriptionColor?: string;
  options: { label: string }[];
}

const CATEGORY_CONFIGS: Record<string, CategoryConfig> = {
  Agriculture: {
    title: 'Agriculture',
    description:
      'Agriculture is the science or practice of farming, including cultivation of the soil for the growing of crops and rearing of animals to provide food, wool and other products.',
    heroImage: heroAgriculture,
    BgDecoration: BgCaterer as SvgType,
    descriptionColor: '#858d9d',
    options: [
      { label: 'Agricultural Association' },
      { label: 'Agricultural Services' },
      { label: "Farmers' Cooperative" },
      { label: 'Crop Production Support' },
      { label: 'Irrigation Network' },
      { label: 'Water Management' },
      { label: 'Organic Growers Guild' },
      { label: 'Sustainable Farming' },
    ],
  },
  Caterer: {
    title: 'Caterer',
    description:
      'Professional catering services for all occasions, providing delicious food and exceptional service for events, corporate functions, weddings and more.',
    heroImage: heroCaterer,
    BgDecoration: BgCaterer as SvgType,
    descriptionColor: '#667085',
    options: [
      { label: 'Food' },
      { label: 'Dinner' },
      { label: 'Breakfast' },
      { label: "Farmers' Cooperative" },
      { label: 'Crop Production Support' },
      { label: 'Irrigation Network' },
      { label: 'Water Management' },
      { label: 'Organic Growers Guild' },
      { label: 'Sustainable Farming' },
    ],
  },
  'Computer Repairer': {
    title: 'Computer Repairer',
    description:
      'Expert computer repair and maintenance services for laptops, desktops and other devices. Fast, reliable and affordable solutions for all your tech issues.',
    heroImage: require('@/assets/images/proj_computer_repairer.png'),
    BgDecoration: BgCaterer as SvgType,
    options: [
      { label: 'Laptop Repair' },
      { label: 'Desktop Repair' },
      { label: 'Screen Replacement' },
      { label: 'Data Recovery' },
      { label: 'Virus Removal' },
      { label: 'Hardware Upgrade' },
      { label: 'Software Installation' },
      { label: 'Network Setup' },
    ],
  },
  'Courier Services': {
    title: 'Courier Services',
    description:
      'Reliable courier and delivery services across the country. We ensure your packages and documents are delivered safely, on time, every time.',
    heroImage: require('@/assets/images/proj_courier.png'),
    BgDecoration: BgCaterer as SvgType,
    options: [
      { label: 'Same Day Delivery' },
      { label: 'Next Day Delivery' },
      { label: 'Express Delivery' },
      { label: 'International Shipping' },
      { label: 'Document Delivery' },
      { label: 'Package Delivery' },
      { label: 'Bulk Shipment' },
      { label: 'Refrigerated Delivery' },
    ],
  },
  'Event Planner': {
    title: 'Event Planner',
    description:
      'Professional event planning services for weddings, corporate events, birthdays and more. Let us transform your vision into an unforgettable experience.',
    heroImage: require('@/assets/images/proj_event_planner.png'),
    BgDecoration: BgCaterer as SvgType,
    options: [
      { label: 'Wedding Planning' },
      { label: 'Corporate Events' },
      { label: 'Birthday Parties' },
      { label: 'Conference & Summit' },
      { label: 'Product Launch' },
      { label: 'Anniversary Celebration' },
      { label: 'Decoration Setup' },
      { label: 'Entertainment Booking' },
    ],
  },
  'Fashion & Beauty': {
    title: 'Fashion & Beauty',
    description:
      'Fashion and beauty services tailored to bring out your best look. From hair styling to fashion design, we cover all your style needs.',
    heroImage: require('@/assets/images/proj_fashion.png'),
    BgDecoration: BgCaterer as SvgType,
    options: [
      { label: 'Hair Styling' },
      { label: 'Makeup Artist' },
      { label: 'Fashion Design' },
      { label: 'Tailoring & Alterations' },
      { label: 'Braiding & Locs' },
      { label: 'Nail Art' },
      { label: 'Skincare' },
      { label: 'Bridal Beauty' },
    ],
  },
  Plumbing: {
    title: 'Plumbing',
    description:
      'Professional plumbing services for residential and commercial properties. From pipe repairs to full bathroom fittings, we handle it all.',
    heroImage: require('@/assets/images/proj_plumbing.png'),
    BgDecoration: BgCaterer as SvgType,
    options: [
      { label: 'Pipe Repair' },
      { label: 'Drain Cleaning' },
      { label: 'Water Heater Install' },
      { label: 'Toilet Installation' },
      { label: 'Leak Detection' },
      { label: 'Bathroom Fitting' },
      { label: 'Borehole Drilling' },
      { label: 'Water Tank Installation' },
    ],
  },
  'Cooking Gas(LPG)': {
    title: 'Cooking Gas (LPG)',
    description:
      'Reliable supply and delivery of LPG cooking gas in various cylinder sizes. Safe, convenient and affordable gas solutions for homes and businesses.',
    heroImage: require('@/assets/images/proj_cooking_gas.png'),
    BgDecoration: BgCaterer as SvgType,
    options: [
      { label: '3kg Cylinder' },
      { label: '6kg Cylinder' },
      { label: '12.5kg Cylinder' },
      { label: '50kg Cylinder' },
      { label: 'Gas Refill Only' },
      { label: 'New Cylinder + Gas' },
      { label: 'Gas Hose & Regulator' },
      { label: 'Bulk LPG Supply' },
    ],
  },
  'Engine Oil and Lubricants': {
    title: 'Engine Oil & Lubricants',
    description:
      'Quality engine oils and lubricants for all vehicle types. We supply genuine products that protect your engine and extend vehicle life.',
    heroImage: require('@/assets/images/proj_engine_oil.png'),
    BgDecoration: BgCaterer as SvgType,
    options: [
      { label: 'Engine Oil Change' },
      { label: 'Lubricant Supply' },
      { label: 'Oil Filter Replacement' },
      { label: 'Transmission Oil' },
      { label: 'Brake Fluid' },
      { label: 'Coolant' },
      { label: 'Gear Oil' },
      { label: 'Bulk Supply' },
    ],
  },
  'Power Generator Vendors and Repairs': {
    title: 'Power Generator',
    description:
      'Generator supply, installation, servicing and repair for all brands and capacities. Keep your power running with our expert generator services.',
    heroImage: require('@/assets/images/proj_generator.png'),
    BgDecoration: BgCaterer as SvgType,
    options: [
      { label: 'Generator Repair' },
      { label: 'Generator Supply' },
      { label: 'Service & Maintenance' },
      { label: 'Inverter System' },
      { label: 'Solar Backup Integration' },
      { label: 'Automatic Transfer Switch' },
      { label: 'Genuine Spare Parts' },
      { label: 'Annual Service Contract' },
    ],
  },
  'Solar Energy': {
    title: 'Solar Energy',
    description:
      'Sustainable solar energy solutions for homes and businesses. Reduce your electricity bills and enjoy uninterrupted power supply with clean energy.',
    heroImage: require('@/assets/images/proj_solar.png'),
    BgDecoration: BgCaterer as SvgType,
    options: [
      { label: 'Solar Panel Installation' },
      { label: 'Solar Panel Supply' },
      { label: 'Inverter Installation' },
      { label: 'Battery Supply' },
      { label: 'System Maintenance' },
      { label: 'Consultation' },
      { label: 'Hybrid Solar System' },
      { label: 'Solar Water Heater' },
    ],
  },
  'Waste Management': {
    title: 'Waste Management',
    description:
      'Comprehensive waste management and disposal services for households, businesses and industries. A cleaner environment for a better future.',
    heroImage: require('@/assets/images/proj_waste.png'),
    BgDecoration: BgCaterer as SvgType,
    options: [
      { label: 'Household Waste Pickup' },
      { label: 'Commercial Waste' },
      { label: 'Recycling Services' },
      { label: 'Hazardous Waste' },
      { label: 'Skip Hire' },
      { label: 'Medical Waste' },
      { label: 'Construction Debris' },
      { label: 'Bulk Waste Removal' },
    ],
  },
};

function getCategoryConfig(name: string): CategoryConfig {
  if (CATEGORY_CONFIGS[name]) return CATEGORY_CONFIGS[name];
  const key = Object.keys(CATEGORY_CONFIGS).find(
    (k) => k.toLowerCase().includes(name.toLowerCase()) || name.toLowerCase().includes(k.toLowerCase())
  );
  if (key) return CATEGORY_CONFIGS[key];
  return {
    title: name,
    description: `Professional ${name.toLowerCase()} services tailored to your needs. Request a quote and connect with skilled providers near you.`,
    heroImage: require('@/assets/images/proj_caterer.png'),
    options: [
      { label: 'Standard Service' },
      { label: 'Premium Service' },
      { label: 'Express Service' },
      { label: 'Consultation Only' },
    ],
  };
}

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }} initialRouteName="Splash">

        {/* ── Onboarding ── */}
        <Stack.Screen name="Splash">
          {({ navigation }) => (
            <SplashScreen onFinish={() => navigation.replace('Onboarding')} />
          )}
        </Stack.Screen>

        <Stack.Screen name="Onboarding">
          {({ navigation }) => (
            <OnboardingScreen
              onLogin={() => navigation.navigate('Login')}
              onSignUp={() => navigation.navigate('RoleSelector')}
              onGuest={() => navigation.navigate('Home')}
            />
          )}
        </Stack.Screen>

        <Stack.Screen name="RoleSelector">
          {({ navigation }) => (
            <RoleSelectorScreen
              onSelectConsumer={() => navigation.navigate('SignUp')}
              onSelectVendor={() => navigation.navigate('VendorSignUpStep1')}
              onLogin={() => navigation.navigate('Login')}
              onBack={() => navigation.goBack()}
            />
          )}
        </Stack.Screen>

        <Stack.Screen name="SignUp">
          {({ navigation }) => (
            <SignUpScreen
              onBack={() => navigation.goBack()}
              onGetStarted={() => {
                navigation.navigate('OnboardingWalkthrough', { role: 'consumer' });
              }}
            />
          )}
        </Stack.Screen>

        <Stack.Screen name="Login">
          {({ navigation }) => (
            <LoginScreen
              onBack={() => navigation.goBack()}
              onConsumerLogin={() => navigation.navigate('Home')}
              onVendorLogin={() => {
                const store = useVendorStore.getState();
                const activeBiz = getActiveBusiness();
                if (activeBiz && !activeBiz.verificationDeadline) {
                  const d = new Date();
                  d.setDate(d.getDate() + 14);
                  store.setVerificationDeadline(d.toISOString());
                }
                if (store.businesses.length > 1) {
                  navigation.dispatch(CommonActions.reset({ index: 0, routes: [{ name: 'SelectBusiness' }] }));
                } else {
                  navigation.dispatch(CommonActions.reset({
                    index: 0,
                    routes: [{ name: 'VendorDashboard', params: { firstName: store.firstName || '', skippedVerification: false } }],
                  }));
                }
              }}
              onContinueGuest={() => navigation.navigate('Home')}
              onForgotPassword={() => navigation.navigate('PasswordReset')}
            />
          )}
        </Stack.Screen>

        {/* ── Consumer Home ── */}
        <Stack.Screen name="Home">
          {({ navigation }) => (
            <HomeScreen
              onCategoryPress={(label) => navigation.navigate('Category', { name: label })}
              onProjectPress={(label) => navigation.navigate('Category', { name: label })}
              onNotificationsPress={() => navigation.navigate('Notifications')}
              onRequestPress={(requestId) => navigation.navigate('ConsumerRequestDetail', { requestId })}
              onPostRequest={() => navigation.navigate('ConsumerQuotes')}
              onOpenChat={() => navigation.navigate('ChatList')}
              onTabPress={(tab) => {
                if (tab === 'Quotes') navigation.navigate('ConsumerQuotes');
                else if (tab === 'Responses') navigation.navigate('ConsumerResponses');
                else if (tab === 'Profile') navigation.navigate('ProfileSettings');
              }}
            />
          )}
        </Stack.Screen>

        <Stack.Screen name="ConsumerQuotes">
          {({ navigation }) => (
            <ConsumerQuotesScreen
              onTabPress={(tab) => {
                if (tab === 'Home') navigation.navigate('Home');
                else if (tab === 'Responses') navigation.navigate('ConsumerResponses');
                else if (tab === 'Profile') navigation.navigate('ProfileSettings');
                else if (tab === 'Quotes') navigation.navigate('ConsumerQuotes');
              }}
              onSelectRequest={(requestId) => navigation.navigate('ConsumerRequestDetail', { requestId })}
              onConfirmComplete={(requestId, vendorName, serviceName) =>
                navigation.navigate('JobCompletion', { jobId: requestId, vendorName, serviceName })
              }
              onRateVendor={(requestId, vendorName, serviceName) =>
                navigation.navigate('RateVendor', { jobId: requestId, vendorId: 'v1', vendorName, serviceName })
              }
              onRebook={(vendorName) =>
                navigation.navigate('VendorPublicProfile', { vendorId: 'v1' })
              }
              onNewRequest={() => navigation.navigate('Home')}
            />
          )}
        </Stack.Screen>

        <Stack.Screen name="ConsumerRequestDetail">
          {({ navigation, route }) => (
            <ConsumerRequestDetailScreen
              requestId={route.params.requestId}
              onBack={() => navigation.goBack()}
              onAcceptQuote={(responseId, vendorName, amount, serviceName) => {
                useConsumerRequestsStore.getState().acceptResponse(route.params.requestId, responseId);
                navigation.navigate('PaymentMethod', { responseId, vendorName, serviceName, amount });
              }}
              onConfirmComplete={(jobId, vendorName, serviceName) => {
                navigation.navigate('JobCompletion', { jobId, vendorName, serviceName });
              }}
              onViewVendorProfile={(vendorId) => navigation.navigate('VendorPublicProfile', { vendorId })}
              onChatVendor={(vendorId) => navigation.navigate('ChatConversation', { conversationId: `chat_${vendorId}`, otherPersonName: vendorId, serviceName: 'General' })}
            />
          )}
        </Stack.Screen>

        <Stack.Screen name="ConsumerResponses">
          {({ navigation }) => (
            <ConsumerResponsesScreen
              onTabPress={(tab) => {
                if (tab === 'Home') navigation.navigate('Home');
                else if (tab === 'Quotes') navigation.navigate('ConsumerQuotes');
                else if (tab === 'Profile') navigation.navigate('ProfileSettings');
                else if (tab === 'Responses') navigation.navigate('ConsumerResponses');
              }}
              onAcceptResponse={(requestId, responseId, vendorName, serviceName, amount) => {
                useConsumerRequestsStore.getState().acceptResponse(requestId, responseId);
                navigation.navigate('PaymentMethod', { responseId, vendorName, serviceName, amount });
              }}
              onViewVendorProfile={(vendorId) => navigation.navigate('VendorPublicProfile', { vendorId })}
              onChatVendor={(vendorId) => navigation.navigate('ChatConversation', { conversationId: `chat_${vendorId}`, otherPersonName: vendorId, serviceName: 'General' })}
            />
          )}
        </Stack.Screen>

        {/* ── Category & Request Flow ── */}
        <Stack.Screen name="Category">
          {({ navigation, route }) => {
            const config = getCategoryConfig(route.params.name);
            return (
              <CategoryScreen
                {...config}
                onBack={() => navigation.goBack()}
                onOptionPress={(option) => {
                  useRequestStore.getState().setServiceName(option);
                  navigation.navigate('RequestStep1', { serviceName: option });
                }}
              />
            );
          }}
        </Stack.Screen>

        <Stack.Screen name="RequestStep1">
          {({ navigation, route }) => (
            <RequestStep1Screen
              serviceName={route.params.serviceName}
              onBack={() => navigation.goBack()}
              onContinue={(desc) => {
                useRequestStore.getState().setDescription(desc);
                navigation.navigate('RequestStep2');
              }}
            />
          )}
        </Stack.Screen>

        <Stack.Screen name="RequestStep2">
          {({ navigation }) => {
            const serviceName = useRequestStore.getState().data.serviceName;
            return (
              <RequestStep2Screen
                serviceName={serviceName}
                onBack={() => navigation.goBack()}
                onContinue={(data) => {
                  useRequestStore.getState().setDateTime(data);
                  navigation.navigate('RequestStep3');
                }}
              />
            );
          }}
        </Stack.Screen>

        <Stack.Screen name="RequestStep3">
          {({ navigation }) => {
            const serviceName = useRequestStore.getState().data.serviceName;
            return (
              <RequestStep3Screen
                serviceName={serviceName}
                onBack={() => navigation.goBack()}
                onContinue={(budget) => {
                  useRequestStore.getState().setBudget(budget);
                  navigation.navigate('RequestStep4');
                }}
              />
            );
          }}
        </Stack.Screen>

        <Stack.Screen name="RequestStep4">
          {({ navigation }) => {
            const serviceName = useRequestStore.getState().data.serviceName;
            return (
              <RequestStep4Screen
                serviceName={serviceName}
                onBack={() => navigation.goBack()}
                onContinue={(location) => {
                  useRequestStore.getState().setLocation(location);
                  const draft = useRequestStore.getState().data;
                  const dateTime = draft.startDate && draft.startTime
                    ? `${draft.startDate}${draft.endDate && draft.endDate !== draft.startDate ? ` – ${draft.endDate}` : ''} · ${draft.startTime}${draft.endTime ? ` – ${draft.endTime}` : ''}`
                    : 'Flexible';
                  useConsumerRequestsStore.getState().addRequest({
                    serviceName: draft.serviceName ?? serviceName ?? '',
                    description: draft.description ?? '',
                    budget: draft.budget ?? 'Not specified',
                    location,
                    dateTime,
                  });
                  useRequestStore.getState().reset();
                  navigation.navigate('RequestSubmitted', { serviceName });
                }}
              />
            );
          }}
        </Stack.Screen>

        <Stack.Screen name="RequestSubmitted">
          {({ navigation, route }) => (
            <RequestSubmittedScreen
              serviceName={route.params.serviceName}
              onDone={() => navigation.navigate('Home')}
              onViewQuotes={() => navigation.navigate('ConsumerQuotes')}
            />
          )}
        </Stack.Screen>

        {/* ── Vendor Sign-Up ── */}
        <Stack.Screen name="VendorSignUpStep1">
          {({ navigation }) => (
            <VendorSignUpStep1Screen
              onBack={() => navigation.goBack()}
              onContinue={(userData) => {
                useVendorStore.getState().setFirstName(userData.firstName);
                useVendorStore.getState().setOnboarding(true);
                useVendorStore.getState().addBusiness();
                navigation.navigate('SubscriptionPlans', { fromOnboarding: true });
              }}
            />
          )}
        </Stack.Screen>

        <Stack.Screen name="VendorSignUpStep2">
          {({ navigation, route }) => (
            <VendorSignUpStep2Screen
              userData={route.params.userData}
              onBack={() => navigation.goBack()}
              onComplete={(data) => {
                const deadline = new Date();
                deadline.setDate(deadline.getDate() + 14);
                useVendorStore.getState().setVerificationDeadline(deadline.toISOString());
                useVendorStore.getState().setFirstName(data.firstName);
                const verifyByDate = deadline.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
                const autoVerified = !data.skipped && !data.cacDocument && !!data.rcNumber;
                if (autoVerified) {
                  useVendorStore.getState().setVerificationStatus('verified');
                }
                navigation.replace('VendorWelcome', { firstName: data.firstName, verifyByDate, alreadyVerified: autoVerified });
              }}
            />
          )}
        </Stack.Screen>

        <Stack.Screen name="VendorWelcome">
          {({ navigation, route }) => (
            <VendorWelcomeScreen
              firstName={route.params.firstName}
              verifyByDate={route.params.verifyByDate}
              alreadyVerified={route.params.alreadyVerified}
              fromPlanPayment={route.params.fromPlanPayment}
              onSetUpProfile={() => {
                const store = useVendorStore.getState();
                store.setOnboarding(false);
                const activeBiz = getActiveBusiness();
                if (activeBiz && !activeBiz.verificationDeadline) {
                  const d = new Date(); d.setDate(d.getDate() + 14);
                  store.setVerificationDeadline(d.toISOString());
                }
                navigation.dispatch(CommonActions.reset({
                  index: 1,
                  routes: [
                    { name: 'VendorDashboard', params: { firstName: route.params.firstName, skippedVerification: false } },
                    { name: 'BusinessListingStep1' },
                  ],
                }));
              }}
              onSkipToDashboard={() => {
                const store = useVendorStore.getState();
                store.setOnboarding(false);
                const activeBiz = getActiveBusiness();
                if (activeBiz && !activeBiz.verificationDeadline) {
                  const d = new Date(); d.setDate(d.getDate() + 14);
                  store.setVerificationDeadline(d.toISOString());
                }
                navigation.dispatch(CommonActions.reset({
                  index: 0,
                  routes: [{ name: 'VendorDashboard', params: { firstName: route.params.firstName, skippedVerification: false } }],
                }));
              }}
            />
          )}
        </Stack.Screen>

        <Stack.Screen name="SelectBusiness">
          {({ navigation }) => (
            <SelectBusinessScreen
              onSelect={(id) => {
                useVendorStore.getState().switchBusiness(id);
                navigation.dispatch(CommonActions.reset({
                  index: 0,
                  routes: [{ name: 'VendorDashboard', params: { firstName: useVendorStore.getState().firstName || '', skippedVerification: false } }],
                }));
              }}
            />
          )}
        </Stack.Screen>

        {/* ── Vendor Dashboard ── */}
        <Stack.Screen name="VendorDashboard">
          {({ navigation, route }) => (
            <VendorDashboardScreen
              firstName={route.params.firstName}
              skippedVerification={route.params.skippedVerification}
              onCompleteProfile={() => navigation.navigate('BusinessListingStep1')}
              onVerifyNow={() => navigation.navigate('VerificationStatus')}
              onChoosePlan={() => navigation.navigate('SubscriptionPlans')}
              onViewRFQs={() => navigation.navigate('RFQHub')}
              onNotificationsPress={() => navigation.navigate('Notifications')}
              onMessagesPress={() => navigation.navigate('VendorConversations')}
              onViewMyProfile={() => navigation.navigate('VendorProfilePreview')}
              onProfilePress={() => navigation.navigate('VendorProfile')}
              onEditProfile={() => {
                const active = useVendorStore.getState().businesses.find(
                  (b) => b.id === useVendorStore.getState().activeBusinessId
                );
                const nextStep = getNextIncompleteStepFor(active);
                const screen = `BusinessListingStep${nextStep}` as keyof typeof navigation.navigate;
                navigation.navigate(screen as any);
              }}
              onTabPress={(tab: string) => {
                if (tab === 'Business') navigation.navigate('BusinessListingStep1');
                else if (tab === 'RFQs') navigation.navigate('RFQHub');
                else if (tab === 'Plans') navigation.navigate('SubscriptionPlans');
              }}
            />
          )}
        </Stack.Screen>

        {/* ── Business Listing Flow ── */}
        <Stack.Screen name="BusinessListingStep1">
          {({ navigation }) => (
            <BusinessListingStep1Screen
              onBack={() => navigation.goBack()}
              onContinue={() => navigation.navigate('BusinessListingStep2')}
            />
          )}
        </Stack.Screen>

        <Stack.Screen name="BusinessListingStep2">
          {({ navigation }) => (
            <BusinessListingStep2Screen
              onBack={() => navigation.goBack()}
              onContinue={() => navigation.navigate('BusinessListingStep3')}
            />
          )}
        </Stack.Screen>

        <Stack.Screen name="BusinessListingStep3">
          {({ navigation }) => (
            <BusinessListingStep3Screen
              onBack={() => navigation.goBack()}
              onContinue={() => navigation.navigate('BusinessListingStep4')}
            />
          )}
        </Stack.Screen>

        <Stack.Screen name="BusinessListingStep4">
          {({ navigation }) => (
            <BusinessListingStep4Screen
              onBack={() => navigation.goBack()}
              onContinue={() => navigation.navigate('BusinessListingStep5')}
            />
          )}
        </Stack.Screen>

        <Stack.Screen name="BusinessListingStep5">
          {({ navigation }) => (
            <BusinessListingStep5Screen
              onBack={() => navigation.goBack()}
              onContinue={() => navigation.navigate('VendorDashboard', { firstName: useVendorStore.getState().firstName, skippedVerification: false })}
              onPreviewProfile={() => navigation.navigate('VendorProfilePreview')}
            />
          )}
        </Stack.Screen>

        {/* ── Subscription & Payment ── */}
        <Stack.Screen name="SubscriptionPlans">
          {({ navigation, route }) => {
            const fromOnboarding = route.params?.fromOnboarding ?? false;
            return (
              <SubscriptionPlansScreen
                onBack={() => {
                  if (fromOnboarding) {
                    navigation.goBack();
                  } else {
                    navigation.navigate('VendorDashboard', { firstName: useVendorStore.getState().firstName, skippedVerification: false });
                  }
                }}
                onSelectPlan={(planId, planName, planPrice) =>
                  navigation.navigate('Payment', { planId, planName, planPrice, fromOnboarding })
                }
                onSelectAnnualPlan={(planId, planName, monthlyPrice) =>
                  navigation.navigate('AnnualPlan', { planId, planName, monthlyPrice, fromOnboarding })
                }
              />
            );
          }}
        </Stack.Screen>

        <Stack.Screen name="Payment">
          {({ navigation, route }) => (
            <PaymentScreen
              planId={route.params.planId}
              planName={route.params.planName}
              planPrice={route.params.planPrice}
              onBack={() => navigation.goBack()}
              onSuccess={() => {
                useVendorStore.getState().setPlan(route.params.planId as any, route.params.planName);
                navigation.replace('PaymentSuccess', { planName: route.params.planName, fromOnboarding: route.params.fromOnboarding });
              }}
            />
          )}
        </Stack.Screen>

        <Stack.Screen name="PaymentSuccess">
          {({ navigation, route }) => {
            const fromOnboarding = route.params.fromOnboarding ?? false;
            const { firstName } = useVendorStore.getState();
            return (
              <PaymentSuccessScreen
                planName={route.params.planName}
                onDone={() => {
                  if (fromOnboarding) {
                    useVendorStore.getState().setOnboarding(false);
                    navigation.replace('VendorWelcome', { firstName, fromPlanPayment: true });
                  } else {
                    navigation.navigate('VendorDashboard', { firstName, skippedVerification: false });
                  }
                }}
                onGoToProfile={() => {
                  if (fromOnboarding) {
                    useVendorStore.getState().setOnboarding(false);
                    navigation.replace('VendorWelcome', { firstName, fromPlanPayment: true });
                  } else {
                    navigation.navigate('BusinessListingStep1');
                  }
                }}
                onGoToVerification={fromOnboarding ? undefined : () => {
                  navigation.navigate('VerificationStatus');
                }}
                onGoToRFQs={() => navigation.navigate('RFQHub')}
              />
            );
          }}
        </Stack.Screen>

        {/* ── RFQ / Opportunities ── */}
        <Stack.Screen name="RFQHub">
          {({ navigation, route }) => (
            <RFQHubScreen
              initialTab={route.params?.initialTab}
              onSelectRFQ={(rfqId) => navigation.navigate('RFQDetail', { rfqId })}
              onSelectResponse={(responseId) => navigation.navigate('VendorResponseDetail', { responseId })}
              onSelectJob={(jobId) => navigation.navigate('JobDetail', { jobId })}
              onContactCustomer={(responseId) => {
                navigation.navigate('ChatConversation', { conversationId: `chat_${responseId}`, otherPersonName: 'Customer', serviceName: 'General' });
              }}
              onViewInvoice={(jobId, amount) => {
                navigation.navigate('Invoice', { jobId, consumerName: 'Customer', serviceName: 'Completed Service', amount });
              }}
              onTabPress={(tab: string) => {
                if (tab === 'Dashboard') navigation.navigate('VendorDashboard', { firstName: useVendorStore.getState().firstName, skippedVerification: false });
                else if (tab === 'Business') navigation.navigate('BusinessListingStep1');
                else if (tab === 'Plans') navigation.navigate('SubscriptionPlans');
              }}
            />
          )}
        </Stack.Screen>

        <Stack.Screen name="RFQList">
          {({ navigation }) => {
            const activeBiz = getActiveBusiness();
            const isVerifiedNoPlan = activeBiz?.verificationStatus === 'verified' && !activeBiz?.planId;
            return (
              <RFQListScreen
                onBack={() => navigation.goBack()}
                onSelectRFQ={(rfqId) => navigation.navigate('RFQDetail', { rfqId })}
                onActivationPress={() => {
                  if (isVerifiedNoPlan) navigation.navigate('SubscriptionPlans');
                  else navigation.navigate('VendorDashboard', { firstName: useVendorStore.getState().firstName, skippedVerification: false });
                }}
                onTabPress={(tab: string) => {
                  if (tab === 'Dashboard') navigation.navigate('VendorDashboard', { firstName: useVendorStore.getState().firstName, skippedVerification: false });
                  else if (tab === 'Business') navigation.navigate('BusinessListingStep1');
                  else if (tab === 'Plans') navigation.navigate('SubscriptionPlans');
                }}
              />
            );
          }}
        </Stack.Screen>

        <Stack.Screen name="RFQDetail">
          {({ navigation, route }) => (
            <RFQDetailScreen
              rfqId={route.params.rfqId}
              onBack={() => navigation.goBack()}
              onRespond={(rfqId) => navigation.navigate('RespondToRFQ', { rfqId })}
              onMessage={(rfqId) => navigation.navigate('ChatConversation', { conversationId: `rfq_${rfqId}`, otherPersonName: 'Customer', serviceName: 'Quote Request' })}
            />
          )}
        </Stack.Screen>

        <Stack.Screen name="RespondToRFQ">
          {({ navigation, route }) => (
            <RespondToRFQScreen
              rfqId={route.params.rfqId}
              onBack={() => navigation.goBack()}
              onSuccess={(data) => {
                useVendorStore.getState().addSubmittedQuote({
                  rfqId: data.rfqId,
                  rfqService: data.rfqService,
                  customer: data.customer,
                  location: data.location,
                  myQuote: `₦${Number(data.amount).toLocaleString()}`,
                  timeline: data.timeline,
                  message: data.message,
                  submittedAt: 'Just now',
                  status: 'pending',
                });
                navigation.navigate('RFQHub', { initialTab: 'My Quotes' });
              }}
              onOpenChat={(data) => {
                useVendorStore.getState().addSubmittedQuote({
                  rfqId: data.rfqId,
                  rfqService: data.rfqService,
                  customer: data.customer,
                  location: data.location,
                  myQuote: `₦${Number(data.amount).toLocaleString()}`,
                  timeline: data.timeline,
                  message: data.message,
                  submittedAt: 'Just now',
                  status: 'pending',
                });
                navigation.navigate('ChatConversation', {
                  conversationId: `rfq_${data.rfqId}`,
                  otherPersonName: data.customer,
                  serviceName: data.rfqService,
                  rfqContext: { service: data.rfqService, amount: data.amount, customer: data.customer },
                });
              }}
            />
          )}
        </Stack.Screen>

        <Stack.Screen name="VendorResponseDetail">
          {({ navigation, route }) => (
            <VendorResponseDetailScreen
              responseId={route.params.responseId}
              onBack={() => navigation.goBack()}
              onContact={() => navigation.navigate('ChatConversation', { conversationId: `chat_${route.params.responseId}`, otherPersonName: 'Customer', serviceName: 'General' })}
              onViewInvoice={() => navigation.navigate('Invoice', { jobId: route.params.responseId, consumerName: 'Customer', serviceName: 'Service', amount: '₦0' })}
            />
          )}
        </Stack.Screen>

        <Stack.Screen name="JobDetail">
          {({ navigation, route }) => (
            <JobDetailScreen
              jobId={route.params.jobId}
              onBack={() => navigation.goBack()}
              onChat={() => navigation.navigate('ChatConversation', { conversationId: `chat_${route.params.jobId}`, otherPersonName: 'Customer', serviceName: 'General' })}
              onViewInvoice={() => navigation.navigate('Invoice', { jobId: route.params.jobId, consumerName: 'Customer', serviceName: 'Service', amount: '₦0' })}
            />
          )}
        </Stack.Screen>

        {/* ── Verification ── */}
        <Stack.Screen name="VerificationStatus">
          {({ navigation }) => (
            <VerificationScreen
              onBack={() => navigation.goBack()}
              onUploadCAC={() => navigation.goBack()}
              onUploadID={() => navigation.goBack()}
              onRCLookupSuccess={() => navigation.goBack()}
            />
          )}
        </Stack.Screen>

        {/* ── Global Screens ── */}
        <Stack.Screen name="Notifications">
          {({ navigation }) => (
            <NotificationsScreen onBack={() => navigation.goBack()} />
          )}
        </Stack.Screen>

        <Stack.Screen name="VendorConversations">
          {({ navigation }) => (
            <VendorConversationsScreen
              onBack={() => navigation.goBack()}
              onOpenConversation={(id, otherName, service) =>
                navigation.navigate('ChatConversation', { conversationId: id, otherPersonName: otherName, serviceName: service })
              }
            />
          )}
        </Stack.Screen>

        <Stack.Screen name="ProfileSettings">
          {({ navigation }) => (
            <ProfileSettingsScreen
              onBack={() => navigation.goBack()}
              onLogout={() => navigation.navigate('Onboarding')}
              onReferral={() => navigation.navigate('ConsumerReferral')}
              onSwitchToVendor={() => {
                const { businesses, firstName } = useVendorStore.getState();
                if (businesses.length === 0) {
                  navigation.dispatch(CommonActions.reset({ index: 0, routes: [{ name: 'VendorSignUpStep1' }] }));
                } else if (businesses.length === 1) {
                  navigation.dispatch(CommonActions.reset({
                    index: 0,
                    routes: [{ name: 'VendorDashboard', params: { firstName: firstName || '', skippedVerification: false } }],
                  }));
                } else {
                  navigation.dispatch(CommonActions.reset({ index: 0, routes: [{ name: 'SelectBusiness' }] }));
                }
              }}
            />
          )}
        </Stack.Screen>

        <Stack.Screen name="ConsumerReferral">
          {({ navigation }) => (
            <ReferralScreen role="consumer" onBack={() => navigation.goBack()} />
          )}
        </Stack.Screen>

        <Stack.Screen name="VendorReferral">
          {({ navigation }) => (
            <ReferralScreen role="vendor" onBack={() => navigation.goBack()} />
          )}
        </Stack.Screen>

        <Stack.Screen name="PasswordReset">
          {({ navigation }) => (
            <PasswordResetScreen
              onBack={() => navigation.goBack()}
              onSuccess={() => navigation.navigate('Login')}
            />
          )}
        </Stack.Screen>

        <Stack.Screen name="VendorResponses">
          {({ navigation }) => (
            <VendorResponsesScreen
              onSelectResponse={(responseId) => navigation.navigate('VendorResponseDetail', { responseId })}
              onTabPress={(tab) => {
                if (tab === 'Dashboard') navigation.navigate('VendorDashboard', { firstName: useVendorStore.getState().firstName, skippedVerification: false });
                else if (tab === 'Business') navigation.navigate('BusinessListingStep1');
                else if (tab === 'Plans') navigation.navigate('SubscriptionPlans');
                else if (tab === 'RFQs') navigation.navigate('RFQHub');
              }}
            />
          )}
        </Stack.Screen>

        <Stack.Screen name="VendorProfilePreview">
          {({ navigation }) => (
            <VendorProfilePreviewScreen
              onBack={() => navigation.goBack()}
              onEdit={() => navigation.navigate('BusinessListingStep1')}
            />
          )}
        </Stack.Screen>

        <Stack.Screen name="VendorProfile">
          {({ navigation }) => (
            <VendorProfileScreen
              onBack={() => navigation.goBack()}
              onEditBusiness={() => navigation.navigate('BusinessListingStep1')}
              onChangePassword={() => navigation.navigate('PasswordReset')}
              onLogout={() => navigation.navigate('Onboarding')}
              onViewPublicProfile={() => navigation.navigate('VendorProfilePreview')}
              onVerifyBusiness={() => navigation.navigate('VerificationStatus')}
              onEarnings={() => navigation.navigate('EarningsDashboard')}
              onPortfolio={() => navigation.navigate('Portfolio')}
              onReviews={() => navigation.navigate('VendorReviews')}
              onPerformanceAnalytics={() => navigation.navigate('PerformanceAnalytics')}
              onSubscriptionManagement={() => navigation.navigate('SubscriptionManagement')}
              onReferral={() => navigation.navigate('VendorReferral')}
              onSwitchToConsumer={() =>
                navigation.dispatch(CommonActions.reset({ index: 0, routes: [{ name: 'Home' }] }))
              }
            />
          )}
        </Stack.Screen>

        {/* ── Consumer Flows ── */}
        <Stack.Screen name="ConsumerProfileSetup">
          {({ navigation }) => (
            <ConsumerProfileSetupScreen
              onBack={() => navigation.goBack()}
              onComplete={(data) => {
                useConsumerStore.getState().setProfile({ displayName: data.displayName, phone: data.phone, profilePhotoUri: data.profilePhotoUri });
                useConsumerStore.getState().setProfileSetupComplete();
                navigation.navigate('Home');
              }}
            />
          )}
        </Stack.Screen>

        <Stack.Screen name="VendorPublicProfile">
          {({ navigation, route }) => (
            <VendorPublicProfileScreen
              vendorId={route.params.vendorId}
              onBack={() => navigation.goBack()}
              onChat={(vendorId) => navigation.navigate('ChatConversation', { conversationId: `chat_${vendorId}`, otherPersonName: vendorId, serviceName: 'General' })}
              onSave={(vendorId) => useConsumerStore.getState().toggleSavedVendor(vendorId)}
              onRequestQuote={(_vendorId, category) => {
                navigation.navigate('RequestStep1', { serviceName: category });
              }}
            />
          )}
        </Stack.Screen>

        <Stack.Screen name="QuoteComparison">
          {({ navigation, route }) => (
            <QuoteComparisonScreen
              requestId={route.params.requestId}
              serviceName={route.params.serviceName}
              onBack={() => navigation.goBack()}
              onAccept={(responseId) => navigation.navigate('CashBookingConfirmed', { vendorName: responseId, serviceName: route.params.serviceName })}
              onViewVendor={(vendorId) => navigation.navigate('VendorPublicProfile', { vendorId })}
            />
          )}
        </Stack.Screen>

        <Stack.Screen name="JobCompletion">
          {({ navigation, route }) => (
            <JobCompletionScreen
              jobId={route.params.jobId}
              vendorName={route.params.vendorName}
              serviceName={route.params.serviceName}
              onBack={() => navigation.goBack()}
              onConfirmComplete={(jobId) => {
                useConsumerRequestsStore.getState().confirmComplete(jobId);
                navigation.replace('RateVendor', { jobId, vendorId: 'v1', vendorName: route.params.vendorName, serviceName: route.params.serviceName });
              }}
              onRaiseIssue={(jobId) => navigation.replace('ReportDispute', { jobId, vendorName: route.params.vendorName, serviceName: route.params.serviceName })}
            />
          )}
        </Stack.Screen>

        <Stack.Screen name="RateVendor">
          {({ navigation, route }) => (
            <RateVendorScreen
              jobId={route.params.jobId}
              vendorId={route.params.vendorId}
              vendorName={route.params.vendorName}
              serviceName={route.params.serviceName}
              onBack={() => navigation.goBack()}
              onSubmit={(review) => {
                if (review.stars > 0) useConsumerRequestsStore.getState().setReviewRating(route.params.jobId, review.stars);
                navigation.replace('ReviewSuccess', { vendorName: route.params.vendorName, serviceName: route.params.serviceName });
              }}
            />
          )}
        </Stack.Screen>

        <Stack.Screen name="ReviewSuccess">
          {({ navigation, route }) => (
            <SuccessScreen
              icon="★"
              title="Review submitted!"
              subtitle={`Thank you for rating ${route.params.vendorName}. Your feedback helps others find great vendors.`}
              ctaLabel="View Completed Jobs"
              onCta={() => navigation.navigate('CompletedJobs')}
              secondaryLabel="Back to Home"
              onSecondary={() => navigation.navigate('Home')}
            />
          )}
        </Stack.Screen>

        <Stack.Screen name="SavedVendors">
          {({ navigation }) => (
            <SavedVendorsScreen
              onBack={() => navigation.goBack()}
              onViewVendor={(vendorId) => navigation.navigate('VendorPublicProfile', { vendorId })}
              onChat={(vendorId) => navigation.navigate('ChatConversation', { conversationId: `chat_${vendorId}`, otherPersonName: vendorId, serviceName: 'General' })}
            />
          )}
        </Stack.Screen>

        <Stack.Screen name="SearchVendors">
          {({ navigation }) => (
            <SearchVendorsScreen
              onBack={() => navigation.goBack()}
              onSelectVendor={(vendorId) => navigation.navigate('VendorPublicProfile', { vendorId })}
            />
          )}
        </Stack.Screen>

        <Stack.Screen name="ReportDispute">
          {({ navigation, route }) => (
            <ReportDisputeScreen
              jobId={route.params.jobId}
              vendorName={route.params.vendorName}
              serviceName={route.params.serviceName}
              onBack={() => navigation.goBack()}
              onSubmit={() => navigation.navigate('Home')}
            />
          )}
        </Stack.Screen>

        <Stack.Screen name="CompletedJobs">
          {({ navigation }) => (
            <CompletedJobsScreen
              onBack={() => navigation.navigate('Home')}
              onViewJob={() => {}}
              onRebook={(vendorId) => navigation.navigate('VendorPublicProfile', { vendorId })}
            />
          )}
        </Stack.Screen>

        {/* ── Vendor Management Flows ── */}
        <Stack.Screen name="JobBoard">
          {({ navigation }) => (
            <JobBoardScreen
              onTabPress={(tab) => {
                if (tab === 'Dashboard') navigation.navigate('VendorDashboard', { firstName: useVendorStore.getState().firstName, skippedVerification: false });
                else if (tab === 'RFQs') navigation.navigate('RFQHub');
                else if (tab === 'Plans') navigation.navigate('SubscriptionPlans');
              }}
              onViewJob={(jobId) => navigation.navigate('JobDetail', { jobId })}
            />
          )}
        </Stack.Screen>

        <Stack.Screen name="EarningsDashboard">
          {({ navigation }) => (
            <EarningsDashboardScreen onBack={() => navigation.goBack()} />
          )}
        </Stack.Screen>

        <Stack.Screen name="Portfolio">
          {({ navigation }) => (
            <PortfolioScreen onBack={() => navigation.goBack()} />
          )}
        </Stack.Screen>

        <Stack.Screen name="SubscriptionManagement">
          {({ navigation }) => (
            <SubscriptionManagementScreen
              onBack={() => navigation.goBack()}
              onUpgrade={() => navigation.navigate('SubscriptionPlans')}
              onCancel={() => navigation.goBack()}
            />
          )}
        </Stack.Screen>

        <Stack.Screen name="VendorReviews">
          {({ navigation }) => (
            <ReviewsScreen onBack={() => navigation.goBack()} />
          )}
        </Stack.Screen>

        <Stack.Screen name="Pricing">
          {({ navigation }) => (
            <PricingScreen onBack={() => navigation.goBack()} onSave={() => navigation.goBack()} />
          )}
        </Stack.Screen>

        <Stack.Screen name="Availability">
          {({ navigation }) => (
            <AvailabilityScreen onBack={() => navigation.goBack()} onSave={() => navigation.goBack()} />
          )}
        </Stack.Screen>

        <Stack.Screen name="PerformanceAnalytics">
          {({ navigation }) => (
            <PerformanceAnalyticsScreen onBack={() => navigation.goBack()} />
          )}
        </Stack.Screen>

        <Stack.Screen name="BusinessHours">
          {({ navigation }) => (
            <BusinessHoursScreen onBack={() => navigation.goBack()} onSave={() => navigation.goBack()} />
          )}
        </Stack.Screen>

        <Stack.Screen name="Invoice">
          {({ navigation, route }) => (
            <InvoiceScreen
              jobId={route.params.jobId}
              consumerName={route.params.consumerName}
              serviceName={route.params.serviceName}
              amount={route.params.amount}
              onBack={() => navigation.goBack()}
            />
          )}
        </Stack.Screen>

        {/* ── Chat ── */}
        <Stack.Screen name="ChatList">
          {({ navigation }) => (
            <ChatListScreen
              onBack={() => navigation.goBack()}
              onOpenChat={(conversationId, otherPersonName, serviceName) =>
                navigation.navigate('ChatConversation', { conversationId, otherPersonName, serviceName })
              }
            />
          )}
        </Stack.Screen>

        <Stack.Screen name="ChatConversation">
          {({ navigation, route }) => (
            <ChatScreen
              conversationId={route.params.conversationId}
              otherPersonName={route.params.otherPersonName}
              serviceName={route.params.serviceName}
              rfqContext={route.params.rfqContext}
              onBack={() => navigation.goBack()}
            />
          )}
        </Stack.Screen>

        {/* ── Revenue: Lead Credits ── */}
        <Stack.Screen name="Credits">
          {({ navigation }) => (
            <CreditsScreen
              onBack={() => navigation.goBack()}
              onBuyCredits={() => navigation.navigate('BuyCredits')}
            />
          )}
        </Stack.Screen>

        <Stack.Screen name="BuyCredits">
          {({ navigation }) => (
            <BuyCreditsScreen
              onBack={() => navigation.goBack()}
              onSuccess={(credits) => {
                useCreditsStore.getState().addCredits(credits, '');
                navigation.goBack();
              }}
            />
          )}
        </Stack.Screen>

        {/* ── Revenue: Featured Placement ── */}
        <Stack.Screen name="FeaturedListing">
          {({ navigation }) => (
            <FeaturedListingScreen
              onBack={() => navigation.goBack()}
              onPurchase={() => navigation.goBack()}
            />
          )}
        </Stack.Screen>

        {/* ── Revenue: Expedited Verification ── */}
        <Stack.Screen name="ExpeditedVerification">
          {({ navigation }) => (
            <ExpeditedVerificationScreen
              onBack={() => navigation.goBack()}
              onPurchase={() => navigation.goBack()}
            />
          )}
        </Stack.Screen>

        {/* ── Revenue: Annual Subscription ── */}
        <Stack.Screen name="AnnualPlan">
          {({ navigation, route }) => (
            <AnnualPlanScreen
              planId={route.params.planId}
              planName={route.params.planName}
              monthlyPrice={route.params.monthlyPrice}
              onBack={() => navigation.goBack()}
              onPurchase={() => {
                const { firstName } = useVendorStore.getState();
                if (route.params.fromOnboarding) {
                  useVendorStore.getState().setOnboarding(false);
                  navigation.replace('VendorWelcome', { firstName, fromPlanPayment: true });
                } else {
                  navigation.navigate('VendorDashboard', { firstName, skippedVerification: false });
                }
              }}
            />
          )}
        </Stack.Screen>

        {/* ── Revenue: Training & Certification ── */}
        <Stack.Screen name="TrainingCatalog">
          {({ navigation }) => (
            <TrainingCatalogScreen
              onBack={() => navigation.goBack()}
              onSelectCourse={(courseId) => navigation.navigate('CourseDetail', { courseId })}
            />
          )}
        </Stack.Screen>

        <Stack.Screen name="CourseDetail">
          {({ navigation, route }) => (
            <CourseDetailScreen
              courseId={route.params.courseId}
              onBack={() => navigation.goBack()}
              onEnroll={() => navigation.navigate('CertificationBadges')}
            />
          )}
        </Stack.Screen>

        <Stack.Screen name="CertificationBadges">
          {({ navigation }) => (
            <CertificationBadgesScreen
              onBack={() => navigation.goBack()}
              onBrowseCourses={() => navigation.navigate('TrainingCatalog')}
            />
          )}
        </Stack.Screen>

        {/* ── Revenue: Corporate Accounts ── */}
        <Stack.Screen name="CorporateSignUp">
          {({ navigation }) => (
            <CorporateSignUpScreen
              onBack={() => navigation.goBack()}
              onComplete={() => navigation.navigate('CorporateDashboard')}
            />
          )}
        </Stack.Screen>

        <Stack.Screen name="CorporateDashboard">
          {({ navigation }) => (
            <CorporateDashboardScreen
              onBack={() => navigation.goBack()}
              onManageTeam={() => navigation.goBack()}
              onViewBilling={() => navigation.goBack()}
              onNewRequest={() => navigation.navigate('Home')}
            />
          )}
        </Stack.Screen>

        {/* ── Payment Method Selection ── */}
        <Stack.Screen name="PaymentMethod">
          {({ navigation, route }) => (
            <PaymentMethodScreen
              vendorName={route.params.vendorName}
              serviceName={route.params.serviceName}
              amount={route.params.amount}
              onBack={() => navigation.goBack()}
              onChooseEscrow={() =>
                navigation.replace('EscrowPayment', {
                  jobId: route.params.responseId,
                  vendorName: route.params.vendorName,
                  serviceName: route.params.serviceName,
                  amount: route.params.amount,
                })
              }
              onChooseCash={() =>
                navigation.replace('CashBookingConfirmed', {
                  vendorName: route.params.vendorName,
                  serviceName: route.params.serviceName,
                })
              }
            />
          )}
        </Stack.Screen>

        <Stack.Screen name="CashBookingConfirmed">
          {({ navigation, route }) => (
            <SuccessScreen
              Icon={HandshakeIcon}
              title="Quote Accepted!"
              subtitle={`${route.params.vendorName} has been notified. Pay them in cash once the job is done to your satisfaction.`}
              ctaLabel="View My Requests"
              onCta={() => navigation.navigate('ConsumerQuotes')}
              secondaryLabel="Back to Home"
              onSecondary={() => navigation.navigate('Home')}
            />
          )}
        </Stack.Screen>

        {/* ── Revenue: Escrow Payment ── */}
        <Stack.Screen name="EscrowPayment">
          {({ navigation, route }) => (
            <EscrowPaymentScreen
              jobId={route.params.jobId}
              vendorName={route.params.vendorName}
              serviceName={route.params.serviceName}
              amount={route.params.amount}
              onBack={() => navigation.goBack()}
              onPaymentSuccess={() => navigation.navigate('ConsumerQuotes')}
            />
          )}
        </Stack.Screen>

        {/* ── Revenue: Guarantee Insurance ── */}
        <Stack.Screen name="Guarantee">
          {({ navigation, route }) => (
            <GuaranteeScreen
              jobId={route.params.jobId}
              vendorName={route.params.vendorName}
              serviceName={route.params.serviceName}
              jobAmount={route.params.jobAmount}
              onBack={() => navigation.goBack()}
              onActivate={() => navigation.goBack()}
            />
          )}
        </Stack.Screen>

        {/* ── Revenue: Convenience Fee ── */}
        <Stack.Screen name="ConvenienceFee">
          {({ navigation }) => (
            <ConvenienceFeeScreen
              freeRequestsUsed={3}
              freeLimit={3}
              fee="₦300"
              onBack={() => navigation.goBack()}
              onPay={() => navigation.navigate('RequestStep1', { serviceName: useRequestStore.getState().data.serviceName || 'Service' })}
            />
          )}
        </Stack.Screen>

        {/* ── Onboarding Walkthrough ── */}
        <Stack.Screen name="OnboardingWalkthrough">
          {({ navigation, route }) => (
            <OnboardingWalkthroughScreen
              role={route.params.role}
              onComplete={() => {
                if (route.params.role === 'consumer') navigation.navigate('Home');
                else navigation.navigate('VendorDashboard', { firstName: useVendorStore.getState().firstName, skippedVerification: false });
              }}
            />
          )}
        </Stack.Screen>

      </Stack.Navigator>
    </NavigationContainer>
  );
}
