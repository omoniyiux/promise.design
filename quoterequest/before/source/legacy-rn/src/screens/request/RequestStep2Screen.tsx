import React, { useState, useRef, useEffect } from 'react';
import {
  View, Text, TouchableOpacity, Modal, ScrollView,
  StyleSheet, ViewStyle, TextStyle, SafeAreaView,
} from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import ArrowLeftLine from '@/assets/icons/arrow_left_line.svg';
import Calendar2Filled from '@/assets/icons/calendar_2_filled.svg';
import ClockVector from '@/assets/icons/clock_vector.svg';
import ProgressBar from '@/components/primitives/ProgressBar';
import RequestButton from '@/components/primitives/RequestButton';
import { colors, typography, spacing, dimensions, radii } from '@/tokens/tokens';

// ─── Pure-JS Wheel Picker (no native modules — works in Expo Go) ──────────────

const ITEM_H = 44;

function WheelColumn({
  items,
  selectedIdx,
  onSelect,
  width,
}: {
  items: string[];
  selectedIdx: number;
  onSelect: (idx: number) => void;
  width: number;
}) {
  const ref = useRef<ScrollView>(null);

  useEffect(() => {
    ref.current?.scrollTo({ y: selectedIdx * ITEM_H, animated: false });
  }, []);

  return (
    <View style={{ width, height: ITEM_H * 5, overflow: 'hidden' }}>
      <ScrollView
        ref={ref}
        showsVerticalScrollIndicator={false}
        snapToInterval={ITEM_H}
        decelerationRate="fast"
        onMomentumScrollEnd={(e) => {
          const idx = Math.round(e.nativeEvent.contentOffset.y / ITEM_H);
          onSelect(Math.max(0, Math.min(idx, items.length - 1)));
        }}
        contentContainerStyle={{ paddingTop: ITEM_H * 2, paddingBottom: ITEM_H * 2 }}
      >
        {items.map((item, i) => (
          <View key={i} style={[wheelStyles.item, { height: ITEM_H }]}>
            <Text style={[wheelStyles.itemText, i === selectedIdx && wheelStyles.itemSelected]}>
              {item}
            </Text>
          </View>
        ))}
      </ScrollView>
      {/* Selection highlight lines */}
      <View style={wheelStyles.selectionOverlay} pointerEvents="none">
        <View style={wheelStyles.selectionLine} />
        <View style={[wheelStyles.selectionLine, { top: ITEM_H }]} />
      </View>
    </View>
  );
}

const wheelStyles = StyleSheet.create({
  item: { justifyContent: 'center', alignItems: 'center' },
  itemText: { fontSize: 18, color: colors.gray400 },
  itemSelected: { fontSize: 18, fontWeight: '600', color: colors.black },
  selectionOverlay: {
    position: 'absolute',
    top: ITEM_H * 2,
    left: 0,
    right: 0,
    height: ITEM_H * 1,
  },
  selectionLine: {
    position: 'absolute',
    left: 8,
    right: 8,
    height: 1,
    backgroundColor: colors.gray100,
    top: 0,
  },
});

// Date data
const DAYS = Array.from({ length: 31 }, (_, i) => String(i + 1).padStart(2, '0'));
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const YEARS = Array.from({ length: 7 }, (_, i) => String(new Date().getFullYear() + i));
const HOURS = Array.from({ length: 12 }, (_, i) => String(i + 1).padStart(2, '0'));
const MINUTES = Array.from({ length: 60 }, (_, i) => String(i).padStart(2, '0'));
const AMPM = ['AM', 'PM'];

type PickerMode = 'date' | 'time';

interface PickerState {
  day: number; month: number; year: number;
  hour: number; minute: number; ampm: number;
}

