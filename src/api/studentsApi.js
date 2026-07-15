import { supabase } from "./supabaseClient";

export async function loginStudent({ phone, password }) {
  const { data, error } = await supabase
    .from("sarab_students").select("*").eq("phone", phone).single();
  if (error || !data) throw new Error("الرقم غير مسجل");
  if (data.password_hash !== password) throw new Error("كلمة المرور غير صحيحة");
  return data;
}

// ── Mock ──────────────────────────────────────────────────────
// import { mockStudents } from "../data/mockStudents";
// export async function loginStudent({ phone, password }) {
//   await new Promise(r => setTimeout(r, 700));
//   const s = mockStudents.find(s => s.phone === phone);
//   if (!s) throw new Error("الرقم غير مسجل");
//   if (s.password_hash !== `hashed_${password}`) throw new Error("كلمة المرور غير صحيحة");
//   return s;
// }
