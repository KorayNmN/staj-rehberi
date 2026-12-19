const kartAlani = document.getElementById("kartAlani");
const aramaKutusu = document.getElementById("aramaKutusu");
const bolumKutusu = document.getElementById("bolumKutusu");
const bolumOnerileri = document.getElementById("bolumOnerileri");
const sonucSayisi = document.getElementById("sonucSayisi");

let secilenBolum = ""; 
let aktifIndex = -1;            // klavyeyle işaretlenen önerinin sırası (-1 = hiçbiri)         // şu an seçili olan bölüm ("" = hiçbiri)
let gosterilenOneriler = [];    // listede şu an görünen öneriler

// Her sektörün etiket rengi
const sektorRenkleri = {
  "Savunma": "#dc2626",
  "Teknoloji": "#2563eb",
  "Mühendislik": "#0891b2",
  "Bankacılık": "#ea580c"
};

// Bölümleri Türkçe alfabeye göre sırala
const siraliBolumler = bolumler.slice().sort(function (a, b) {
  return a.localeCompare(b, "tr");
});

// Yazıyı Türkçe kurallarla küçük harfe çevir
function kucukHarf(yazi) {
  return yazi.toLocaleLowerCase("tr");
}

// Bilgi girilmemişse "Bilgi yok" yaz
function degerYaz(deger) {
  if (!deger || deger === "?") {
        return `<span class="bilinmiyor">Doğrulanmadı</span>`;
  }
  return deger;
}
// Şirketin şehir listesini al
// (eski "sehir" yazımı kalmışsa onu da listeye çevirir)
function sehirleriAl(sirket) {
  if (sirket.sehirler) {
    return sirket.sehirler;
  }
  if (sirket.sehir) {
    return [sirket.sehir];
  }
  return [];
}

// ---------- KARTLAR ----------

function kartlariGoster(liste) {
  kartAlani.innerHTML = "";
  sonucSayisi.textContent = `${liste.length} şirket gösteriliyor`;

  if (liste.length === 0) {
    if (secilenBolum !== "") {
      kartAlani.innerHTML = `<p class="bos-mesaj">Bu bölüm için henüz şirket eklenmedi. 😔</p>`;
    } else {
      kartAlani.innerHTML = `<p class="bos-mesaj">Sonuç bulunamadı. 🔍</p>`;
    }
    return;
  }

  liste.forEach(function (sirket) {
    const sirketBolumleri = sirket.bolumler || [];
    const renk = sektorRenkleri[sirket.sektor] || "#6366f1";

    const bolumEtiketleri = sirketBolumleri.map(function (bolum) {
      const seciliMi = bolum === secilenBolum ? "secili" : "";
      return `<span class="bolum ${seciliMi}">${bolum}</span>`;
    }).join("");

    kartAlani.innerHTML += `
      <div class="kart">
        <div class="kart-ust">
          <h2>${sirket.ad}</h2>
          <span class="etiket" style="background-color: ${renk}">${sirket.sektor}</span>
        </div>

        <ul class="bilgiler">
            <li>
            <span class="bilgi-adi">📍 ${sehirleriAl(sirket).length > 1 ? "Şehirler" : "Şehir"}:</span>
            <span class="bilgi-degeri">${degerYaz(sehirleriAl(sirket).join(", "))}</span>
          </li>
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
          <p class="bolum-basligi">🎓 Bölümler:</p>
          <div class="bolum-etiketleri">${bolumEtiketleri}</div>
        </div>

        <a class="buton" href="${sirket.site}" target="_blank">Şirketin sitesine git →</a>
      </div>
    `;
  });
}

// Arama kutusu ve seçili bölüme göre şirketleri filtrele
function filtrele() {
  const aranan = kucukHarf(aramaKutusu.value);

  const sonuc = sirketler.filter(function (sirket) {
    const sirketBolumleri = sirket.bolumler || [];

    const metin = kucukHarf(sirket.ad + " " + sehirleriAl(sirket).join(" ") + " " + sirket.sektor);
    const aramaUyuyor = metin.includes(aranan);

    const bolumUyuyor =
      secilenBolum === "" ||
      sirketBolumleri.includes(secilenBolum) ||
      sirketBolumleri.includes("Tüm bölümler");

    return aramaUyuyor && bolumUyuyor;
  });

  kartlariGoster(sonuc);
}

// ---------- BÖLÜM ÖNERİLERİ ----------

