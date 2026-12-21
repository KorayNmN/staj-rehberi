const detayAlani = document.getElementById("detayAlani");

// Adresteki "?id=..." kısmını oku
const adres = new URLSearchParams(window.location.search);
const id = adres.get("id");

// Listeden bu id'ye sahip şirketi bul
const sirket = sirketler.find(function (s) {
  return slugYap(s.ad) === id;
});

if (!sirket) {
  detayAlani.innerHTML = `
    <div class="detay-kart">
      <p class="bos-mesaj">Şirket bulunamadı. 😔 <a href="index.html">Listeye dön</a></p>
    </div>
  `;
} else {
  // Tarayıcı sekmesinin başlığını şirket adı yap
  document.title = sirket.ad + " | Staj Rehberi";

  const renk = sektorRenkleri[sirket.sektor] || "#6366f1";
  const sehirler = sehirleriAl(sirket);

  const bolumEtiketleri = (sirket.bolumler || []).map(function (bolum) {
    return `<span class="bolum">${bolum}</span>`;
  }).join("");
    // Staj sayfası varsa iki buton, yoksa tek buton göster
  let linkButonlari;
  if (sirket.stajSayfasi) {
    linkButonlari = `
      <div class="detay-butonlar">
        <a class="buton" href="${sirket.stajSayfasi}" target="_blank">Staj sayfasına git ↗</a>
        <a class="buton ikincil" href="${sirket.site}" target="_blank">Ana site ↗</a>
      </div>
    `;
  } else {
    linkButonlari = `<a class="buton" href="${sirket.site}" target="_blank">Şirketin sitesine git ↗</a>`;
  }

  detayAlani.innerHTML = `
    <div class="detay-kart">
      <div class="kart-ust">
        <h1>${sirket.ad}</h1>
        <span class="etiket" style="background-color: ${renk}">${sirket.sektor}</span>
      </div>

      <ul class="bilgiler">
        <li>
          <span class="bilgi-adi">📍 ${sehirler.length > 1 ? "Staj yapılan şehirler" : "Staj yapılan şehir"}:</span>
          <span class="bilgi-degeri">${degerYaz(sehirler.join(", "))}</span>
        </li>
        <li>
          <span class="bilgi-adi">📋 Zorunlu staj:</span>
          <span class="bilgi-degeri">${degerYaz(sirket.zorunluStaj)}</span>
        </li>
        <li>
          <span class="bilgi-adi">💰 Ücretli:</span>
          <span class="bilgi-degeri">${degerYaz(sirket.ucretli)}</span>
        </li>
      </ul>

      <div>
        <p class="bolum-basligi">🎓 Stajyer aldığı bölümler:</p>
        <div class="bolum-etiketleri">${bolumEtiketleri}</div>
      </div>

            ${linkButonlari}
    </div>

    <section class="detay-kart">
      <h2>💬 Öğrenci yorumları</h2>
      <p class="bilinmiyor">Henüz yorum yok. Yorum yazma özelliği yakında eklenecek.</p>
    </section>
  `;
}