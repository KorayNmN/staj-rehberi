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
      <p id="ortalamaPuan" class="ortalama-puan"></p>
      <div id="yorumFormAlani"></div>
      <div id="yorumListesi"><p class="yukleniyor">Yorumlar yükleniyor...</p></div>
    </section>
        <section class="detay-kart">
      <h2>💡 Bilgi öner</h2>
      <p class="yorum-bos">Eksik veya yanlış bir bilgi mi gördün? Bize bildir, kontrol edip güncelleyelim.</p>
      <div id="oneriAlani"></div>
    </section>
  `;
}

// ===================== YORUMLAR =====================
const sirketId = sirket ? slugYap(sirket.ad) : null;
let aktifKullanici = null; // giriş yapan kişi (yoksa null)

// ---------- Form: giriş yapılmışsa yazı alanı, yapılmamışsa uyarı ----------
function yorumFormunuGoster() {
  const alan = document.getElementById("yorumFormAlani");

  if (!aktifKullanici) {
    alan.innerHTML = `<p class="yorum-uyari">✍️ Yorum yapmak için <a href="giris.html">giriş yap</a>.</p>`;
    return;
  }

  alan.innerHTML = `
    <form id="yorumFormu" class="yorum-formu">
      <fieldset class="yildizlar">
        <legend>Puanın:</legend>
        ${[1, 2, 3, 4, 5].map(function (sayi) {
          return `<label class="yildiz">
            <input type="radio" name="puan" value="${sayi}" aria-label="${sayi} yıldız" required>★
          </label>`;
        }).join("")}
      </fieldset>
      <textarea id="yorumMetni" rows="4" minlength="10" maxlength="1000" required
        placeholder="Staj deneyimini paylaş: başvuru süreci, çalışma ortamı, öğrendiklerin..."></textarea>
      <div class="yorum-formu-alt">
        <span id="karakterSayaci" class="karakter-sayaci">0 / 1000</span>
        <button type="submit" class="buton">Yorum yap</button>
      </div>
      <p id="yorumMesaj" class="mesaj"></p>
    </form>`;

  const yorumMetni = document.getElementById("yorumMetni");
  const karakterSayaci = document.getElementById("karakterSayaci");
  const yorumMesaj = document.getElementById("yorumMesaj");
  const form = document.getElementById("yorumFormu");

  // Yazdıkça karakter sayacı
  yorumMetni.addEventListener("input", function () {
    karakterSayaci.textContent = yorumMetni.value.length + " / 1000";
  });

  // Gönder
  form.addEventListener("submit", async function (olay) {
    olay.preventDefault();
    const buton = form.querySelector("button");
    buton.disabled = true;

    const { error } = await supabaseIstemci
      .from("yorumlar")
      .insert({
        sirket_id: sirketId,
        metin: yorumMetni.value.trim(),
        puan: Number(form.elements.puan.value) // seçilen yıldız (1-5)
      });

    buton.disabled = false;

    if (error) {
      yorumMesaj.className = "mesaj hata";
      if (error.code === "23505") {
        yorumMesaj.textContent = "Bu şirkete zaten yorum yaptın. Yenisini yazmak için eskisini silebilirsin.";
      } else if (error.code === "23514") {
        yorumMesaj.textContent = "Yorum en az 10 karakter olmalı.";
      } else {
        yorumMesaj.textContent = "Yorum gönderilemedi: " + error.message;
      }
      return;
    }

    form.reset();
    karakterSayaci.textContent = "0 / 1000";
    yorumMesaj.className = "mesaj basarili";
    yorumMesaj.textContent = "Yorumun eklendi, teşekkürler! 🎉";
    yorumlariYukle();
  });
}

// ---------- Yorumların üstündeki ortalama puan ----------
function ortalamayiGoster(yorumlar) {
  const alan = document.getElementById("ortalamaPuan");

  if (yorumlar.length === 0) {
    alan.textContent = "";
    return;
  }

  // Bütün puanları topla, yorum sayısına böl
  let toplam = 0;
  yorumlar.forEach(function (yorum) {
    toplam += yorum.puan;
  });
  const ortalama = toplam / yorumlar.length;

  alan.textContent = `⭐ ${puanYaz(ortalama)} / 5 (${yorumlar.length} yorum)`;
}

// ---------- Yorumları veritabanından çek ve listele ----------
async function yorumlariYukle() {
  const liste = document.getElementById("yorumListesi");

  const { data, error } = await supabaseIstemci
    .from("yorumlar")
    .select("id, kullanici_id, takma_ad, metin, puan, olusturma_tarihi")
    .eq("sirket_id", sirketId)                          // sadece bu şirketin yorumları
    .order("olusturma_tarihi", { ascending: false });   // en yeni en üstte

  liste.innerHTML = "";

  if (error) {
    liste.innerHTML = `<p class="yorum-bos">Yorumlar yüklenemedi. 😔</p>`;
    return;
  }

  ortalamayiGoster(data);

  if (data.length === 0) {
    liste.innerHTML = `<p class="yorum-bos">Henüz yorum yok. İlk yorumu sen yaz! ✍️</p>`;
    return;
  }

  data.forEach(function (yorum) {
    liste.appendChild(yorumKartiOlustur(yorum));
  });
}

// ---------- Tek bir yorum kartı ----------
// Kullanıcının yazdığı her şeyi textContent ile koyuyoruz (güvenlik).
function yorumKartiOlustur(yorum) {
  const kart = document.createElement("div");
  kart.className = "yorum";

  const ust = document.createElement("div");
  ust.className = "yorum-ust";

  const ad = document.createElement("strong");
  ad.textContent = "👤 " + yorum.takma_ad;

  const tarih = document.createElement("span");
  tarih.className = "yorum-tarih";
  tarih.textContent = new Date(yorum.olusturma_tarihi).toLocaleDateString("tr-TR", {
    day: "numeric", month: "long", year: "numeric"
  });

  ust.appendChild(ad);
  ust.appendChild(tarih);

  // Verilen puan: 4 → ★★★★☆
  const puan = document.createElement("p");
  puan.className = "yorum-puan";
  puan.textContent = "★".repeat(yorum.puan) + "☆".repeat(5 - yorum.puan);
  puan.setAttribute("role", "img");
  puan.setAttribute("aria-label", yorum.puan + " / 5 yıldız");

  const metin = document.createElement("p");
  metin.className = "yorum-metni";
  metin.textContent = yorum.metin;

  kart.appendChild(ust);
  kart.appendChild(puan);
  kart.appendChild(metin);

  // Yorum giriş yapan kişiye aitse "Sil" butonu göster
  if (aktifKullanici && aktifKullanici.id === yorum.kullanici_id) {
    const sil = document.createElement("button");
    sil.className = "yorum-sil";
    sil.textContent = "🗑️ Yorumumu sil";
    sil.addEventListener("click", async function () {
      if (!confirm("Yorumunu silmek istediğine emin misin?")) return;
      const { error } = await supabaseIstemci.from("yorumlar").delete().eq("id", yorum.id);
      if (error) {
        alert("Silinemedi: " + error.message);
        return;
      }
      yorumlariYukle();
    });
    kart.appendChild(sil);
  }
    // Yorum başkasına aitse "Şikâyet et" butonu göster
  if (!aktifKullanici || aktifKullanici.id !== yorum.kullanici_id) {
    kart.appendChild(sikayetAlaniOlustur(yorum));
  }

  return kart;
}

// ===================== BİLGİ ÖNER =====================
function oneriFormunuGoster() {
  const alan = document.getElementById("oneriAlani");

  if (!aktifKullanici) {
    alan.innerHTML = `<p class="yorum-uyari">Bilgi önermek için <a href="giris.html">giriş yap</a>.</p>`;
    return;
  }

  alan.innerHTML = `
    <form id="oneriFormu" class="yorum-formu">
      <select id="oneriKonusu" required>
        <option value="">Hangi bilgi?</option>
        <option>Zorunlu staj</option>
        <option>Ücret</option>
        <option>Şehir</option>
        <option>Bölümler</option>
        <option>Link</option>
        <option>Diğer</option>
      </select>
      <textarea id="oneriMesaji" rows="3" minlength="10" maxlength="500" required
        placeholder="Örn: 2026 yazında burada zorunlu stajımı yaptım, kabul ediyorlar."></textarea>
      <button type="submit" class="buton">Gönder</button>
      <p id="oneriSonuc" class="mesaj"></p>
    </form>`;

  const form = document.getElementById("oneriFormu");
  const sonuc = document.getElementById("oneriSonuc");

  form.addEventListener("submit", async function (olay) {
    olay.preventDefault();
    const buton = form.querySelector("button");
    buton.disabled = true;

    const { error } = await supabaseIstemci.from("oneriler").insert({
      sirket_id: sirketId,
      alan: document.getElementById("oneriKonusu").value,
      mesaj: document.getElementById("oneriMesaji").value.trim()
    });

    buton.disabled = false;

    if (error) {
      sonuc.className = "mesaj hata";
      if (error.code === "23505") {
        sonuc.textContent = "Bu konuda zaten bir öneri gönderdin, inceliyoruz.";
      } else if (error.code === "23514") {
        sonuc.textContent = "Mesaj en az 10 karakter olmalı.";
      } else {
        sonuc.textContent = "Gönderilemedi: " + error.message;
      }
      return;
    }

    form.reset();
    sonuc.className = "mesaj basarili";
    sonuc.textContent = "Teşekkürler! Önerini kontrol edeceğiz. 🎉";
  });
}
// ===================== ŞİKÂYET =====================
const sikayetSebepleri = [
  "Hakaret veya küfür",
  "Yanlış bilgi",
  "Kişisel bilgi içeriyor",
  "Reklam veya spam",
  "Diğer"
];

function sikayetAlaniOlustur(yorum) {
  const alan = document.createElement("div");
  alan.className = "sikayet";

  const ac = document.createElement("button");
  ac.className = "sikayet-ac";
  ac.textContent = "🚩 Şikâyet et";
  alan.appendChild(ac);

  ac.addEventListener("click", function () {
    if (!aktifKullanici) {
      alan.innerHTML = `<span>Şikâyet etmek için <a href="giris.html">giriş yap</a>.</span>`;
      return;
    }

    // Butonun yerine sebep listesi ve gönder/vazgeç butonları koy
    alan.innerHTML = `
      <select>
        ${sikayetSebepleri.map(function (s) { return `<option>${s}</option>`; }).join("")}
      </select>
      <button class="sikayet-gonder">Gönder</button>
      <button class="sikayet-ac">Vazgeç</button>`;

    alan.querySelector(".sikayet-ac").addEventListener("click", function () {
      alan.replaceWith(sikayetAlaniOlustur(yorum)); // ilk haline dön
    });

    const gonder = alan.querySelector(".sikayet-gonder");
    gonder.addEventListener("click", async function () {
      gonder.disabled = true;

      const { error } = await supabaseIstemci.from("sikayetler").insert({
        yorum_id: yorum.id,
        sebep: alan.querySelector("select").value
      });

      if (!error) {
        alan.textContent = "Şikâyetin alındı, inceleyeceğiz. Teşekkürler.";
      } else if (error.code === "23505") {
        alan.textContent = "Bu yorumu zaten şikâyet ettin.";
      } else {
        alan.textContent = "Gönderilemedi: " + error.message;
      }
    });
  });

  return alan;
}

// ---------- Başlat ----------
let sonKullaniciId; // formları gereksiz yere yeniden çizmemek için

if (sirket) {
  supabaseIstemci.auth.onAuthStateChange(function (olay, oturum) {
    aktifKullanici = oturum ? oturum.user : null;
    const yeniId = aktifKullanici ? aktifKullanici.id : null;

    if (yeniId === sonKullaniciId) return; // kullanıcı değişmediyse dokunma
    sonKullaniciId = yeniId;

    yorumFormunuGoster();
    oneriFormunuGoster();
    yorumlariYukle();
  });
}
