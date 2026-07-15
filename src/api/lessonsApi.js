import { supabase } from "./supabaseClient";

export async function fetchLessonById(id) {
  const { data, error } = await supabase
    .from("sarab_lessons").select("*").eq("id", id).single();
  if (error) throw new Error("الدرس غير موجود");
  return data;
}

export async function fetchLessonsByCourse(course_id) {
  const { data, error } = await supabase
    .from("sarab_lessons").select("*").eq("course_id", course_id)
    .order("sort_order", { ascending: true });
  if (error) throw new Error("تعذر تحميل الدروس");
  return data;
}

// ── Mock ──────────────────────────────────────────────────────
// import { mockLessons } from "../data/mockLessons";
// export async function fetchLessonById(id) {
//   await new Promise(r => setTimeout(r, 300));
//   const l = mockLessons.find(l => l.id === id);
//   if (!l) throw new Error("الدرس غير موجود");
//   return l;
// }
// export async function fetchLessonsByCourse(course_id) {
//   await new Promise(r => setTimeout(r, 500));
//   return mockLessons.filter(l => l.course_id === course_id).sort((a,b) => a.sort_order - b.sort_order);
// }
