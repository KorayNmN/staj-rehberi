const girisSekmesi = document.getElementById("girisSekmesi");
const kayitSekmesi = document.getElementById("kayitSekmesi");
const girisFormu = document.getElementById("girisFormu");
const kayitFormu = document.getElementById("kayitFormu");
const mesaj = document.getElementById("mesaj");
const girisEposta = document.getElementById("girisEposta");
const beniHatirla = document.getElementById("beniHatirla");
const sifremiUnuttum = document.getElementById("sifremiUnuttum");

// ---------- Yardımcılar ----------
function mesajGoster(yazi, tur) {
  mesaj.textContent = yazi;
  mesaj.className = "mesaj " + tur; // tur: "hata" veya "basarili"
}

// Supabase'in İngilizce hata mesajlarını Türkçeye çevirir
function hataCevir(hata) {
  const m = hata.message;
  if (m.includes("Invalid login credentials")) return "E-posta veya şifre hatalı.";
  if (m.includes("Email not confirmed")) return "Önce e-postana gelen doğrulama linkine tıklamalısın.";
  if (m.includes("already registered")) return "Bu e-posta ile zaten kayıt olunmuş.";
  if (m.includes("Password should be")) return "Şifre çok kısa.";
  if (m.includes("rate limit") || m.includes("security purposes")) return "Çok fazla deneme yapıldı, biraz sonra tekrar dene.";
  return "Bir hata oluştu: " + m;
}

// ---------- Sekme değiştirme ----------
function sekmeAc(hangisi) {
  const girisMi = hangisi === "giris";
  girisSekmesi.classList.toggle("aktif", girisMi);
  kayitSekmesi.classList.toggle("aktif", !girisMi);
  girisFormu.classList.toggle("gizli", !girisMi);
  kayitFormu.classList.toggle("gizli", girisMi);
  mesajGoster("", "");
}
girisSekmesi.addEventListener("click", function () { sekmeAc("giris"); });
kayitSekmesi.addEventListener("click", function () { sekmeAc("kayit"); });

// ---------- Hatırlanan e-postayı kutuya yaz ----------
const sonEposta = localStorage.getItem("sonEposta");
if (sonEposta) {
  girisEposta.value = sonEposta;
  beniHatirla.checked = true;
}

// ---------- Giriş yap ----------
girisFormu.addEventListener("submit", async function (olay) {
  olay.preventDefault();
  const buton = girisFormu.querySelector("button");
  buton.disabled = true;

  const { error } = await supabaseIstemci.auth.signInWithPassword({
    email: girisEposta.value.trim(),
    password: document.getElementById("girisSifre").value
  });

  buton.disabled = false;
  if (error) {
    mesajGoster(hataCevir(error), "hata");
    return;
  }

  // Kutu işaretliyse e-postayı bu cihazda sakla, değilse sil
  if (beniHatirla.checked) {
    localStorage.setItem("sonEposta", girisEposta.value.trim());
  } else {
    localStorage.removeItem("sonEposta");
  }

  mesajGoster("Giriş başarılı! Yönlendiriliyorsun... ✅", "basarili");
  window.location.href = "index.html";
});

// ---------- Kayıt ol ----------
kayitFormu.addEventListener("submit", async function (olay) {
  olay.preventDefault();
  const buton = kayitFormu.querySelector("button");
  buton.disabled = true;

  const { data, error } = await supabaseIstemci.auth.signUp({
    email: document.getElementById("kayitEposta").value.trim(),
    password: document.getElementById("kayitSifre").value,
    options: {
      data: { takma_ad: document.getElementById("kayitTakmaAd").value.trim() }
    }
  });

  buton.disabled = false;
  if (error) {
    mesajGoster(hataCevir(error), "hata");
    return;
  }

  if (data.session) {
    window.location.href = "index.html";
  } else {
    mesajGoster("Kayıt alındı! 📩 E-postana gelen doğrulama linkine tıkla, sonra giriş yapabilirsin.", "basarili");
    kayitFormu.reset();
  }
});

// ---------- Şifremi unuttum ----------
sifremiUnuttum.addEventListener("click", async function () {
  const eposta = girisEposta.value.trim();

  if (!eposta || !girisEposta.checkValidity()) {
    mesajGoster("Önce yukarıya e-posta adresini yaz, sonra tekrar tıkla.", "hata");
    girisEposta.focus();
    return;
  }

  sifremiUnuttum.disabled = true;
  mesajGoster("Gönderiliyor...", "");

  const { error } = await supabaseIstemci.auth.resetPasswordForEmail(eposta, {
    redirectTo: new URL("sifre.html", window.location.href).href
  });

  sifremiUnuttum.disabled = false;

  if (error) {
    mesajGoster(hataCevir(error), "hata");
    return;
  }
  mesajGoster("Bu e-postayla kayıtlı bir hesap varsa şifre yenileme linki gönderdik. 📩", "basarili");
});