// src/api/authApi.js
// Handles student authentication against sarab_students table.
// Swap adapters by uncommenting — the screen never changes.

import { mockStudents } from "../data/mockStudents";

const SUPABASE_URL = process.env.EXPO_PUBLIC_SUPABASE_URL;
const SUPABASE_KEY = process.env.EXPO_PUBLIC_SUPABASE_ANON_KEY;

// ── ADAPTER 1: Mock (development) ────────────────────────────
export async function loginStudent({ phone, password }) {
  await new Promise(r => setTimeout(r, 700)); // simulate latency
  const student = mockStudents.find(
    s => s.phone === phone && s.password_hash === password
  );
  if (!student) throw new Error("رقم الهاتف أو كلمة المرور غير صحيحة");
  return student; // returns { id, full_name, phone, grade, subscribed_at }
}

// ── ADAPTER 2: Supabase (uncomment when ready) ───────────────
// export async function loginStudent({ phone, password }) {
//   const res = await fetch(
//     `${SUPABASE_URL}/rest/v1/sarab_students?phone=eq.${phone}&select=*`,
//     { headers: { apikey: SUPABASE_KEY, Authorization: `Bearer ${SUPABASE_KEY}` } }
//   );
//   if (!res.ok) throw new Error("خطأ في الاتصال بالخادم");
//   const rows = await res.json();
//   if (rows.length === 0) throw new Error("رقم الهاتف أو كلمة المرور غير صحيحة");
//   const student = rows[0];
//   // NOTE: In production, use bcrypt comparison server-side (Edge Function).
//   // Never compare hashes client-side in production.
//   if (student.password_hash !== password) throw new Error("رقم الهاتف أو كلمة المرور غير صحيحة");
//   return student;
// }
