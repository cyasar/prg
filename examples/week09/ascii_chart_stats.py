# Kütüphane mantığı: Standart Python listesi vs. paket/modül yaklaşımı
# Not: Google Colab'da aynı işlemi NumPy ile tek satırda (np.mean, np.array) yaparız.
from collections import Counter

gunluk_uyarilar = [12, 19, 7, 25, 14, 30, 18]
gunler = ["Pzt", "Sal", "Çar", "Per", "Cum", "Cmt", "Paz"]

toplam = sum(gunluk_uyarilar)
ortalama = toplam / len(gunluk_uyarilar)
en_yogun_gun = gunler[gunluk_uyarilar.index(max(gunluk_uyarilar))]

print("Haftalık toplam uyarı:", toplam)
print(f"Günlük ortalama: {ortalama:.2f}")
print("En yoğun gün:", en_yogun_gun, f"({max(gunluk_uyarilar)} uyarı)")

# Basit metin tabanlı çubuk grafik (her ortamda çalışır)
print("\nBasit Sütun Grafiği (Terminal):")
for gun, sayi in zip(gunler, gunluk_uyarilar):
    cubuk = "#" * sayi
    print(f"{gun}: {cubuk} ({sayi})")

olay_turleri = Counter(["SSH", "HTTP", "SSH", "DNS", "SSH", "HTTP"])
print("\nOlay dağılımı:", dict(olay_turleri))
