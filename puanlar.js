// Ana sayfadaki kartlara ortalama puanları ekler
async function puanlariYukle() {
  // "sirket_puanlari" görünümü her şirketin ortalamasını hazır verir
  const { data, error } = await supabaseIstemci
    .from("sirket_puanlari")
    .select("sirket_id, ortalama, sayi");

  if (error) {
    console.error("Puanlar yüklenemedi:", error.message);
    return; // kartlar puansız görünmeye devam eder
  }

  data.forEach(function (satir) {
    puanlar[satir.sirket_id] = satir;
  });

  filtrele(); // kartları puanlarla birlikte yeniden çiz
}

puanlariYukle();
