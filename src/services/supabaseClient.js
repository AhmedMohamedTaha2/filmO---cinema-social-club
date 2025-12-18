import { createClient } from "@supabase/supabase-js";

// تأكد من وضع القيم الصحيحة في ملف .env الخاص بك
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseKey) {
  // Supabase URL or Key is missing - check your .env file
}

export const supabase = createClient(supabaseUrl, supabaseKey);
