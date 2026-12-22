// Supabase bağlantı ayarları
// Bu iki bilgi herkese açıktır, burada durması güvenlidir.
const SUPABASE_URL = "https://hyczhplkkwlklbbbrghk.supabase.co";
const SUPABASE_ANAHTAR = "sb_publishable_nWZaCjPc5mvgoRPQaOOxrg_toxl8bLm";

// İnternetten yüklenen "supabase" kütüphanesiyle bağlantıyı kuruyoruz.
// Adını supabaseIstemci koyduk, çünkü "supabase" adı kütüphanenin kendisine ait.
const supabaseIstemci = supabase.createClient(SUPABASE_URL, SUPABASE_ANAHTAR);