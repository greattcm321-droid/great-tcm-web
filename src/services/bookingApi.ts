// 網站預約 API：經 Supabase Edge Function 查空位同落預約，唔直連資料庫。
// anon key 係公開金鑰，真正權限由後台 SQL function 控制。
const BOOKING_API_URL =
  'https://acpjdpxagindbmfpxedg.supabase.co/functions/v1/booking-api';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFjcGpkcHhhZ2luZGJtZnB4ZWRnIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzkwMjA3MTgsImV4cCI6MjA5NDU5NjcxOH0.P9Vbo895N_UfjGUSuglkdim9AIlULciTlxB7u27eyxA';

export interface BookingDay {
  date: string; // YYYY-MM-DD
  morning: string[]; // HH:MM
  afternoon: string[];
}

export interface CreateBookingResult {
  ok: boolean;
  booking_ref?: string;
  date?: string;
  time?: string;
  status?: string;
  error?: string;
}

async function callBookingApi(body: Record<string, unknown>) {
  const res = await fetch(BOOKING_API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      apikey: SUPABASE_ANON_KEY,
      Authorization: `Bearer ${SUPABASE_ANON_KEY}`,
    },
    body: JSON.stringify(body),
  });
  return res.json();
}

export async function fetchAvailability(): Promise<BookingDay[]> {
  const data = await callBookingApi({ action: 'availability' });
  if (!data?.ok || !Array.isArray(data.days)) {
    throw new Error(data?.error ?? 'availability_failed');
  }
  return data.days as BookingDay[];
}

export async function createBooking(params: {
  name: string;
  phone: string;
  date: string;
  time: string;
  specialty: string;
  notes: string;
  consent: boolean;
}): Promise<CreateBookingResult> {
  return callBookingApi({ action: 'create', ...params });
}
