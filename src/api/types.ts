import type { StatusColour } from '@/theme/colors';

export type Department =
  | 'main_kitchen'
  | 'grill_kitchen'
  | 'barbecue'
  | 'ice_cream'
  | 'gate_sales'
  | 'hosts'
  | 'front_desk';

export type Me = {
  user: {
    id: number;
    name: string;
    email: string | null;
    phone: string | null;
    department: string | null;
    roles: string[];
  };
  tenant: {
    id: number;
    name: string;
    slug: string;
    logo_url: string | null;
    primary_colour: string;
    enabled_departments: Department[];
    timezone: string;
  } | null;
  prices: {
    gate_ticket: number;
    per_head: number;
    swimming_per_head: number;
  };
};

export type Meal = {
  id: number;
  department: Department;
  name: string;
  category: string | null;
  price: number; // kobo
  prep_time_minutes: number;
  is_available: boolean;
  image_url: string | null;
};

export type OrderItem = {
  id: number;
  meal_id: number;
  name: string;
  unit_price: number; // kobo
  quantity: number;
  prep_time_minutes: number;
  notes: string | null;
};

export type OrderStatus =
  | 'pending'
  | 'accepted'
  | 'declined'
  | 'ready'
  | 'completed'
  | 'cancelled';

export type Order = {
  id: number;
  department: Department;
  status: OrderStatus;
  status_colour: StatusColour;
  table_id: number | null;
  guest_ref: string | null;
  placed_by?: string | null;
  placed_by_phone?: string | null;
  chef?: string | null;
  chef_phone?: string | null;
  placed_at: string | null;
  target_minutes: number;
  due_at: string | null;
  accepted_at: string | null;
  ready_at: string | null;
  completed_at: string | null;
  declined_at: string | null;
  decline_reason: string | null;
  last_nudged_at: string | null;
  expedited_at: string | null;
  total_amount: number; // kobo
  seconds_remaining: number;
  server_time: string;
  items?: OrderItem[];
};

export type Collection<T> = {
  data: T[];
  server_time?: string;
};

export type RevenuePeriod = 'today' | 'week' | 'month';

export type DepartmentRevenue = {
  department: Department;
  revenue: number; // kobo
  tickets: number;
  share: number; // percent of gross
  overdue: number;
  avg_prep_minutes: number | null;
};

export type DelayEntry = { name: string; count: number };

export type RevenueDashboard = {
  period: RevenuePeriod;
  server_time: string;
  total_gross: number; // kobo
  orders_fulfilled: number;
  avg_ticket: number; // kobo
  overdue_count: number;
  avg_delay_minutes: number;
  departments: DepartmentRevenue[];
  delays: {
    chefs: DelayEntry[];
    waitresses: DelayEntry[];
  };
};

/*
|------------------------------------------------------------------------------
| Booking visibility (read-only)
|------------------------------------------------------------------------------
| Mirrors the website's calendar widgets. The server decides which statuses are
| visible and derives every amount, so these types stay dumb on purpose — the
| app must not recompute a price or re-derive a status colour.
*/

export type BookingKind = 'room' | 'space';

/** Statuses the server returns. Only pending and confirmed reach the app. */
export type BookingStatus = 'pending' | 'confirmed';

export type BookingEvent = {
  id: number;
  type: BookingKind;
  reference: string;
  guest_name: string | null;
  unit_name: string | null;
  check_in: string | null;
  check_out: string | null;
  status: BookingStatus;
  payment_status: string | null;
  amount: number;
  /** Spaces only: "Free" for a complimentary space rather than 0.00. */
  amount_label?: string;
  receipt_url: string | null;
  receipt_label?: string;
  source: string;
};

export type BookingDetail = BookingEvent & {
  guest_email: string | null;
  guest_phone: string | null;
  rejection_reason: string | null;
  payment_reference: string | null;
  room?: { id: number; name: string | null; category: string | null; image_url: string | null } | null;
  space?: { id: number; name: string | null; category: string | null; image_url: string | null } | null;
};

export type BookingCalendar = {
  data: BookingEvent[];
  meta: {
    total: number;
    per_page: number;
    current_page: number;
    last_page: number;
    from: string;
    to: string;
    type: 'rooms' | 'spaces' | 'all';
  };
};

/** A room or space in the catalogue, with images already resolved to full URLs. */
export type InventoryUnit = {
  id: number;
  type: BookingKind;
  name: string | null;
  category: string | null;
  description?: string | null;
  capacity?: number | null;
  price: number;
  price_label: string;
  price_unit: string | null;
  is_complimentary?: boolean;
  is_free?: boolean;
  image_url: string | null;
  gallery_urls: string[];
  is_available: boolean;
};

/** GET /api/availability — are these dates free, and if not which nearby ones are. */
export type AvailabilityCheck = {
  available: boolean;
  suggestions: { check_in: string; check_out: string }[];
};

/** GET /api/payments/recent — paid online bookings, newest payment first. */
export type RecentPayment = {
  id: number;
  type: BookingKind;
  unit: string | null;
  guest_name: string | null;
  guest_phone: string | null;
  guest_email: string | null;
  check_in: string | null;
  check_out: string | null;
  amount: number;
  provider: string;
  payment_reference: string | null;
  provider_reference: string | null;
  payment_status: 'paid' | 'amount_mismatch' | string;
  status: string;
  paid_at: string | null;
};
