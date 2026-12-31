import { useMemo, useState } from 'react';
import { Modal, Pressable, RefreshControl, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { MaterialIcons } from '@expo/vector-icons';
import * as Linking from 'expo-linking';
import { useBookingCalendar, useBookingDetail, useInventory, useMe, useRecentPayments } from '@/api/hooks';
import type { BookingEvent, BookingKind, InventoryUnit } from '@/api/types';
import { BookingCalendar, bookingCalendarWindow, dateFromKey, dayKey, type CalendarMode } from '@/components/BookingCalendar';
import { AppHeader } from '@/components/AppHeader';
import { RecentPaymentsPanel } from '@/components/RecentPaymentsPanel';
import { Button, Card, EmptyState, ErrorState, Loading, StatusPill } from '@/components/ui';
import { colors, fonts } from '@/theme';
import type { StatusColour } from '@/theme';

type Tab = 'all' | 'rooms' | 'spaces' | 'payments';

const TABS: { key: Tab; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'rooms', label: 'Rooms' },
  { key: 'spaces', label: 'Spaces' },
  // Paid online bookings, newest first (same list as the admin).
  { key: 'payments', label: 'Payments' },
];

/**
 * Status colour, matching the website's calendar: a confirmed booking is green
 * because it actually holds the unit, anything still awaiting review is amber.
 * The server never sends rejected or payment_failed to the app.
 */
function colourFor(event: BookingEvent): StatusColour {
  if (event.status === 'confirmed') return 'green';
  return 'amber';
}

function formatRange(from: string | null, to: string | null): string {
  if (!from) return '—';
  const opts: Intl.DateTimeFormatOptions = { day: 'numeric', month: 'short' };
  const start = new Date(from).toLocaleDateString(undefined, opts);
  if (!to) return start;
  return `${start} → ${new Date(to).toLocaleDateString(undefined, opts)}`;
}

