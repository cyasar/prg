# Web formu doğrulama mantığı (Python tarafı simülasyonu)
# Tarayıcıdaki JavaScript kontrolü kullanıcıya hız kazandırır;
# sunucudaki Python kontrolü ise gerçek güvenliği sağlar.
def form_dogrula(kullanici_adi, eposta, mesaj):
    hatalar = []
    kullanici_adi = kullanici_adi.strip()
    eposta = eposta.strip()
    mesaj = mesaj.strip()

    if len(kullanici_adi) < 3:
        hatalar.append("Kullanıcı adı en az 3 karakter olmalıdır.")
    if "@" not in eposta or "." not in eposta.split("@")[-1]:
        hatalar.append("Geçerli bir e-posta adresi giriniz.")
    if "<script>" in mesaj.lower():
        hatalar.append("Mesaj içinde izin verilmeyen HTML etiketi var.")
    return hatalar


ornekler = [
    ("ayse", "ayse@ornek.edu.tr", "Merhaba, raporu yükledim."),
    ("al", "yanlis-posta", "<script>alert(1)</script>"),
]
for ad, posta, msj in ornekler:
    sonuc = form_dogrula(ad, posta, msj)
    if not sonuc:
        print(f"KABUL ({ad}): Form doğrulandı.")
    else:
        print(f"RED   ({ad}):", " | ".join(sonuc))
