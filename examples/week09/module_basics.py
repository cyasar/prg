# Kendi modülünü ve standart kütüphaneleri kullanma (Modüler programlama)
import math
import statistics


# Gerçek projede bu fonksiyonlar ayri bir "ag_araclari.py" dosyasında durur
# ve başka bir dosyadan "from ag_araclari import ortalama_gecikme, risk_etiketi" ile çağrılır.
def ortalama_gecikme(ms_listesi):
    """Ölçülen gecikme değerlerinin ortalamasını ve en yükseğini döndürür."""
    return round(statistics.mean(ms_listesi), 2), max(ms_listesi)


def risk_etiketi(gecikme_ms):
    if gecikme_ms >= 200:
        return "YÜKSEK GECİKME"
    if gecikme_ms >= 80:
        return "ORTA"
    return "NORMAL"


olcumler = [24, 31, 95, 210, 42, 28]
ort, en_yuksek = ortalama_gecikme(olcumler)
print("Ölçümler:", olcumler)
print("Ortalama (ms):", ort, "| En yüksek (ms):", en_yuksek)
print("Karekök örnek (math.sqrt(144)):", math.sqrt(144))
print("Durum:", risk_etiketi(en_yuksek))
