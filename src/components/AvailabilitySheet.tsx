import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Modal,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from "react-native";
import { MaterialIcons } from "@expo/vector-icons";
import { useAvailabilityCheck } from "@/api/hooks";
import type { BookingKind, InventoryUnit } from "@/api/types";
import { Button } from "@/components/ui";
import { colors, fonts, type } from "@/theme";

// Dates travel as "YYYY-MM-DD" Lagos calendar days. Built from parts at UTC
// noon so adding days never slips across a timezone boundary.
const lagosToday = () =>
  new Date().toLocaleDateString("en-CA", { timeZone: "Africa/Lagos" });
const fromKey = (key: string) => {
  const [y, m, d] = key.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d, 12));
};
export const addDays = (key: string, days: number) => {
  const date = fromKey(key);
  date.setUTCDate(date.getUTCDate() + days);
  return date.toISOString().slice(0, 10);
};
export const nightsBetween = (from: string, to: string) =>
  Math.round((fromKey(to).getTime() - fromKey(from).getTime()) / 86_400_000);
const pretty = (key: string) =>
  fromKey(key).toLocaleDateString("en-GB", {
    weekday: "short",
    day: "numeric",
    month: "short",
    timeZone: "UTC",
  });

/**
 * "Check availability" popup for one room or space. The same check as the
 * website's booking forms (GET /api/availability): free or booked for the
 * chosen dates and, when booked, the nearest free stays of the same length,
 * which fill the dates in one tap.
 */
