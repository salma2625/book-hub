import { createClient } from "@supabase/supabase-js";

// TEMP: hardcoded values so it works even if .env is misconfigured
const supabaseUrl = "https://zydkjyndbdryejptpgmb.supabase.co";
const supabaseAnonKey = "sb_publishable_g7CgLn1J9HahPE2Ef-CLFQ_15DZ1esr";

export const supabase = createClient(supabaseUrl, supabaseAnonKey);