function DateTimePicker({
  visible,
  mode,
  initial,
  onDone,
  onCancel,
}: {
  visible: boolean;
  mode: PickerMode;
  initial: PickerState;
  onDone: (s: PickerState) => void;
  onCancel: () => void;
}) {
  const [s, setS] = useState<PickerState>(initial);

  return (
    <Modal transparent animationType="slide" visible={visible} onRequestClose={onCancel}>
      <TouchableOpacity style={pickerStyles.overlay} activeOpacity={1} onPress={onCancel} />
      <View style={pickerStyles.sheet}>
        <View style={pickerStyles.header}>
          <TouchableOpacity onPress={onCancel}>
            <Text style={pickerStyles.cancel}>Cancel</Text>
          </TouchableOpacity>
          <Text style={pickerStyles.sheetTitle}>
            {mode === 'date' ? 'Select Date' : 'Select Time'}
          </Text>
          <TouchableOpacity onPress={() => onDone(s)}>
            <Text style={pickerStyles.done}>Done</Text>
          </TouchableOpacity>
        </View>

        <View style={pickerStyles.columns}>
          {mode === 'date' ? (
            <>
              <WheelColumn items={DAYS} selectedIdx={s.day} onSelect={(i) => setS((p) => ({ ...p, day: i }))} width={70} />
              <WheelColumn items={MONTHS} selectedIdx={s.month} onSelect={(i) => setS((p) => ({ ...p, month: i }))} width={80} />
              <WheelColumn items={YEARS} selectedIdx={s.year} onSelect={(i) => setS((p) => ({ ...p, year: i }))} width={80} />
            </>
          ) : (
            <>
              <WheelColumn items={HOURS} selectedIdx={s.hour} onSelect={(i) => setS((p) => ({ ...p, hour: i }))} width={70} />
              <WheelColumn items={MINUTES} selectedIdx={s.minute} onSelect={(i) => setS((p) => ({ ...p, minute: i }))} width={70} />
              <WheelColumn items={AMPM} selectedIdx={s.ampm} onSelect={(i) => setS((p) => ({ ...p, ampm: i }))} width={70} />
            </>
          )}
        </View>
      </View>
    </Modal>
  );
}

const pickerStyles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.3)',
  } as ViewStyle,
  sheet: {
    backgroundColor: colors.white,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    paddingBottom: 34,
  } as ViewStyle,
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderBottomWidth: 1,
    borderBottomColor: colors.gray100,
  } as ViewStyle,
  sheetTitle: {
    fontSize: typography.sizes.lg,
    fontWeight: typography.weights.semiBold as TextStyle['fontWeight'],
    color: colors.black,
  } as TextStyle,
  cancel: {
    fontSize: typography.sizes.lg,
    color: colors.gray500,
  } as TextStyle,
  done: {
    fontSize: typography.sizes.lg,
    fontWeight: typography.weights.semiBold as TextStyle['fontWeight'],
    color: colors.green600,
  } as TextStyle,
  columns: {
    flexDirection: 'row',
    justifyContent: 'center',
    gap: spacing[8],
    paddingHorizontal: 20,
    paddingTop: 8,
  } as ViewStyle,
});

// ─── Main Screen ──────────────────────────────────────────────────────────────

function makePickerState(): PickerState {
  return { day: 0, month: new Date().getMonth(), year: 0, hour: 0, minute: 0, ampm: 0 };
}

function formatDate(s: PickerState) {
  return `${DAYS[s.day]} ${MONTHS[s.month]} ${YEARS[s.year]}`;
}

function formatTime(s: PickerState) {
  return `${HOURS[s.hour]}:${MINUTES[s.minute]} ${AMPM[s.ampm]}`;
}

interface RequestStep2ScreenProps {
  serviceName?: string;
  onBack: () => void;
  onContinue: (data: { startDate: string; endDate: string; startTime: string; endTime: string }) => void;
}

type ActiveField = 'startDate' | 'endDate' | 'startTime' | 'endTime' | null;