export function AvailabilitySheet({
  unit,
  onClose,
}: {
  unit: InventoryUnit | null;
  onClose: () => void;
}) {
  const today = lagosToday();
  const [checkIn, setCheckIn] = useState(today);
  const [nights, setNights] = useState(1);

  // Every time the sheet opens for a unit, start again from tonight.
  useEffect(() => {
    if (unit) {
      setCheckIn(today);
      setNights(1);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [unit?.type, unit?.id]);

  const kind: BookingKind = unit?.type ?? "room";
  const checkOut = addDays(checkIn, nights);
  const check = useAvailabilityCheck(kind, unit?.id ?? null, checkIn, checkOut);
  const unitWord = kind === "room" ? "night" : "day";

  const pick = (from: string, to: string) => {
    setCheckIn(from);
    setNights(Math.max(1, nightsBetween(from, to)));
  };

  return (
    <Modal
      visible={!!unit}
      transparent
      animationType="slide"
      onRequestClose={onClose}
    >
      {/* Backdrop behind, sheet pinned to the bottom and sized to its content
          (up to 88% of the screen) — so it never shrinks to a sliver. */}
      <View style={styles.overlay}>
        <Pressable
          style={StyleSheet.absoluteFill}
          onPress={onClose}
          accessibilityLabel="Close"
        />
        <View style={styles.sheet}>
          <View style={styles.handle} />
          <ScrollView
            style={{ flexGrow: 0 }}
            contentContainerStyle={{ gap: 14, paddingBottom: 24 }}
          >
            <View>
              <Text style={styles.title}>Check availability</Text>
              <Text style={styles.subtitle}>{unit?.name ?? ""}</Text>
            </View>

            <Stepper
              label={kind === "room" ? "Check-in" : "Start date"}
              value={pretty(checkIn)}
              onMinus={() => setCheckIn(addDays(checkIn, -1))}
              minusDisabled={checkIn <= today}
              onPlus={() => setCheckIn(addDays(checkIn, 1))}
            />
            <Stepper
              label={kind === "room" ? "Nights" : "Days"}
              value={`${nights} ${unitWord}${nights === 1 ? "" : "s"} · until ${pretty(checkOut)}`}
              onMinus={() => setNights(Math.max(1, nights - 1))}
              minusDisabled={nights <= 1}
              onPlus={() => setNights(Math.min(31, nights + 1))}
              plusDisabled={nights >= 31}
            />

            {check.isFetching && !check.data ? (
              <View style={[styles.result, styles.checking]}>
                <ActivityIndicator color={colors.navy} />
                <Text style={styles.checkingText}>Checking availability…</Text>
              </View>
            ) : check.isError ? (
              <View style={[styles.result, styles.checking]}>
                <Text style={styles.checkingText}>
                  Could not check right now. Pull to refresh or try again.
                </Text>
              </View>
            ) : check.data?.available ? (
              <View
                style={[styles.result, styles.free]}
                accessibilityRole="text"
              >
                <MaterialIcons
                  name="event-available"
                  size={20}
                  color={colors.green}
                />
                <Text style={styles.freeText}>Available for these dates.</Text>
              </View>
            ) : check.data ? (
              <View style={[styles.result, styles.booked]}>
                <View style={styles.row}>
                  <MaterialIcons
                    name="event-busy"
                    size={20}
                    color={colors.amberText}
                  />
                  <Text style={styles.bookedTitle}>
                    Already booked for these dates.
                  </Text>
                </View>
                {check.data.suggestions.length ? (
                  <>
                    <Text style={styles.bookedText}>
                      These nearby dates are free — tap one:
                    </Text>
                    <View style={styles.options}>
                      {check.data.suggestions.map((s) => {
                        const n = nightsBetween(s.check_in, s.check_out);
                        return (
                          <Pressable
                            key={s.check_in}
                            onPress={() => pick(s.check_in, s.check_out)}
                            style={({ pressed }) => [
                              styles.option,
                              pressed && { backgroundColor: colors.navyTint },
                            ]}
                            accessibilityRole="button"
                          >
                            <Text style={styles.optionDates}>
                              {pretty(s.check_in)} → {pretty(s.check_out)}
                            </Text>
                            <Text style={styles.optionNights}>
                              {n} {unitWord}
                              {n === 1 ? "" : "s"}
                            </Text>
                          </Pressable>
                        );
                      })}
                    </View>
                  </>
                ) : (
                  <Text style={styles.bookedText}>
                    No free dates nearby. Try later dates.
                  </Text>
                )}
              </View>
            ) : null}

            <Button label="Done" variant="secondary" onPress={onClose} />
          </ScrollView>
        </View>
      </View>
    </Modal>
  );
}

function Stepper({
  label,
  value,
  onMinus,
  onPlus,
  minusDisabled,
  plusDisabled,
}: {
  label: string;
  value: string;
  onMinus: () => void;
  onPlus: () => void;
  minusDisabled?: boolean;
  plusDisabled?: boolean;
}) {
  return (
    <View style={{ gap: 6 }}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.stepper}>
        <StepButton
          icon="chevron-left"
          onPress={onMinus}
          disabled={minusDisabled}
          label={`Earlier ${label}`}
        />
        <Text style={styles.stepValue}>{value}</Text>
        <StepButton
          icon="chevron-right"
          onPress={onPlus}
          disabled={plusDisabled}
          label={`Later ${label}`}
        />
      </View>
    </View>
  );
}

function StepButton({
  icon,
  onPress,
  disabled,
  label,
}: {
  icon: "chevron-left" | "chevron-right";
  onPress: () => void;
  disabled?: boolean;
  label: string;
}) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={label}
      style={({ pressed }) => [
        styles.stepButton,
        { opacity: disabled ? 0.35 : pressed ? 0.7 : 1 },
      ]}
    >
      <MaterialIcons name={icon} size={26} color={colors.navy} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    justifyContent: "flex-end",
    backgroundColor: "rgba(15,23,42,0.45)",
  },
  sheet: {
    backgroundColor: colors.surface,
    borderTopLeftRadius: 24,
    borderTopRightRadius: 24,
    maxHeight: "88%",
    paddingHorizontal: 20,
    paddingBottom: 8,
  },
  handle: {
    alignSelf: "center",
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: colors.border,
    marginVertical: 10,
  },
  title: { ...type.headlineSm, color: colors.deepNavy },
  subtitle: {
    fontFamily: fonts.regular,
    fontSize: 13,
    color: colors.inkSecondary,
    marginTop: 2,
  },
  label: {
    ...type.labelMd,
    color: colors.inkSecondary,
    fontFamily: fonts.bold,
  },
  stepper: {
    flexDirection: "row",
    alignItems: "center",
    borderWidth: 1.5,
    borderColor: colors.border,
    borderRadius: 12,
    minHeight: 52,
  },
  stepButton: {
    width: 52,
    height: 52,
    alignItems: "center",
    justifyContent: "center",
  },
  stepValue: {
    flex: 1,
    textAlign: "center",
    fontFamily: fonts.bold,
    fontSize: 15,
    color: colors.ink,
  },
  result: { borderRadius: 12, padding: 14, gap: 8 },
  row: { flexDirection: "row", alignItems: "center", gap: 8 },
  checking: {
    backgroundColor: colors.fillLow,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  checkingText: {
    fontFamily: fonts.regular,
    fontSize: 14,
    color: colors.inkSecondary,
    flex: 1,
  },
  free: {
    backgroundColor: colors.greenTint,
    flexDirection: "row",
    alignItems: "center",
  },
  freeText: { fontFamily: fonts.bold, fontSize: 14, color: colors.green },
  booked: {
    backgroundColor: colors.amberTint,
    borderWidth: 1,
    borderColor: colors.amberEdge,
  },
  bookedTitle: {
    fontFamily: fonts.bold,
    fontSize: 14,
    color: colors.amberText,
    flex: 1,
  },
  bookedText: {
    fontFamily: fonts.regular,
    fontSize: 13,
    color: colors.amberText,
  },
  options: { gap: 8 },
  option: {
    backgroundColor: colors.surface,
    borderWidth: 1.5,
    borderColor: colors.navy,
    borderRadius: 10,
    paddingVertical: 10,
    paddingHorizontal: 14,
    minHeight: 44,
  },
  optionDates: { fontFamily: fonts.bold, fontSize: 14, color: colors.navy },
  optionNights: {
    fontFamily: fonts.regular,
    fontSize: 12,
    color: colors.inkSecondary,
    marginTop: 2,
  },
});