// Yazılan harflere uyan bölümleri bul
function bolumBul(yazi) {
  // 1) Adı yazılan harflerle BAŞLAYAN bölümler (örn. "ma" → Maliye)
  const bastanUyanlar = siraliBolumler.filter(function (bolum) {
    return kucukHarf(bolum).startsWith(yazi);
  });

  // 2) İçindeki bir KELİMESİ yazılan harflerle başlayanlar (örn. "finans" → Bankacılık ve Finans)
  const kelimedenUyanlar = siraliBolumler.filter(function (bolum) {
    const kelimeler = kucukHarf(bolum).split(/[\s-]+/);
    const kelimeUyuyor = kelimeler.some(function (kelime) {
      return kelime.startsWith(yazi);
    });
    return kelimeUyuyor && !bastanUyanlar.includes(bolum);
  });

  return bastanUyanlar.concat(kelimedenUyanlar);
}

// Öneri listesini ekranda göster
// Öneri listesini ekranda göster
function onerileriGoster(liste) {
  gosterilenOneriler = liste;
  aktifIndex = -1;
  bolumOnerileri.innerHTML = "";

  if (liste.length === 0) {
    const li = document.createElement("li");
    li.className = "oneri-yok";
    li.textContent = "Bölüm bulunamadı";
    bolumOnerileri.appendChild(li);
  } else {
    liste.forEach(function (bolum, sira) {
      const li = document.createElement("li");
      li.textContent = bolum;
      li.addEventListener("click", function () {
        bolumSec(bolum);
      });
      li.addEventListener("mouseenter", function () {
        aktifYap(sira);
      });
      bolumOnerileri.appendChild(li);
    });
  }

  bolumOnerileri.classList.add("acik");
}

function onerileriKapat() {
  bolumOnerileri.classList.remove("acik");
  aktifIndex = -1;
}

// Verilen sıradaki öneriyi işaretle
function aktifYap(sira) {
  const satirlar = bolumOnerileri.querySelectorAll("li:not(.oneri-yok)");
  if (satirlar.length === 0) return;

  satirlar.forEach(function (satir) {
    satir.classList.remove("aktif");
  });

  aktifIndex = sira;
  satirlar[sira].classList.add("aktif");
  satirlar[sira].scrollIntoView({ block: "nearest" });
}

// Bir bölüm seçildiğinde
function bolumSec(bolum) {
  bolumKutusu.value = bolum;
  secilenBolum = bolum;
  onerileriKapat();
  filtrele();
}

// Bölüm kutusuna yazı yazıldığında
function bolumYazildi() {
  const yazi = kucukHarf(bolumKutusu.value.trim());
  secilenBolum = "";

  // Kutu boşsa: öneriyi kapat, tüm şirketleri göster
   // Kutu boşsa: tüm bölümleri öner, tüm şirketleri göster
  if (yazi === "") {
      const bulunanlar = bolumBul(yazi);
  onerileriGoster(bulunanlar);

  // Bir şey yazıldıysa ilk öneriyi işaretle
  if (bulunanlar.length > 0) {
    aktifYap(0);
  }

  filtrele();
    return;
  }

  // Bölümün tam adı yazıldıysa otomatik seç
  const tamUyan = siraliBolumler.find(function (bolum) {
    return kucukHarf(bolum) === yazi;
  });
  if (tamUyan) {
    secilenBolum = tamUyan;
  }

  onerileriGoster(bolumBul(yazi));
  filtrele();
}

// ---------- OLAYLAR ----------

bolumKutusu.addEventListener("input", bolumYazildi);
bolumKutusu.addEventListener("focus", bolumYazildi);

// Klavye: ↓ ↑ gezin, Enter seç, Esc kapat
bolumKutusu.addEventListener("keydown", function (olay) {
  const oneriSayisi = gosterilenOneriler.length;

  if (olay.key === "ArrowDown") {
    olay.preventDefault();
    if (!bolumOnerileri.classList.contains("acik")) {
      bolumYazildi();               // liste kapalıysa önce aç
      return;
    }
    if (oneriSayisi === 0) return;
    const sonraki = aktifIndex + 1 >= oneriSayisi ? 0 : aktifIndex + 1;
    aktifYap(sonraki);

  } else if (olay.key === "ArrowUp") {
    olay.preventDefault();
    if (oneriSayisi === 0) return;
    const onceki = aktifIndex - 1 < 0 ? oneriSayisi - 1 : aktifIndex - 1;
    aktifYap(onceki);

  } else if (olay.key === "Enter") {
    if (aktifIndex >= 0) {
      olay.preventDefault();
      bolumSec(gosterilenOneriler[aktifIndex]);
    }

  } else if (olay.key === "Escape") {
    onerileriKapat();
  }
});
// Sayfada başka bir yere tıklanınca listeyi kapat
document.addEventListener("click", function (olay) {
  if (!olay.target.closest(".bolum-arama")) {
    onerileriKapat();
  }
});


aramaKutusu.addEventListener("input", filtrele);

// Sayfa açılınca tüm şirketleri göster
kartlariGoster(sirketler);