function naira(amount: number): string {
  return '₦' + amount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export default function BookingsScreen() {
  const me = useMe();
  const [tab, setTab] = useState<Tab>('all');
  // Feeds the count on the Payments tab; the panel itself refetches its own list.
  const paymentsCount = useRecentPayments('').data?.last_24h ?? 0;
  const [mode, setMode] = useState<CalendarMode>('month');
  const [focusDate, setFocusDate] = useState(() => new Date());
  const [selectedDate, setSelectedDate] = useState(() => dayKey(new Date()));
  const [open, setOpen] = useState<{ kind: BookingKind; id: number } | null>(null);

  const window = useMemo(() => bookingCalendarWindow(focusDate, mode), [focusDate, mode]);
  const inventoryWindow = useMemo(() => {
    const end = dateFromKey(selectedDate);
    end.setDate(end.getDate() + 1);
    return { from: selectedDate, to: dayKey(end) };
  }, [selectedDate]);

  const calendar = useBookingCalendar({
    from: window.from,
    to: window.to,
    type: tab === 'payments' ? 'all' : tab,
    // The calendar and availability are hidden on the Payments tab: don't fetch them.
    enabled: !!me.data && tab !== 'payments',
  });

  const rooms = useInventory('room', inventoryWindow, !!me.data && tab !== 'spaces' && tab !== 'payments');
  const spaces = useInventory('space', inventoryWindow, !!me.data && tab !== 'rooms' && tab !== 'payments');
  const detail = useBookingDetail(open?.kind ?? null, open?.id ?? null);
  const refreshing =
    (calendar.isFetching && !calendar.isLoading) ||
    (rooms.isFetching && !rooms.isLoading) ||
    (spaces.isFetching && !spaces.isLoading);

  const refresh = () => {
    void calendar.refetch();
    if (tab !== 'spaces') void rooms.refetch();
    if (tab !== 'rooms') void spaces.refetch();
  };

  const byDay = useMemo(() => {
    const groups = new Map<string, BookingEvent[]>();
    for (const event of calendar.data?.data ?? []) {
      if (!event.check_in) continue;
      const start = event.check_in.slice(0, 10);
      const end = event.check_out?.slice(0, 10) ?? null;
      if (!(start === selectedDate || (start < selectedDate && (!end || end > selectedDate)) || end === selectedDate)) continue;
      const list = groups.get(selectedDate) ?? [];
      list.push(event);
      groups.set(selectedDate, list);
    }
    return [...groups.entries()].sort(([a], [b]) => a.localeCompare(b));
  }, [calendar.data, selectedDate]);

  if (!me.data) {
    return (
      <View style={{ flex: 1, backgroundColor: colors.bg }}>
        <Loading label="Loading your workspace…" />
      </View>
    );
  }

  const events = calendar.data?.data ?? [];
  const inventory: InventoryUnit[] = [
    ...(tab !== 'spaces' ? rooms.data?.data ?? [] : []),
    ...(tab !== 'rooms' ? spaces.data?.data ?? [] : []),
  ].filter((unit) => unit.is_available);
  const inventoryLoading = (tab !== 'spaces' && rooms.isLoading) || (tab !== 'rooms' && spaces.isLoading);
  const inventoryError = tab === 'rooms' ? rooms.error : tab === 'spaces' ? spaces.error : rooms.error || spaces.error;

  const selectDate = (date: string) => {
    setSelectedDate(date);
    setFocusDate(dateFromKey(date));
  };
  const navigate = (direction: number) => {
    let next: Date;
    if (mode === 'month') {
      const day = focusDate.getDate();
      next = new Date(focusDate.getFullYear(), focusDate.getMonth() + direction + 1, 0);
      next.setDate(Math.min(day, next.getDate()));
    } else {
      next = new Date(focusDate);
      next.setDate(next.getDate() + direction * (mode === 'week' ? 7 : 1));
    }
    setFocusDate(next);
    setSelectedDate(dayKey(next));
  };
  const today = () => {
    const date = new Date();
    setFocusDate(date);
    setSelectedDate(dayKey(date));
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <SafeAreaView edges={['top']} style={{ backgroundColor: colors.surface }}>
        <AppHeader me={me.data} subtitle="Bookings" />
      </SafeAreaView>

      {/* All | Rooms | Spaces | Payments */}
      <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ flexGrow: 0, flexShrink: 0 }} contentContainerStyle={{ flexDirection: 'row', alignItems: 'center', gap: 8, padding: 16, paddingBottom: 8 }}>
        {TABS.map(({ key, label }) => {
          const active = tab === key;
          return (
            <Pressable
              key={key}
              onPress={() => setTab(key)}
              style={{
                paddingVertical: 10,
                paddingHorizontal: 18,
                borderRadius: 999,
                backgroundColor: active ? colors.navy : colors.surface,
                borderWidth: 1,
                borderColor: active ? colors.navy : colors.border,
                // Large tap target: staff use this one-handed, standing up.
                minHeight: 44,
                justifyContent: 'center',
              }}
            >
              <Text
                style={{
                  fontFamily: fonts.bold,
                  fontSize: 13,
                  color: active ? colors.textOnNavy : colors.inkSecondary,
                }}
              >
                {label}
                {key === 'payments' && paymentsCount > 0 ? ` · ${paymentsCount}` : ''}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>

      {tab === 'payments' ? <RecentPaymentsPanel /> : (
      <ScrollView
        contentContainerStyle={{ padding: 16, paddingTop: 8, paddingBottom: 40 }}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={refresh} />
        }
      >
        <View style={{ marginBottom: 14 }}>
          <Card>
            <Text style={{ fontFamily: fonts.bold, fontSize: 14, color: colors.ink }}>
              Available {tab === 'rooms' ? 'rooms' : tab === 'spaces' ? 'spaces' : 'rooms and spaces'}
            </Text>
            <Text style={{ fontFamily: fonts.regular, fontSize: 12, color: colors.inkSecondary, marginTop: 3 }}>{selectedDate}</Text>
            {inventoryLoading && <Loading label="Checking availability..." />}
            {!!inventoryError && <ErrorState message={(inventoryError as Error).message || 'Could not load availability.'} onRetry={() => {
              if (tab !== 'spaces') void rooms.refetch();
              if (tab !== 'rooms') void spaces.refetch();
            }} />}
            {!inventoryLoading && !inventoryError && inventory.length === 0 && (
              <Text style={{ fontFamily: fonts.regular, fontSize: 12, color: colors.inkSecondary, marginTop: 10 }}>
                No rooms or spaces are available for this date.
              </Text>
            )}
            {inventory.map((unit) => (
              <View key={unit.type + '-' + unit.id} style={{ flexDirection: 'row', justifyContent: 'space-between', paddingVertical: 9, borderTopWidth: 1, borderTopColor: colors.border, marginTop: 8 }}>
                <View style={{ flex: 1 }}>
                  <Text style={{ fontFamily: fonts.bold, fontSize: 13, color: colors.ink }}>{unit.name || 'Unnamed unit'}</Text>
                  {!!unit.category && <Text style={{ fontFamily: fonts.regular, fontSize: 11, color: colors.inkSecondary, marginTop: 2 }}>{unit.category}</Text>}
                </View>
                <Text style={{ fontFamily: fonts.bold, fontSize: 12, color: colors.inkSecondary }}>{unit.price_label}</Text>
              </View>
            ))}
          </Card>
        </View>
        <BookingCalendar focusDate={focusDate} selectedDate={selectedDate} mode={mode} events={events}
          onSelectDate={selectDate} onNavigate={navigate} onToday={today} onModeChange={setMode} />
        <View style={{ height: 16 }} />
        {calendar.isLoading && <Loading label="Loading bookings…" />}

        {calendar.isError && (
          <ErrorState
            // apiFetch normalises a network failure, so this covers offline.
            message={
              (calendar.error as Error)?.message?.includes('Network')
                ? 'You appear to be offline. Pull down to retry once you have a connection.'
                : (calendar.error as Error)?.message || 'Could not load bookings.'
            }
            onRetry={() => calendar.refetch()}
          />
        )}

        {!calendar.isLoading && !calendar.isError && byDay.length === 0 && (
          <EmptyState
            title="No bookings on this day"
            subtitle={dateFromKey(selectedDate).toLocaleDateString(undefined, { weekday: 'long', day: 'numeric', month: 'long' })}
          />
        )}

        {byDay.map(([day, dayEvents]) => (
          <View key={day} style={{ marginBottom: 20 }}>
            <Text
              style={{
                fontFamily: fonts.bold,
                fontSize: 12,
                letterSpacing: 1,
                textTransform: 'uppercase',
                color: colors.inkSecondary,
                marginBottom: 8,
              }}
            >
              {day === 'unknown'
                ? 'No date'
                : new Date(day).toLocaleDateString(undefined, { weekday: 'short', day: 'numeric', month: 'long' })}
            </Text>

            {dayEvents.map((event) => (
              <Pressable
                key={`${event.type}-${event.id}`}
                onPress={() => setOpen({ kind: event.type, id: event.id })}
                style={{ marginBottom: 10 }}
              >
                <Card>
                  <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12 }}>
                    <View style={{ flex: 1 }}>
                      <Text style={{ fontFamily: fonts.bold, fontSize: 15, color: colors.ink }}>
                        {event.guest_name || 'Guest'}
                      </Text>
                      <Text style={{ fontFamily: fonts.regular, fontSize: 13, color: colors.inkSecondary, marginTop: 2 }}>
                        {event.unit_name || '—'}
                      </Text>
                      <Text style={{ fontFamily: fonts.regular, fontSize: 12, color: colors.inkSecondary, marginTop: 4 }}>
                        {formatRange(event.check_in, event.check_out)}
                      </Text>
                    </View>

                    <View style={{ alignItems: 'flex-end', gap: 6 }}>
                      <StatusPill colour={colourFor(event)} label={event.status === 'confirmed' ? 'Confirmed' : 'Pending'} />
                      <Text style={{ fontFamily: fonts.bold, fontSize: 13, color: colors.ink }}>
                        {event.amount_label === 'Free' ? 'Free' : naira(event.amount)}
                      </Text>
                      <Text style={{ fontFamily: fonts.regular, fontSize: 11, color: colors.outline }}>
                        {event.type === 'room' ? 'Room' : 'Space'}
                      </Text>
                    </View>
                  </View>
                </Card>
              </Pressable>
            ))}
          </View>
        ))}
      </ScrollView>
      )}

      {/* Detail sheet */}
      <Modal visible={!!open} animationType="slide" transparent onRequestClose={() => setOpen(null)}>
        <View style={{ flex: 1, backgroundColor: 'rgba(15,23,42,0.45)', justifyContent: 'flex-end' }}>
          <View
            style={{
              backgroundColor: colors.surface,
              borderTopLeftRadius: 20,
              borderTopRightRadius: 20,
              padding: 20,
              paddingBottom: 36,
              maxHeight: '85%',
            }}
          >
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12 }}>
              <Text style={{ fontFamily: fonts.bold, fontSize: 18, color: colors.ink }}>Booking details</Text>
              <Pressable onPress={() => setOpen(null)} hitSlop={12} style={{ padding: 4 }} accessibilityLabel="Close">
                <MaterialIcons name="close" size={24} color={colors.inkSecondary} />
              </Pressable>
            </View>

            {detail.isLoading && <Loading label="Loading…" />}

            {detail.isError && (
              <ErrorState message={(detail.error as Error)?.message || 'Could not load this booking.'} onRetry={() => detail.refetch()} />
            )}

            {detail.data && (
              <ScrollView>
                {[
                  ['Reference', detail.data.data.reference],
                  ['Guest', detail.data.data.guest_name || '—'],
                  ['Phone', detail.data.data.guest_phone || '—'],
                  ['Email', detail.data.data.guest_email || 'No email'],
                  [detail.data.data.type === 'room' ? 'Room' : 'Space', detail.data.data.unit_name || '—'],
                  ['Dates', formatRange(detail.data.data.check_in, detail.data.data.check_out)],
                  [
                    'Amount',
                    detail.data.data.amount_label === 'Free' ? 'Free' : naira(detail.data.data.amount),
                  ],
                  ['Status', detail.data.data.status === 'confirmed' ? 'Confirmed' : 'Pending'],
                  ['Payment', detail.data.data.payment_status ? detail.data.data.payment_status : 'Not required'],
                  ['Source', detail.data.data.source === 'manual' ? 'Taken by staff' : 'Website'],
                ].map(([label, value]) => (
                  <View
                    key={label as string}
                    style={{
                      flexDirection: 'row',
                      justifyContent: 'space-between',
                      paddingVertical: 10,
                      borderBottomWidth: 1,
                      borderBottomColor: colors.border,
                      gap: 16,
                    }}
                  >
                    <Text style={{ fontFamily: fonts.regular, fontSize: 13, color: colors.inkSecondary }}>{label}</Text>
                    <Text style={{ fontFamily: fonts.bold, fontSize: 13, color: colors.ink, flexShrink: 1, textAlign: 'right' }}>
                      {value}
                    </Text>
                  </View>
                ))}

                {/* Signed link, opened in the system browser. The URL carries its
                    own signature, so it works without a panel session. */}
                {detail.data.data.receipt_url && (
                  <View style={{ marginTop: 18 }}>
                    <Button
                      label="View receipt"
                      onPress={() => Linking.openURL(detail.data!.data.receipt_url!)}
                    />
                  </View>
                )}

                {!detail.data.data.receipt_url && (
                  <Text
                    style={{
                      fontFamily: fonts.regular,
                      fontSize: 12,
                      color: colors.outline,
                      marginTop: 18,
                      textAlign: 'center',
                    }}
                  >
                    {detail.data.data.source === 'manual' ? 'No receipt uploaded yet.' : 'Paid online — no receipt upload needed.'}
                  </Text>
                )}
              </ScrollView>
            )}
          </View>
        </View>
      </Modal>
    </View>
  );
}
