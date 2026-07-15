import { createClient } from "@supabase/supabase-js";
const SUPABASE_URL      = "https://reodhfpcnphpcthdktrf.supabase.co";
const SUPABASE_ANON_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJlb2RoZnBjbnBocGN0aGRrdHJmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODM5MzAzMDksImV4cCI6MjA5OTUwNjMwOX0.XQHvQjdZLd_w_2StKWm1GORV5Kuech3AAlt4WevAC9o";
export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
