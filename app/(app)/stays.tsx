import { useState } from 'react';
import { Image, Pressable, RefreshControl, ScrollView, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useInventory, useMe } from '@/api/hooks';
import type { BookingKind, InventoryUnit } from '@/api/types';
import { AppHeader } from '@/components/AppHeader';
import { AvailabilitySheet } from '@/components/AvailabilitySheet';
import { Button, Card, EmptyState, ErrorState, Loading, StatusPill } from '@/components/ui';
import { colors, fonts } from '@/theme';

const TABS: { key: BookingKind; label: string }[] = [
  { key: 'room', label: 'Rooms' },
  { key: 'space', label: 'Spaces' },
];

/**
 * Rooms & Spaces catalogue: images, prices, features.
 *
 * Image URLs arrive already resolved from the API. The app must NOT build them
 * from a raw path — the public website shipped broken for exactly that reason,
 * every space falling back to one hardcoded picture.
 */
export default function StaysScreen() {
  const me = useMe();
  const [tab, setTab] = useState<BookingKind>('room');
  const inventory = useInventory(tab);
  const [checking, setChecking] = useState<InventoryUnit | null>(null);

  if (!me.data) {
    return (
      <View style={{ flex: 1, backgroundColor: colors.bg }}>
        <Loading label="Loading your workspace…" />
      </View>
    );
  }

  const units = inventory.data?.data ?? [];

  return (
    <View style={{ flex: 1, backgroundColor: colors.bg }}>
      <SafeAreaView edges={['top']} style={{ backgroundColor: colors.surface }}>
        <AppHeader me={me.data} subtitle="Rooms & Spaces" />
      </SafeAreaView>

      <View style={{ flexDirection: 'row', gap: 8, padding: 16, paddingBottom: 8 }}>
        {TABS.map(({ key, label }) => {
          const active = tab === key;
          return (
            <Pressable
              key={key}
              onPress={() => setTab(key)}
              style={{
                paddingVertical: 10,
                paddingHorizontal: 20,
                borderRadius: 999,
                backgroundColor: active ? colors.navy : colors.surface,
                borderWidth: 1,
                borderColor: active ? colors.navy : colors.border,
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
              </Text>
            </Pressable>
          );
        })}
      </View>

      <ScrollView
        contentContainerStyle={{ padding: 16, paddingTop: 8, paddingBottom: 40 }}
        refreshControl={
          <RefreshControl
            refreshing={inventory.isFetching && !inventory.isLoading}
            onRefresh={() => inventory.refetch()}
          />
        }
      >
        {inventory.isLoading && <Loading label="Loading catalogue…" />}

        {inventory.isError && (
          <ErrorState
            message={
              (inventory.error as Error)?.message?.includes('Network')
                ? 'You appear to be offline. Pull down to retry once you have a connection.'
                : (inventory.error as Error)?.message || 'Could not load the catalogue.'
            }
            onRetry={() => inventory.refetch()}
          />
        )}

        {!inventory.isLoading && !inventory.isError && units.length === 0 && (
          <EmptyState
            title={tab === 'room' ? 'No rooms yet' : 'No spaces yet'}
            subtitle="Rooms and spaces are managed in the web admin."
          />
        )}

        {units.map((unit: InventoryUnit) => (
          <View key={`${unit.type}-${unit.id}`} style={{ marginBottom: 14 }}>
            <Card>
              {unit.image_url ? (
                <Image
                  source={{ uri: unit.image_url }}
                  style={{ width: '100%', height: 160, borderRadius: 12, marginBottom: 12, backgroundColor: colors.fillLow }}
                  resizeMode="cover"
                />
              ) : (
                <View
                  style={{
                    width: '100%',
                    height: 160,
                    borderRadius: 12,
                    marginBottom: 12,
                    backgroundColor: colors.fillLow,
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <Text style={{ fontFamily: fonts.regular, fontSize: 12, color: colors.outline }}>No photo</Text>
                </View>
              )}

              <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start', gap: 12 }}>
                <View style={{ flex: 1 }}>
                  <Text style={{ fontFamily: fonts.bold, fontSize: 16, color: colors.ink }}>{unit.name || '—'}</Text>

                  {!!unit.category && (
                    <Text style={{ fontFamily: fonts.regular, fontSize: 12, color: colors.inkSecondary, marginTop: 2 }}>
                      {unit.category}
                    </Text>
                  )}

                  {!!unit.capacity && (
                    <Text style={{ fontFamily: fonts.regular, fontSize: 12, color: colors.inkSecondary, marginTop: 4 }}>
                      Up to {unit.capacity} guests
                    </Text>
                  )}

                  {!!unit.description && (
                    <Text
                      style={{ fontFamily: fonts.regular, fontSize: 12, color: colors.inkSecondary, marginTop: 6 }}
                      numberOfLines={3}
                    >
                      {unit.description}
                    </Text>
                  )}
                </View>

                <View style={{ alignItems: 'flex-end', gap: 6 }}>
                  {/* price_label is the server's wording, so a complimentary
                      space reads "Free" and never "₦0.00". */}
                  <Text style={{ fontFamily: fonts.bold, fontSize: 15, color: colors.ink }}>{unit.price_label}</Text>

                  {!!unit.price_unit && (
                    <Text style={{ fontFamily: fonts.regular, fontSize: 11, color: colors.outline }}>{unit.price_unit}</Text>
                  )}

                  <StatusPill
                    colour={unit.is_available ? 'green' : 'grey'}
                    label={unit.is_available ? 'Free tonight' : 'Booked tonight'}
                  />
                </View>
              </View>

              {unit.gallery_urls.length > 1 && (
                <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginTop: 12 }}>
                  {unit.gallery_urls.slice(1).map((url) => (
                    <Image
                      key={url}
                      source={{ uri: url }}
                      style={{
                        width: 84,
                        height: 64,
                        borderRadius: 8,
                        marginRight: 8,
                        backgroundColor: colors.fillLow,
                      }}
                      resizeMode="cover"
                    />
                  ))}
                </ScrollView>
              )}

              {/* Being booked tonight never means booked every night: check any dates. */}
              <View style={{ marginTop: 12 }}>
                <Button label="Check availability" variant="secondary" onPress={() => setChecking(unit)} />
              </View>
            </Card>
          </View>
        ))}
      </ScrollView>

      <AvailabilitySheet unit={checking} onClose={() => setChecking(null)} />
    </View>
  );
}