export default function RequestStep2Screen({
  serviceName = 'Agricultural Services',
  onBack,
  onContinue,
}: RequestStep2ScreenProps) {
  const insets = useSafeAreaInsets();
  const [startDate, setStartDate] = useState<PickerState | null>(null);
  const [endDate, setEndDate] = useState<PickerState | null>(null);
  const [startTime, setStartTime] = useState<PickerState | null>(null);
  const [endTime, setEndTime] = useState<PickerState | null>(null);
  const [activeField, setActiveField] = useState<ActiveField>(null);
  const [pickerMode, setPickerMode] = useState<PickerMode>('date');

  const openPicker = (field: ActiveField) => {
    setActiveField(field);
    setPickerMode(field?.includes('Time') ? 'time' : 'date');
  };

  const handlePickerDone = (s: PickerState) => {
    if (activeField === 'startDate') setStartDate(s);
    if (activeField === 'endDate') setEndDate(s);
    if (activeField === 'startTime') setStartTime(s);
    if (activeField === 'endTime') setEndTime(s);
    setActiveField(null);
  };

  const displayDate = (s: PickerState | null, placeholder: string) =>
    s ? formatDate(s) : placeholder;

  const displayTime = (s: PickerState | null, placeholder: string) =>
    s ? formatTime(s) : placeholder;

  return (
    <View style={styles.screen}>
      {/* Header */}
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
          <ProgressBar segments={['full', 'half', 'empty', 'empty']} />
        </View>
      </View>

      {/* Form content */}
      <View style={styles.content}>
        <Text style={styles.pageTitle}>
          {'Request for '}
          <Text style={styles.serviceName}>{serviceName}</Text>
        </Text>

        <View style={styles.form}>
          {/* START DATE */}
          <View style={styles.fieldBlock}>
            <Text style={styles.fieldLabel}>START DATE</Text>
            <TouchableOpacity style={styles.inputRow} onPress={() => openPicker('startDate')} activeOpacity={0.7}>
              <Text style={[styles.inputText, !startDate && styles.placeholder]}>
                {displayDate(startDate, 'Enter start date')}
              </Text>
              <Calendar2Filled width={16} height={16} />
            </TouchableOpacity>
          </View>

          {/* END DATE */}
          <View style={styles.fieldBlock}>
            <Text style={styles.fieldLabel}>END DATE</Text>
            <TouchableOpacity style={styles.inputRow} onPress={() => openPicker('endDate')} activeOpacity={0.7}>
              <Text style={[styles.inputText, !endDate && styles.placeholder]}>
                {displayDate(endDate, 'Enter end date')}
              </Text>
              <Calendar2Filled width={16} height={16} />
            </TouchableOpacity>
          </View>

          {/* START TIME */}
          <View style={styles.fieldBlock}>
            <Text style={styles.fieldLabel}>START TIME</Text>
            <TouchableOpacity style={styles.inputRow} onPress={() => openPicker('startTime')} activeOpacity={0.7}>
              <Text style={[styles.inputText, !startTime && styles.placeholder]}>
                {displayTime(startTime, 'Enter start time')}
              </Text>
              <ClockVector width={9.32} height={13.331} />
            </TouchableOpacity>
          </View>

          {/* END TIME */}
          <View style={styles.fieldBlock}>
            <Text style={styles.fieldLabel}>END TIME</Text>
            <TouchableOpacity style={styles.inputRow} onPress={() => openPicker('endTime')} activeOpacity={0.7}>
              <Text style={[styles.inputText, !endTime && styles.placeholder]}>
                {displayTime(endTime, 'Enter end time')}
              </Text>
              <ClockVector width={9.32} height={13.331} />
            </TouchableOpacity>
          </View>
        </View>
      </View>

      {/* Bottom buttons — filled, full-width */}
      <View style={[styles.bottomBtns, { bottom: Math.max(insets.bottom, 16) + 12 }]}>
        <RequestButton
          label="Continue"
          variant="primary"
          onPress={() => onContinue({
            startDate: startDate ? formatDate(startDate) : '',
            endDate: endDate ? formatDate(endDate) : '',
            startTime: startTime ? formatTime(startTime) : '',
            endTime: endTime ? formatTime(endTime) : '',
          })}
        />
        <RequestButton label="Back" variant="secondary" onPress={onBack} />
      </View>

      {/* Pure JS Date/Time Picker — no native module required */}
      <DateTimePicker
        visible={activeField !== null}
        mode={pickerMode}
        initial={makePickerState()}
        onDone={handlePickerDone}
        onCancel={() => setActiveField(null)}
      />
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

  form: { gap: spacing[20] } as ViewStyle,
  fieldBlock: { gap: spacing[12] } as ViewStyle,

  fieldLabel: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.medium as TextStyle['fontWeight'],
    color: colors.labelGreen,
  } as TextStyle,

  inputRow: {
    height: dimensions.inputHeight,
    borderRadius: radii.xl,
    borderWidth: 1,
    borderColor: colors.gray100,
    backgroundColor: colors.white,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: dimensions.inputPaddingH,
  } as ViewStyle,

  inputText: {
    fontSize: typography.sizes.md,
    color: colors.black,
  } as TextStyle,

  placeholder: { color: colors.gray400 } as TextStyle,

  // Full-width button container
  bottomBtns: {
    position: 'absolute',
    left: 16,
    right: 16,
    gap: spacing[12],
  } as ViewStyle,
});
