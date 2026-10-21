import type { Department } from '@/api/types';

/**
 * Role is assigned by the business and delivered in /api/me — the user never
 * picks it. This maps the seeded role names to the home each lands on. Order
 * matters: the most privileged matching role wins.
 */
export type HomeKind = 'manager' | 'ceo' | 'waitress' | 'chef' | 'host';

export function homeForRoles(roles: string[]): HomeKind {
  if (roles.includes('Manager') || roles.includes('Super Admin') || roles.includes('Admin')) {
    return 'manager';
  }
  if (roles.includes('CEO')) return 'ceo';
  if (roles.includes('Chef')) return 'chef';
  if (roles.includes('Host') || roles.includes('Front Desk')) return 'host';
  return 'waitress'; // Waiter and any floor role
}

export const HOME_ROUTE: Record<HomeKind, string> = {
  manager: '/(app)/board',
  ceo: '/(app)/revenue',
  waitress: '/(app)/order',
  chef: '/(app)/kitchen',
  host: '/(app)/bookings',
};

/** The full catalogue a business can enable, for the onboarding/setup screen. */
export const KITCHEN_DEPARTMENTS: Department[] = ['main_kitchen', 'grill_kitchen', 'barbecue', 'ice_cream'];
export const SERVICE_DEPARTMENTS: Department[] = ['gate_sales', 'hosts', 'front_desk'];

/** Human label for a department key. */
export function departmentLabel(dept: Department | string): string {
  const map: Record<string, string> = {
    main_kitchen: 'Main Kitchen',
    grill_kitchen: 'Grill Kitchen',
    barbecue: 'Barbecue Hut',
    ice_cream: 'Ice Cream Counter',
    gate_sales: 'Gate Sales',
    hosts: 'Hosts',
    front_desk: 'Front Desk',
  };
  return map[dept] ?? dept;
}

/**
 * Roles the API lets read bookings. MUST match the hospi.role list on
 * /api/bookings/* in routes/api.php — if the app shows the tab to a role the
 * server refuses, the user just gets a 403 they cannot act on.
 *
 * Note Front Desk is absent. homeForRoles() lumps it in with 'host', but the
 * brief gives booking visibility to CEO, Manager and Host only, and the server
 * agrees.
 */
export const BOOKING_VIEWER_ROLES = [
  'CEO',
  'Manager',
  'Super Admin',
  'Admin',
  'Space Host',
  'Host',
] as const;

export function canViewBookings(roles: string[]): boolean {
  return roles.some((role) => (BOOKING_VIEWER_ROLES as readonly string[]).includes(role));
}
