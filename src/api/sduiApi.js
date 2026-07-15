import { supabase } from "./supabaseClient";

export async function fetchSduiLayout() {
  const { data, error } = await supabase
    .from("sarab_sdui_layout").select("*, sarab_lessons(*)")
    .eq("is_visible", true).order("sort_order", { ascending: true });
  if (error) throw new Error("تعذر تحميل الواجهة");
  return data;
}

// ── Mock ──────────────────────────────────────────────────────
// import { mockSduiLayout } from "../data/mockSduiLayout";
// export async function fetchSduiLayout() {
//   await new Promise(r => setTimeout(r, 600));
//   return mockSduiLayout.filter(i => i.is_visible).sort((a,b) => a.sort_order - b.sort_order);
// }
