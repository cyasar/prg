# Final Tekrar: Tüm dönemi birleştiren algoritma & kütüphane programı
# (Değişken, Koşul, Döngü, Liste, Fonksiyon, Sınıf, String, hashlib, try/except)
import hashlib


class OlayKaydi:
    def __init__(self, ip, durum):
        self.ip = ip
        self.durum = durum

    def ozet_kodu(self):
        return hashlib.sha256(f"{self.ip}:{self.durum}".encode("utf-8")).hexdigest()[:8]


def loglari_analiz_et(ham_satirlar):
    basarisiz_sayac = {}
    gecerli_sayisi = 0

    for satir in ham_satirlar:
        parcalar = satir.strip().split("|")
        if len(parcalar) != 2:       # Bozuk satırı atla (guard clause)
            continue
        kayit = OlayKaydi(parcalar[0].strip(), parcalar[1].strip().upper())
        gecerli_sayisi += 1
        if kayit.durum == "FAIL":
            basarisiz_sayac[kayit.ip] = basarisiz_sayac.get(kayit.ip, 0) + 1

    return gecerli_sayisi, basarisiz_sayac


ornek_loglar = [
    "10.0.0.5 | OK",
    "203.0.113.9 | fail",
    "BOZUK_SATIR",
    "203.0.113.9 | FAIL",
    "10.0.0.8 | FAIL",
]

toplam, sayac = loglari_analiz_et(ornek_loglar)
print("Geçerli kayıt:", toplam)
for ip, adet in sayac.items():
    etiket = "RİSKLİ" if adet >= 2 else "izle"
    print(f"  {ip:<13} -> {adet} FAIL [{etiket}] | hash={OlayKaydi(ip, 'FAIL').ozet_kodu()}")
