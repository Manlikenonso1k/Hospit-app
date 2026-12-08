import { Pressable, Text, View } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import type { BookingEvent } from '@/api/types';
import { colors, fonts } from '@/theme';

export type CalendarMode = 'month' | 'week' | 'day';
const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const MODES: { key: CalendarMode; label: string }[] = [
  { key: 'month', label: 'Month' }, { key: 'week', label: 'Week' }, { key: 'day', label: 'Day' },
];

export function dayKey(date: Date): string {
  return date.getFullYear() + '-' + String(date.getMonth() + 1).padStart(2, '0') + '-' + String(date.getDate()).padStart(2, '0');
}

export function dateFromKey(value: string): Date {
  const parts = value.split('-').map(Number);
  return new Date(parts[0], parts[1] - 1, parts[2]);
}

function dateLabel(value: string, options: Intl.DateTimeFormatOptions): string {
  return dateFromKey(value).toLocaleDateString(undefined, options);
}

function startOfWeek(date: Date): Date {
  const start = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  start.setDate(start.getDate() - ((start.getDay() + 6) % 7));
  return start;
}

export function bookingCalendarWindow(focusDate: Date, mode: CalendarMode) {
  let start: Date;
  let count: number;
  if (mode === 'month') {
    start = new Date(focusDate.getFullYear(), focusDate.getMonth(), 1);
    start.setDate(start.getDate() - ((start.getDay() + 6) % 7));
    count = 42;
  } else if (mode === 'week') {
    start = startOfWeek(focusDate);
    count = 7;
  } else {
    start = new Date(focusDate.getFullYear(), focusDate.getMonth(), focusDate.getDate());
    count = 1;
  }

  const dates = Array.from({ length: count }, (_, index) => {
    const date = new Date(start);
    date.setDate(date.getDate() + index);
    return dayKey(date);
  });
  const from = dates[0];
  const to = dates[dates.length - 1];
  let label: string;
  if (mode === 'month') label = focusDate.toLocaleDateString(undefined, { month: 'long', year: 'numeric' });
  else if (mode === 'day') label = dateLabel(from, { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  else label = dateLabel(from, { day: 'numeric', month: 'short' }) + ' – ' + dateLabel(to, { day: 'numeric', month: 'short', year: 'numeric' });
  return { from, to, label, dates };
}

function includesDay(event: BookingEvent, day: string): boolean {
  if (!event.check_in) return false;
  const start = event.check_in.slice(0, 10);
  const end = event.check_out?.slice(0, 10) ?? null;
  return start === day || (start < day && (!end || end > day)) || end === day;
}

export function BookingCalendar(props: {
  focusDate: Date;
  selectedDate: string;
  mode: CalendarMode;
  events: BookingEvent[];
  onSelectDate: (date: string) => void;
  onNavigate: (direction: number) => void;
  onToday: () => void;
  onModeChange: (mode: CalendarMode) => void;
}) {
  const { focusDate, selectedDate, mode, events, onSelectDate, onNavigate, onToday, onModeChange } = props;
  const window = bookingCalendarWindow(focusDate, mode);
  const confirmed = events.filter((event) => event.status === 'confirmed').length;
  const pending = events.length - confirmed;

  return (
    <View style={{ backgroundColor: colors.surface, borderRadius: 16, padding: 14, borderWidth: 1, borderColor: colors.border }}>
      <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
        <Pressable onPress={() => onNavigate(-1)} hitSlop={12} accessibilityLabel="Previous calendar period" style={{ padding: 6 }}>
          <MaterialIcons name="chevron-left" size={25} color={colors.navy} />
        </Pressable>
        <Pressable onPress={onToday} accessibilityRole="button" style={{ alignItems: 'center', flex: 1 }}>
          <Text style={{ fontFamily: fonts.bold, fontSize: 15, color: colors.ink }}>{window.label}</Text>
          <Text style={{ fontFamily: fonts.regular, fontSize: 11, color: colors.inkSecondary, marginTop: 3 }}>{confirmed} confirmed · {pending} pending</Text>
        </Pressable>
        <Pressable onPress={() => onNavigate(1)} hitSlop={12} accessibilityLabel="Next calendar period" style={{ padding: 6 }}>
          <MaterialIcons name="chevron-right" size={25} color={colors.navy} />
        </Pressable>
      </View>
      <View style={{ flexDirection: 'row', alignSelf: 'center', gap: 4, marginVertical: 10, backgroundColor: colors.bg, borderRadius: 10, padding: 4 }}>
        {MODES.map(({ key, label }) => {
          const active = mode === key;
          return (
            <Pressable key={key} onPress={() => onModeChange(key)} accessibilityRole="button" accessibilityState={{ selected: active }}
              style={{ minHeight: 36, justifyContent: 'center', paddingHorizontal: 14, borderRadius: 8, backgroundColor: active ? colors.navy : 'transparent' }}>
              <Text style={{ fontFamily: fonts.bold, fontSize: 12, color: active ? colors.textOnNavy : colors.inkSecondary }}>{label}</Text>
            </Pressable>
          );
        })}
      </View>
      {mode !== 'day' && (
        <View style={{ flexDirection: 'row', marginBottom: 5 }}>
          {WEEKDAYS.map((label) => (
            <Text key={label} style={{ flex: 1, textAlign: 'center', color: colors.outline, fontFamily: fonts.bold, fontSize: 10 }}>{label}</Text>
          ))}
        </View>
      )}
      <View style={{ flexDirection: 'row', flexWrap: 'wrap' }}>
        {window.dates.map((date) => {
          const dayEvents = events.filter((event) => includesDay(event, date));
          const selected = date === selectedDate;
          const inMonth = date.slice(0, 7) === dayKey(focusDate).slice(0, 7);
          const width = mode === 'day' ? '100%' : '14.2857%';
          return (
            <Pressable key={date} onPress={() => onSelectDate(date)} accessibilityRole="button"
              accessibilityLabel={dateLabel(date, { weekday: 'long', day: 'numeric', month: 'long' }) + ', ' + dayEvents.length + ' bookings'}
              style={{ width, minHeight: mode === 'day' ? 76 : mode === 'week' ? 62 : 46, alignItems: 'center', justifyContent: 'center',
                borderRadius: 9, backgroundColor: selected ? colors.navy : 'transparent', opacity: mode === 'month' && !inMonth ? 0.4 : 1 }}>
              <Text style={{ fontFamily: fonts.bold, fontSize: mode === 'day' ? 20 : 13, color: selected ? colors.textOnNavy : colors.ink }}>{dateFromKey(date).getDate()}</Text>
              {dayEvents.length > 0 && (
                <View style={{ flexDirection: 'row', alignItems: 'center', gap: 3, marginTop: 4 }}>
                  {dayEvents.slice(0, 3).map((event) => (
                    <View key={event.type + '-' + event.id} style={{ width: 5, height: 5, borderRadius: 3, backgroundColor: event.status === 'confirmed' ? '#16A34A' : '#F59E0B' }} />
                  ))}
                  {dayEvents.length > 3 && <Text style={{ fontFamily: fonts.bold, fontSize: 9, color: selected ? colors.textOnNavy : colors.inkSecondary }}>+{dayEvents.length - 3}</Text>}
                </View>
              )}
            </Pressable>
          );
        })}
      </View>
      <View style={{ flexDirection: 'row', justifyContent: 'center', gap: 14, marginTop: 10 }}>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 5 }}>
          <View style={{ width: 7, height: 7, borderRadius: 4, backgroundColor: '#16A34A' }} />
          <Text style={{ fontFamily: fonts.regular, fontSize: 10, color: colors.inkSecondary }}>Confirmed</Text>
        </View>
        <View style={{ flexDirection: 'row', alignItems: 'center', gap: 5 }}>
          <View style={{ width: 7, height: 7, borderRadius: 4, backgroundColor: '#F59E0B' }} />
          <Text style={{ fontFamily: fonts.regular, fontSize: 10, color: colors.inkSecondary }}>Pending</Text>
        </View>
      </View>
    </View>
  );
}