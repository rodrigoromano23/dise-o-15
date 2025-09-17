import "../config/env.mjs"; // 🔹 asegura que las variables de entorno estén cargadas
import { createClient } from "@supabase/supabase-js";

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_KEY;

if (!supabaseUrl || !supabaseKey) {
  throw new Error("❌ SUPABASE_URL o SUPABASE_KEY no está definida en .env");
}

export const supabase = createClient(supabaseUrl, supabaseKey);

