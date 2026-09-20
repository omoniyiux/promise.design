import React, { useState } from 'react';
import {
  View, Text, TouchableOpacity, FlatList,
  StyleSheet, ViewStyle, TextStyle,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import ArrowLeftLine from '@/assets/icons/arrow_left_line.svg';
import ProgressBar from '@/components/primitives/ProgressBar';
import FormField from '@/components/primitives/FormField';
import Input from '@/components/primitives/Input';
import RequestButton from '@/components/primitives/RequestButton';
import { colors, typography, spacing, dimensions, radii } from '@/tokens/tokens';

// Nigerian cities and areas for autocomplete
const NIGERIA_LOCATIONS = [
  'Abuja', 'Abuja FCT', 'Abeokuta', 'Ado-Ekiti', 'Agege', 'Akure',
  'Alimosho', 'Asaba', 'Asokoro', 'Awka',
  'Aba', 'Abakaliki', 'Ado-Odo', 'Agbor', 'Akoko', 'Amuwo Odofin',
  'Badagry', 'Bauchi', 'Benin City', 'Birnin Kebbi', 'Borno',
  'Calabar', 'Damaturu', 'Dutse',
  'Ebute Metta', 'Ekiti', 'Enugu', 'Epe',
  'Garki', 'Gbagada', 'Gusau', 'Gwarinpa',
  'Ibadan', 'Ikeja', 'Ikorodu', 'Ilorin', 'Ipaja', 'Isale Eko',
  'Jalingo', 'Jos',
  'Kaduna', 'Kano', 'Ketu', 'Lafia', 'Lagos', 'Lagos Island', 'Lekki',
  'Lokoja', 'Magodo', 'Mainland', 'Maiduguri', 'Maitama', 'Makurdi',
  'Maryland', 'Minna', 'Mushin',
  'Onitsha', 'Oshodi', 'Oyo', 'Ojuelegba', 'Owerri',
  'Port Harcourt', 'Sangotedo', 'Satellite Town',
  'Sokoto', 'Surulere',
  'Umuahia', 'Uyo', 'Victoria Island',
  'Warri', 'Wuse', 'Yaba', 'Yola', 'Zaria',
];

interface RequestStep4ScreenProps {
  serviceName?: string;
  onBack: () => void;
  onContinue: (location: string) => void;
}

export default function RequestStep4Screen({
  serviceName = 'Agricultural Services',
  onBack,
  onContinue,
}: RequestStep4ScreenProps) {
  const insets = useSafeAreaInsets();
  const [location, setLocation] = useState('');
  const [suggestions, setSuggestions] = useState<string[]>([]);

  const handleLocationChange = (text: string) => {
    setLocation(text);
    if (text.trim().length >= 2) {
      const filtered = NIGERIA_LOCATIONS.filter((city) =>
        city.toLowerCase().includes(text.toLowerCase())
      ).slice(0, 6);
      setSuggestions(filtered);
    } else {
      setSuggestions([]);
    }
  };

  const selectSuggestion = (city: string) => {
    setLocation(city);
    setSuggestions([]);
  };

  return (
    <View style={styles.screen}>
      <View style={[styles.header, { paddingTop: insets.top }]}>
        <View style={styles.navRow}>
          <TouchableOpacity
            onPress={onBack}
            style={styles.backBtn}
            activeOpacity={0.8}
            hitSlop={{ top: 16, bottom: 16, left: 16, right: 16 }}
          >
            <ArrowLeftLine width={20} height={20} color={colors.black} />
          </TouchableOpacity>
          <Text style={styles.navTitle}>Request</Text>
        </View>
        <View style={styles.progressRow}>
          <ProgressBar segments={['full', 'full', 'full', 'half']} />
        </View>
      </View>

      <View style={styles.content}>
        <Text style={styles.pageTitle}>
          {'Request for '}
          <Text style={styles.serviceName}>{serviceName}</Text>
        </Text>

        <View style={styles.fieldWrapper}>
          <FormField label="LOCATION">
            <Input
              placeholder="Where do you stay?"
              value={location}
              onChangeText={handleLocationChange}
            />
          </FormField>

          {/* Nigerian location suggestions dropdown */}
          {suggestions.length > 0 && (
            <View style={styles.suggestionsContainer}>
              {suggestions.map((city) => (
                <TouchableOpacity
                  key={city}
                  style={styles.suggestionItem}
                  onPress={() => selectSuggestion(city)}
                  activeOpacity={0.7}
                >
                  <Text style={styles.suggestionText}>{city}, Nigeria</Text>
                </TouchableOpacity>
              ))}
            </View>
          )}
        </View>
      </View>

      <View style={[styles.bottomBtns, { bottom: Math.max(insets.bottom, 16) + 12 }]}>
        <RequestButton
          label="Continue"
          variant="primary"
          onPress={() => onContinue(location)}
        />
        <RequestButton label="Back" variant="secondary" onPress={onBack} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1, backgroundColor: colors.white } as ViewStyle,

  header: {
    backgroundColor: colors.white,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray50,
    paddingBottom: 13,
  } as ViewStyle,

  navRow: {
    height: 44,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
  } as ViewStyle,

  backBtn: {
    position: 'absolute',
    left: 16,
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1,
  } as ViewStyle,

  navTitle: {
    flex: 1,
    textAlign: 'center',
    fontSize: typography.sizes.lg,
    fontWeight: typography.weights.medium as TextStyle['fontWeight'],
    color: colors.black,
  } as TextStyle,

  progressRow: { alignItems: 'center', marginTop: spacing[16] - 3 } as ViewStyle,

  content: {
    flex: 1,
    paddingHorizontal: 16,
    paddingTop: spacing[16],
    gap: spacing[24],
  } as ViewStyle,

  pageTitle: {
    fontSize: typography.sizes['2xl'],
    fontWeight: typography.weights.semiBold as TextStyle['fontWeight'],
    color: colors.black,
    lineHeight: typography.sizes['2xl'] * typography.lineHeights.tight,
  } as TextStyle,

  serviceName: {
    color: colors.orange500,
    textDecorationLine: 'underline',
  } as TextStyle,

  fieldWrapper: { gap: 0 } as ViewStyle,

  suggestionsContainer: {
    backgroundColor: colors.white,
    borderWidth: 1,
    borderColor: colors.gray100,
    borderTopWidth: 0,
    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 16,
    overflow: 'hidden',
    zIndex: 10,
  } as ViewStyle,

  suggestionItem: {
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray50,
  } as ViewStyle,

  suggestionText: {
    fontSize: typography.sizes.sm,
    color: colors.black,
    fontWeight: typography.weights.regular as TextStyle['fontWeight'],
  } as TextStyle,

  bottomBtns: {
    position: 'absolute',
    left: 16,
    right: 16,
    gap: spacing[12],
  } as ViewStyle,
});
