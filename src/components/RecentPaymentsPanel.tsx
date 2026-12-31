import { useState } from 'react';
import { Pressable, RefreshControl, ScrollView, Text, TextInput, View } from 'react-native';
import { MaterialIcons } from '@expo/vector-icons';
import * as Linking from 'expo-linking';
import { useRecentPayments } from '@/api/hooks';
import type { RecentPayment } from '@/api/types';
import { Card, EmptyState, ErrorState, Loading, StatusPill } from '@/components/ui';
import { colors, fonts } from '@/theme';

const naira = (n: number) => '₦' + n.toLocaleString('en-NG', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

const lagosTime = (iso: string | null) =>
  iso
    ? new Date(iso).toLocaleString('en-GB', {
        timeZone: 'Africa/Lagos',
        day: 'numeric',
        month: 'short',
        hour: '2-digit',
        minute: '2-digit',
      })
    : '—';

const ago = (iso: string | null) => {
  if (!iso) return '';
  const mins = Math.max(0, Math.round((Date.now() - new Date(iso).getTime()) / 60_000));
  if (mins < 1) return 'just now';
  if (mins < 60) return `${mins} min ago`;
  const hours = Math.round(mins / 60);
  if (hours < 24) return `${hours} h ago`;
  return `${Math.round(hours / 24)} d ago`;
};

const shortDate = (d: string | null) =>
  d ? new Date(d + 'T12:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'short', timeZone: 'UTC' }) : '—';

/**
 * "Someone just paid and booked online": the same list as the admin's
 * Resort Operations → Recent payments, newest payment first, with the
 * references needed to match it to the TGI / Paystack dashboard.
 */
export function RecentPaymentsPanel() {
  const [search, setSearch] = useState('');
  const payments = useRecentPayments(search);
  const rows = payments.data?.data ?? [];

  return (
    <ScrollView
      contentContainerStyle={{ padding: 16, paddingTop: 8, paddingBottom: 40, gap: 12 }}
      keyboardShouldPersistTaps="handled"
      refreshControl={<RefreshControl refreshing={payments.isFetching && !payments.isLoading} onRefresh={() => payments.refetch()} />}
    >
      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, backgroundColor: colors.surface, borderWidth: 1.5, borderColor: colors.border, borderRadius: 12, paddingHorizontal: 12, minHeight: 48 }}>
        <MaterialIcons name="search" size={20} color={colors.outline} />
        <TextInput
          value={search}
          onChangeText={setSearch}
          placeholder="Search reference, guest, phone or email"
          placeholderTextColor={colors.outline}
          autoCapitalize="none"
          autoCorrect={false}
          style={{ flex: 1, fontFamily: fonts.regular, fontSize: 15, color: colors.ink, paddingVertical: 10 }}
        />
      </View>

      <Text style={{ fontFamily: fonts.regular, fontSize: 12, color: colors.inkSecondary }}>
        {payments.data ? `${payments.data.last_24h} paid in the last 24 hours · newest first · Lagos time` : ' '}
      </Text>

      {payments.isLoading && <Loading label="Loading payments…" />}
      {payments.isError && (
        <ErrorState
          message={(payments.error as Error)?.message || 'Could not load payments.'}
          onRetry={() => payments.refetch()}
        />
      )}
      {!payments.isLoading && !payments.isError && rows.length === 0 && (
        <EmptyState
          title={search.trim() ? 'No match' : 'No online payments yet'}
          subtitle={search.trim() ? `Nothing paid matches “${search.trim()}”.` : 'Paid website bookings appear here.'}
        />
      )}

      {rows.map((p) => (
        <PaymentCard key={`${p.type}-${p.id}`} payment={p} />
      ))}
    </ScrollView>
  );
}

function PaymentCard({ payment: p }: { payment: RecentPayment }) {
  const needsReview = p.status !== 'confirmed';

  return (
    <Card>
      <View style={{ flexDirection: 'row', justifyContent: 'space-between', gap: 10 }}>
        <View style={{ flex: 1 }}>
          <Text style={{ fontFamily: fonts.bold, fontSize: 15, color: colors.ink }}>{p.guest_name || 'Guest'}</Text>
          <Text style={{ fontFamily: fonts.regular, fontSize: 12, color: colors.inkSecondary, marginTop: 2 }}>
            {p.type === 'room' ? 'Room' : 'Space'} · {p.unit || '—'} · {shortDate(p.check_in)} → {shortDate(p.check_out)}
          </Text>
        </View>
        <View style={{ alignItems: 'flex-end' }}>
          <Text style={{ fontFamily: fonts.bold, fontSize: 15, color: colors.ink }}>{p.amount ? naira(p.amount) : '—'}</Text>
          <Text style={{ fontFamily: fonts.regular, fontSize: 11, color: colors.outline }}>{p.provider} · excl. fee</Text>
        </View>
      </View>

      <View style={{ flexDirection: 'row', flexWrap: 'wrap', alignItems: 'center', gap: 8, marginTop: 10 }}>
        <StatusPill colour={p.payment_status === 'paid' ? 'green' : 'red'} label={p.payment_status === 'paid' ? 'Paid' : 'Amount differs'} />
        <StatusPill colour={needsReview ? 'amber' : 'green'} label={needsReview ? 'Needs staff review' : 'Confirmed'} />
        <Text style={{ fontFamily: fonts.regular, fontSize: 12, color: colors.inkSecondary }}>
          {lagosTime(p.paid_at)} · {ago(p.paid_at)}
        </Text>
      </View>

      {!!p.guest_phone && (
        <Pressable
          onPress={() => Linking.openURL(`tel:${p.guest_phone}`)}
          accessibilityRole="button"
          accessibilityLabel={`Call ${p.guest_name ?? 'guest'}`}
          style={{ flexDirection: 'row', alignItems: 'center', gap: 6, marginTop: 10, minHeight: 36 }}
        >
          <MaterialIcons name="call" size={16} color={colors.navy} />
          <Text style={{ fontFamily: fonts.bold, fontSize: 13, color: colors.navy }}>{p.guest_phone}</Text>
        </Pressable>
      )}

      <View style={{ marginTop: 8, paddingTop: 8, borderTopWidth: 1, borderTopColor: colors.border, gap: 2 }}>
        <Text selectable style={{ fontFamily: fonts.regular, fontSize: 11, color: colors.inkSecondary }}>
          Ref: {p.payment_reference || '—'}
        </Text>
        {!!p.provider_reference && (
          <Text selectable style={{ fontFamily: fonts.regular, fontSize: 11, color: colors.inkSecondary }}>
            {p.provider}: {p.provider_reference}
          </Text>
        )}
      </View>
    </Card>
  );
}
