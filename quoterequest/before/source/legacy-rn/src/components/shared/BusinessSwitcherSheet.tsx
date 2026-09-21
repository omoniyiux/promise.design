import React from 'react';
import { View, Text, TouchableOpacity, ScrollView, StyleSheet, ViewStyle, TextStyle } from 'react-native';
import { useShallow } from 'zustand/react/shallow';
import { colors, typography, spacing, radii } from '@/tokens/tokens';
import { useVendorStore } from '@/store/useVendorStore';
import BottomSheet from '@/components/shared/BottomSheet';
import BriefcaseIcon from '@/assets/icons/briefcase_fill.svg';
import CheckCircleIcon from '@/assets/icons/check_circle_fill.svg';

interface Props {
  visible: boolean;
  onClose: () => void;
  onAddBusiness: () => void;
}

export default function BusinessSwitcherSheet({ visible, onClose, onAddBusiness }: Props) {
  const { businesses, activeBusinessId } = useVendorStore(
    useShallow((s) => ({ businesses: s.businesses, activeBusinessId: s.activeBusinessId }))
  );
  const switchBusiness = useVendorStore((s) => s.switchBusiness);

  const snapHeight = Math.min(460, 150 + businesses.length * 72);

  return (
    <BottomSheet visible={visible} onClose={onClose} title="Your Businesses" snapHeight={snapHeight}>
      <ScrollView showsVerticalScrollIndicator={false} style={{ flex: 1 }}>
        {businesses.map((b) => {
          const isActive = b.id === activeBusinessId;
          return (
            <TouchableOpacity
              key={b.id}
              style={styles.row}
              activeOpacity={0.75}
              onPress={() => {
                switchBusiness(b.id);
                onClose();
              }}
            >
              <View style={styles.iconBox}>
                <BriefcaseIcon width={18} height={18} color={colors.green600} />
              </View>
              <View style={styles.rowText}>
                <Text style={styles.rowTitle}>{b.businessName || 'Unnamed business'}</Text>
                <Text style={styles.rowSub}>{b.categoryId || 'No category yet'}</Text>
              </View>
              {isActive && <CheckCircleIcon width={20} height={20} color={colors.green600} />}
            </TouchableOpacity>
          );
        })}
      </ScrollView>

      <TouchableOpacity style={styles.addRow} activeOpacity={0.8} onPress={() => { onClose(); onAddBusiness(); }}>
        <View style={styles.addIconBox}>
          <Text style={styles.addIconText}>+</Text>
        </View>
        <Text style={styles.addText}>Add another business</Text>
      </TouchableOpacity>
    </BottomSheet>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[12],
    paddingVertical: spacing[12],
    borderBottomWidth: 1,
    borderBottomColor: colors.gray50,
  } as ViewStyle,
  iconBox: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.green50,
    alignItems: 'center',
    justifyContent: 'center',
  } as ViewStyle,
  rowText: { flex: 1, gap: spacing[2] } as ViewStyle,
  rowTitle: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.semiBold as TextStyle['fontWeight'],
    color: colors.black,
  } as TextStyle,
  rowSub: { fontSize: typography.sizes.xs, color: colors.gray400 } as TextStyle,
  addRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: spacing[12],
    paddingVertical: spacing[14],
    marginTop: spacing[8],
    borderTopWidth: 1,
    borderTopColor: colors.gray100,
  } as ViewStyle,
  addIconBox: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.green50,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: colors.green400,
    borderStyle: 'dashed',
  } as ViewStyle,
  addIconText: {
    fontSize: 20,
    lineHeight: 22,
    fontWeight: typography.weights.semiBold as TextStyle['fontWeight'],
    color: colors.green600,
  } as TextStyle,
  addText: {
    fontSize: typography.sizes.sm,
    fontWeight: typography.weights.semiBold as TextStyle['fontWeight'],
    color: colors.green600,
  } as TextStyle,
});
